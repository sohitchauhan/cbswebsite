const crypto = require("crypto");
const { put, get, list, del } = require("@vercel/blob");

const ENQUIRY_PREFIX = "enquiries/";
const ALLOWED_STATUSES = ["New", "Contacted", "Counseling", "Admitted", "Closed"];
const FETCH_BATCH_SIZE = 15;

/**
 * Sets standard CORS and no-cache headers for ERP portal cross-origin access.
 */
function setCorsHeaders(res) {
  const allowedOrigin = process.env.CORS_ORIGIN || "*";
  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-api-key");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
}

/**
 * Timing-safe verification of the ERP API key from headers or query string.
 */
function isAuthorized(req) {
  const expectedKey = (process.env.ERP_API_KEY || "").trim();
  if (!expectedKey) return false;

  const headerKey = req.headers["x-api-key"];
  const authHeader = req.headers["authorization"] || "";
  const bearerKey = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const queryKey = (req.query && (req.query.key || req.query.pin || req.query.apiKey)) || "";

  const provided = String(headerKey || bearerKey || queryKey || "").trim();
  if (!provided || provided.length !== expectedKey.length) {
    return false;
  }

  return crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expectedKey));
}

/**
 * Parses JSON request body safely for Node serverless runtimes.
 */
async function parseBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string" && req.body.trim()) {
    return JSON.parse(req.body);
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

/**
 * Resolves the target institution ("IOTE" for allied/other courses, else "CBS").
 */
function resolveInstitute(rawInstitute, course, source) {
  const explicit = String(rawInstitute || "").trim().toUpperCase();
  if (explicit === "IOTE" || explicit === "CBS") {
    return explicit;
  }
  const combined = `${course || ""} ${source || ""}`.toLowerCase();
  if (/\b(iote|other|bca|bba|b\.?ed|d\.?el\.?ed|bmlt|allied)\b/i.test(combined)) {
    return "IOTE";
  }
  return "CBS";
}

/**
 * Normalizes and validates an incoming enquiry record.
 */
function buildLeadRecord(body) {
  const name = String(body.name || body.fullName || "").trim().slice(0, 120);
  const rawPhone = String(body.phone || body.mobile || "").trim();
  const digits = rawPhone.replace(/\D/g, "");
  const course = String(body.course || "B.Pharm (4 Years)").trim().slice(0, 120);
  const city = String(body.city || "Faridabad, Delhi NCR").trim().slice(0, 120);
  const source = String(body.source || "Website Enquiry").trim().slice(0, 80);
  const notes = String(body.notes || "").trim().slice(0, 1000);
  const institute = resolveInstitute(body.institute, course, source);

  if (!name) {
    return { error: "Student name is required." };
  }
  if (digits.length < 10 || digits.length > 15) {
    return { error: "Valid 10-digit mobile number is required." };
  }

  const nowIso = new Date().toISOString();
  const rawId = String(body.id || "").replace(/[^a-zA-Z0-9_-]/g, "");
  const id = rawId && rawId.startsWith("lead-") ? rawId.slice(0, 48) : `lead-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`;

  const dateFormatted = String(body.date || "").trim().slice(0, 60) || new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });

  return {
    lead: {
      id,
      name,
      phone: rawPhone.slice(0, 20),
      course,
      city,
      source,
      institute,
      status: "New",
      notes,
      date: dateFormatted,
      createdAt: nowIso,
      updatedAt: nowIso
    }
  };
}

/**
 * Reads and parses a private enquiry JSON blob.
 */
async function readEnquiryBlob(pathname) {
  const result = await get(pathname, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) {
    return null;
  }
  return await new Response(result.stream).json();
}

/**
 * Fetches all enquiry records from Vercel Blob in bounded parallel batches.
 */
async function fetchAllEnquiries(maxItems = 500) {
  const blobs = [];
  let cursor;

  do {
    const page = await list({
      prefix: ENQUIRY_PREFIX,
      limit: Math.min(1000, maxItems),
      cursor
    });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor && blobs.length < maxItems);

  const items = [];
  for (let i = 0; i < blobs.length; i += FETCH_BATCH_SIZE) {
    const batch = blobs.slice(i, i + FETCH_BATCH_SIZE);
    const resolved = await Promise.all(
      batch.map(async (b) => {
        try {
          return await readEnquiryBlob(b.pathname);
        } catch {
          return null;
        }
      })
    );
    for (const item of resolved) {
      if (item) items.push(item);
    }
  }

  items.sort((a, b) => {
    const tA = new Date(a.createdAt || 0).getTime();
    const tB = new Date(b.createdAt || 0).getTime();
    return tB - tA;
  });

  return items;
}

module.exports = async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(500).json({
      success: false,
      error: "Storage configuration missing (BLOB_READ_WRITE_TOKEN)."
    });
  }

  // PUBLIC: Record a new student enquiry from website forms
  if (req.method === "POST") {
    try {
      const body = await parseBody(req);
      const { lead, error } = buildLeadRecord(body);
      if (error) {
        return res.status(400).json({ success: false, error });
      }

      await put(`${ENQUIRY_PREFIX}${lead.id}.json`, JSON.stringify(lead), {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json"
      });

      return res.status(201).json({
        success: true,
        message: "Enquiry recorded successfully",
        data: lead
      });
    } catch (err) {
      console.error("POST /api/enquiry failed:", err);
      return res.status(500).json({
        success: false,
        error: "Failed to save enquiry."
      });
    }
  }

  // PROTECTED: ERP Portal endpoints (GET, PATCH, DELETE)
  if (!isAuthorized(req)) {
    return res.status(401).json({
      success: false,
      error: "Unauthorized: Provide a valid ERP API key via 'x-api-key' header or '?key=' query parameter."
    });
  }

  if (req.method === "GET") {
    try {
      const limit = Math.min(1000, Math.max(1, parseInt(req.query?.limit, 10) || 200));
      const statusFilter = String(req.query?.status || "").trim().toLowerCase();
      const courseFilter = String(req.query?.course || "").trim().toLowerCase();
      const instituteFilter = String(req.query?.institute || "").trim().toUpperCase();
      const searchFilter = String(req.query?.search || "").trim().toLowerCase();

      const rawEnquiries = await fetchAllEnquiries(1000);
      const allEnquiries = rawEnquiries.map((item) => ({
        ...item,
        institute: resolveInstitute(item.institute, item.course, item.source)
      }));

      const counts = {
        New: 0,
        Contacted: 0,
        Counseling: 0,
        Admitted: 0,
        Closed: 0
      };
      const instituteCounts = {
        CBS: 0,
        IOTE: 0
      };
      for (const item of allEnquiries) {
        const st = item.status || "New";
        if (Object.prototype.hasOwnProperty.call(counts, st)) {
          counts[st] += 1;
        }
        if (item.institute === "IOTE") {
          instituteCounts.IOTE += 1;
        } else {
          instituteCounts.CBS += 1;
        }
      }

      const filtered = allEnquiries.filter((item) => {
        if (statusFilter && String(item.status || "").toLowerCase() !== statusFilter) {
          return false;
        }
        if (instituteFilter && item.institute !== instituteFilter) {
          return false;
        }
        if (courseFilter && !String(item.course || "").toLowerCase().includes(courseFilter)) {
          return false;
        }
        if (searchFilter) {
          const hay = `${item.name} ${item.phone} ${item.course} ${item.city} ${item.source} ${item.institute}`.toLowerCase();
          if (!hay.includes(searchFilter)) return false;
        }
        return true;
      }).slice(0, limit);

      return res.status(200).json({
        success: true,
        total: allEnquiries.length,
        filteredCount: filtered.length,
        counts,
        instituteCounts,
        enquiries: filtered
      });
    } catch (err) {
      console.error("GET /api/enquiry failed:", err);
      return res.status(500).json({
        success: false,
        error: "Failed to fetch enquiries."
      });
    }
  }

  if (req.method === "PATCH") {
    try {
      const body = await parseBody(req);
      const id = String(body.id || req.query?.id || "").replace(/[^a-zA-Z0-9_-]/g, "");
      if (!id) {
        return res.status(400).json({ success: false, error: "Enquiry 'id' is required." });
      }

      const pathname = `${ENQUIRY_PREFIX}${id}.json`;
      const existing = await readEnquiryBlob(pathname);
      if (!existing) {
        return res.status(404).json({ success: false, error: "Enquiry not found." });
      }

      if (body.status !== undefined) {
        const nextStatus = String(body.status).trim();
        if (!ALLOWED_STATUSES.includes(nextStatus)) {
          return res.status(400).json({
            success: false,
            error: `Invalid status. Allowed: ${ALLOWED_STATUSES.join(", ")}`
          });
        }
        existing.status = nextStatus;
      }

      if (body.notes !== undefined) {
        existing.notes = String(body.notes).trim().slice(0, 1000);
      }

      existing.updatedAt = new Date().toISOString();

      await put(pathname, JSON.stringify(existing), {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json"
      });

      return res.status(200).json({
        success: true,
        message: "Enquiry updated successfully",
        data: existing
      });
    } catch (err) {
      console.error("PATCH /api/enquiry failed:", err);
      return res.status(500).json({
        success: false,
        error: "Failed to update enquiry."
      });
    }
  }

  if (req.method === "DELETE") {
    try {
      const body = await parseBody(req).catch(() => ({}));
      const id = String(req.query?.id || body.id || "").replace(/[^a-zA-Z0-9_-]/g, "");
      if (!id) {
        return res.status(400).json({ success: false, error: "Enquiry 'id' is required." });
      }

      const pathname = `${ENQUIRY_PREFIX}${id}.json`;
      await del(pathname);

      return res.status(200).json({
        success: true,
        message: "Enquiry deleted successfully",
        deletedId: id
      });
    } catch (err) {
      console.error("DELETE /api/enquiry failed:", err);
      return res.status(500).json({
        success: false,
        error: "Failed to delete enquiry."
      });
    }
  }

  return res.status(405).json({
    success: false,
    error: `Method ${req.method} not allowed.`
  });
};
