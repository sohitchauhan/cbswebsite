/**
 * ==========================================================================
 * CBS AI Admission Counselor Bot & Direct ERP API Sync
 * CBS College of Pharmacy & Technology, Faridabad (PCI-299)
 * ==========================================================================
 */

(function () {
  "use strict";

  const BOT_ADMIN_WHATSAPP = "919310123196";
  const PROD_ENQUIRY_ENDPOINT = "https://www.cbscolleges.in/api/enquiry";

  const botState = {
    isOpen: false,
    initialized: false,
    isTyping: false,
    flowStep: null, // null | "course" | "name" | "phone" | "city" | "submitted"
    draft: {
      course: "",
      name: "",
      phone: "",
      city: ""
    },
    topicsAsked: [],
    messageCount: 0
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCollegeKnowledge() {
    const data = (typeof window !== "undefined" && window.CBS_DATA) ? window.CBS_DATA : {};
    const college = data.college || {};
    const contact = college.contact || {};
    const programs = Array.isArray(data.programs) ? data.programs : [];

    const bpharm = programs.find((p) => p.id === "bpharm") || {};
    const dpharm = programs.find((p) => p.id === "dpharm") || {};
    const other = programs.find((p) => p.id === "other-courses") || {};

    return {
      name: college.name || "CBS College of Pharmacy & Technology",
      pciCode: college.pciCode || "PCI-299",
      hsbteCode: college.hsbteCode || "128",
      phonePrimary: contact.phonePrimary || "+91 9910685202",
      phoneSecondary: contact.phoneSecondary || "+91 9310123196",
      phoneTertiary: contact.phoneTertiary || "+91 9311147611",
      email: contact.admissionsEmail || contact.email || "admissions@cbscolleges.in",
      hours: "Mon - Sat: 9:00 AM - 5:00 PM",
      address: "Village Imamuddinpur, Darsanalaya Road, Chandpur, Faridabad, Haryana - 121101",
      bpharm: {
        title: bpharm.title || "Bachelor of Pharmacy (B.Pharm)",
        duration: bpharm.duration || "4 Years (8 Semesters)",
        seats: bpharm.seats || "60 Seats / Year",
        affiliation: bpharm.affiliation || "Pt. B.D. Sharma UHS Rohtak",
        eligibility: bpharm.eligibility || "10+2 with Physics & Chemistry + Biology/Mathematics (min. 50% marks; 45% reserved category)."
      },
      dpharm: {
        title: dpharm.title || "Diploma in Pharmacy (D.Pharm)",
        duration: dpharm.duration || "2 Years (Annual System)",
        seats: dpharm.seats || "60 Seats / Year",
        affiliation: dpharm.affiliation || "HSBTE, Panchkula (Code 128)",
        eligibility: dpharm.eligibility || "10+2 Science (Physics, Chemistry & Biology/Mathematics) from a recognized board."
      },
      otherTitle: other.title || "Other Allied Courses (BCA, BBA, B.Ed, BMLT via iote.in)"
    };
  }

  function recordTopic(topic) {
    if (topic && !botState.topicsAsked.includes(topic)) {
      botState.topicsAsked.push(topic);
    }
  }

  function normalizeCourseSelection(raw) {
    const val = String(raw || "").trim().toLowerCase();
    if (!val) return "";
    if (val.includes("leet") || val.includes("lateral") || val.includes("2nd year") || val === "3") {
      return "B.Pharm Lateral Entry (LEET - 2nd Year)";
    }
    if (val.includes("d.pharm") || val.includes("dpharm") || val.includes("d pharm") || val.includes("diploma") || val === "2") {
      return "Diploma in Pharmacy (D.Pharm - 2 Years)";
    }
    if (val.includes("b.pharm") || val.includes("bpharm") || val.includes("b pharm") || val.includes("bachelor") || val === "1") {
      return "Bachelor of Pharmacy (B.Pharm - 4 Years)";
    }
    if (val.includes("other") || val.includes("bca") || val.includes("bba") || val.includes("b.ed") || val.includes("bed") || val.includes("bmlt") || val === "4") {
      return "Other Courses (BCA, BBA, B.Ed, BMLT - iote.in)";
    }
    return String(raw).trim().slice(0, 120);
  }

  function formatIndianDate(dateObj) {
    return dateObj.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  }

  function generateLeadId() {
    const rand = Math.floor(1000 + Math.random() * 9000).toString(16);
    return `lead-${Date.now()}-${rand}`;
  }

  function saveLeadLocally(leadData) {
    try {
      const existing = JSON.parse(localStorage.getItem("cbs_leads") || "[]");
      existing.unshift(leadData);
      localStorage.setItem("cbs_leads", JSON.stringify(existing));
    } catch {
      // Ignore storage quota issues
    }
  }

  async function sendAdmissionLeadToErp(leadData) {
    saveLeadLocally(leadData);

    const endpoints = [];
    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    const isProdHost = /cbscolleges\.in$/i.test(window.location.hostname);

    if (isHttp) {
      endpoints.push("/api/enquiry");
    }
    if (!isProdHost) {
      endpoints.push(PROD_ENQUIRY_ENDPOINT);
    }

    let lastError = "Unable to connect to Admissions API.";
    for (const url of endpoints) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadData),
          keepalive: true
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json && json.success !== false) {
          return {
            ok: true,
            endpoint: url,
            data: json.data || leadData
          };
        }
        // Only fall back to remote ERP endpoint if local static server doesn't implement POST /api/enquiry
        if (res.status !== 404 && res.status !== 405 && res.status !== 501) {
          lastError = json.error || `API returned status ${res.status}`;
          break;
        }
      } catch (err) {
        lastError = err && err.message ? err.message : "Network error";
      }
    }

    return { ok: false, error: lastError, data: leadData };
  }

  function scrollChatToBottom() {
    const body = document.getElementById("cbs-ai-messages");
    if (body) {
      requestAnimationFrame(() => {
        body.scrollTop = body.scrollHeight;
      });
    }
  }

  function addChatMessage(sender, htmlContent, chips = []) {
    const container = document.getElementById("cbs-ai-messages");
    if (!container) return;

    botState.messageCount += 1;
    const msgWrap = document.createElement("div");
    msgWrap.className = `cbs-ai-msg ${sender === "user" ? "user" : "bot"}`;

    const timeText = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    if (sender === "user") {
      msgWrap.innerHTML = `
        <div class="cbs-ai-bubble user-bubble">
          <div class="cbs-ai-text">${escapeHtml(htmlContent)}</div>
          <span class="cbs-ai-time">${timeText}</span>
        </div>
      `;
    } else {
      const chipsHtml = Array.isArray(chips) && chips.length > 0
        ? `<div class="cbs-ai-inline-chips">${chips.map((c) => `
            <button type="button" class="cbs-ai-chip ${c.primary ? "primary" : ""}" data-bot-action="${escapeHtml(c.action || "")}" data-bot-value="${escapeHtml(c.value || c.label)}">
              ${escapeHtml(c.label)}
            </button>
          `).join("")}</div>`
        : "";

      msgWrap.innerHTML = `
        <div class="cbs-ai-bot-avatar" aria-hidden="true">AI</div>
        <div class="cbs-ai-bubble bot-bubble">
          <div class="cbs-ai-text">${htmlContent}</div>
          ${chipsHtml}
          <span class="cbs-ai-time">${timeText}</span>
        </div>
      `;
    }

    container.appendChild(msgWrap);
    scrollChatToBottom();
    return msgWrap;
  }

  function showTypingIndicator() {
    const container = document.getElementById("cbs-ai-messages");
    if (!container || document.getElementById("cbs-ai-typing-row")) return;
    const el = document.createElement("div");
    el.id = "cbs-ai-typing-row";
    el.className = "cbs-ai-msg bot";
    el.innerHTML = `
      <div class="cbs-ai-bot-avatar" aria-hidden="true">AI</div>
      <div class="cbs-ai-bubble bot-bubble typing-bubble">
        <span class="cbs-ai-dot"></span>
        <span class="cbs-ai-dot"></span>
        <span class="cbs-ai-dot"></span>
      </div>
    `;
    container.appendChild(el);
    scrollChatToBottom();
  }

  function hideTypingIndicator() {
    const el = document.getElementById("cbs-ai-typing-row");
    if (el) el.remove();
  }

  function replyWithDelay(html, chips = [], delayMs = 340) {
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      addChatMessage("bot", html, chips);
    }, delayMs);
  }

  function renderQuickInlineForm() {
    botState.flowStep = null;
    recordTopic("Quick Admission Form");

    const html = `
      <div class="cbs-ai-form-card">
        <div class="cbs-ai-form-title">Direct ERP Admission Form (2027-28)</div>
        <p class="cbs-ai-form-sub">Apni details bharein — data seedha CBS Admissions ERP me save hoga.</p>
        <form class="cbs-ai-inline-form">
          <input type="text" name="name" class="cbs-ai-field" placeholder="Student Full Name *" value="${escapeHtml(botState.draft.name)}" required />
          <input type="tel" name="phone" class="cbs-ai-field" placeholder="10-Digit Mobile / WhatsApp *" value="${escapeHtml(botState.draft.phone)}" required />
          <select name="course" class="cbs-ai-field">
            <option value="Bachelor of Pharmacy (B.Pharm - 4 Years)" ${botState.draft.course.includes("B.Pharm - 4") ? "selected" : ""}>B.Pharm (4 Years Degree)</option>
            <option value="Diploma in Pharmacy (D.Pharm - 2 Years)" ${botState.draft.course.includes("D.Pharm") ? "selected" : ""}>D.Pharm (2 Years Diploma)</option>
            <option value="B.Pharm Lateral Entry (LEET - 2nd Year)" ${botState.draft.course.includes("LEET") ? "selected" : ""}>B.Pharm LEET (Direct 2nd Year)</option>
            <option value="Other Courses (BCA, BBA, B.Ed, BMLT - iote.in)" ${botState.draft.course.includes("Other") ? "selected" : ""}>Other Courses (BCA, BBA, B.Ed, BMLT)</option>
          </select>
          <input type="text" name="city" class="cbs-ai-field" placeholder="City / District (e.g. Faridabad)" value="${escapeHtml(botState.draft.city)}" />
          <button type="submit" class="cbs-ai-submit-btn">Submit to Admissions ERP</button>
        </form>
      </div>
    `;

    const msgEl = addChatMessage("bot", html, []);
    if (!msgEl) return;

    const formEl = msgEl.querySelector(".cbs-ai-inline-form");
    if (!formEl) return;

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = formEl.querySelector('[name="name"]').value.trim();
      const phone = formEl.querySelector('[name="phone"]').value.trim();
      const course = formEl.querySelector('[name="course"]').value;
      const city = formEl.querySelector('[name="city"]').value.trim() || "Faridabad, Delhi NCR";
      const digits = phone.replace(/\D/g, "");

      if (!name) {
        alert("Please enter the student's full name.");
        return;
      }
      if (digits.length < 10 || digits.length > 15) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
      }

      const submitBtn = formEl.querySelector(".cbs-ai-submit-btn");
      submitBtn.disabled = true;
      submitBtn.textContent = "Syncing to ERP...";

      await finalizeAdmissionLead({ name, phone, course, city });
      submitBtn.textContent = "Submitted to ERP";
    });
  }

  function isIoteCourse(course) {
    return /\b(iote|other|bca|bba|b\.?ed|bed|d\.?el\.?ed|bmlt|allied)\b/i.test(String(course || ""));
  }

  async function finalizeAdmissionLead({ name, phone, course, city }) {
    const cleanCity = (city && !/^skip$/i.test(city)) ? city : "Faridabad, Delhi NCR";
    const resolvedCourse = course || "Bachelor of Pharmacy (B.Pharm - 4 Years)";
    const isIote = isIoteCourse(resolvedCourse);
    const institute = isIote ? "IOTE" : "CBS";
    const now = new Date();
    const notesParts = [
      isIote ? "Submitted via AI Admission Counselor (IOTE Enquiry)" : "Submitted via AI Admission Counselor"
    ];
    if (botState.topicsAsked.length > 0) {
      notesParts.push(`Topics: ${botState.topicsAsked.join(", ")}`);
    }

    const leadPayload = {
      id: generateLeadId(),
      name,
      phone,
      course: resolvedCourse,
      city: cleanCity,
      institute,
      source: isIote ? "AI Admission Bot (IOTE)" : "AI Admission Bot",
      status: "New",
      notes: notesParts.join(" | "),
      date: formatIndianDate(now),
      createdAt: now.toISOString()
    };

    showTypingIndicator();
    const result = await sendAdmissionLeadToErp(leadPayload);
    hideTypingIndicator();

    botState.flowStep = "submitted";
    botState.draft = { course: "", name: "", phone: "", city: "" };

    const waText = `🎓 *AI ADMISSION ENQUIRY - ${isIote ? "IOTE (iote.in)" : "CBS COLLEGE"}* 🎓\n👤 *Name:* ${leadPayload.name}\n📞 *Phone:* ${leadPayload.phone}\n📚 *Course:* ${leadPayload.course}\n🏫 *Institute:* ${institute}\n📍 *City:* ${leadPayload.city}\n🆔 *Ref ID:* ${result.data.id}`;
    const waUrl = `https://wa.me/${BOT_ADMIN_WHATSAPP}?text=${encodeURIComponent(waText)}`;
    const k = getCollegeKnowledge();

    const syncLine = result.ok
      ? `<span class="cbs-ai-sync-ok">${isIote ? "Synced to ERP → IOTE Enquiries" : "Synced directly to CBS Admissions ERP"}</span>`
      : `<span class="cbs-ai-sync-warn">Saved locally (ERP API offline: ${escapeHtml(result.error)})</span>`;

    const summaryHtml = `
      <div class="cbs-ai-success-card">
        <div class="cbs-ai-success-head">Application Registered!</div>
        ${syncLine}
        <ul class="cbs-ai-summary-list">
          <li><strong>Ref ID:</strong> ${escapeHtml(result.data.id)}</li>
          <li><strong>Student:</strong> ${escapeHtml(leadPayload.name)}</li>
          <li><strong>Mobile:</strong> ${escapeHtml(leadPayload.phone)}</li>
          <li><strong>Course:</strong> ${escapeHtml(leadPayload.course)}</li>
          ${isIote ? `<li><strong>Portal Desk:</strong> IOTE Enquiries (iote.in)</li>` : ""}
          <li><strong>City:</strong> ${escapeHtml(leadPayload.city)}</li>
        </ul>
        <p style="margin:0.45rem 0 0;font-size:0.78rem;color:#334155;">
          Hamare Admission Counselor aapko jald <strong>${escapeHtml(leadPayload.phone)}</strong> par call karenge. Direct help ke liye call karein: <strong>${escapeHtml(k.phonePrimary)}</strong>.
        </p>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="cbs-ai-wa-btn">
          Send Copy on WhatsApp Desk
        </a>
      </div>
    `;

    addChatMessage("bot", summaryHtml, [
      { label: "Ask Another Question", action: "topic", value: "help" },
      { label: "New Enquiry", action: "start_apply", value: "apply" }
    ]);
  }

  function startGuidedAdmission(preselectedCourse = "") {
    recordTopic("Admission Application");
    const normalized = normalizeCourseSelection(preselectedCourse);

    if (normalized) {
      botState.draft.course = normalized;
      botState.flowStep = "name";
      replyWithDelay(
        `Bahut badhiya! Aapne <strong>${escapeHtml(normalized)}</strong> select kiya hai.<br><br><strong>Step 1/3:</strong> Kripya student ka <strong>Full Name</strong> likhein:`,
        [
          { label: "Open Quick Form Instead", action: "open_form", value: "open_form" },
          { label: "Cancel", action: "cancel_flow", value: "cancel" }
        ]
      );
      return;
    }

    botState.flowStep = "course";
    replyWithDelay(
      `Chaliye aapki <strong>Admission Enquiry (2027-28)</strong> direct ERP me register karte hain.<br><br><strong>Step 1/4:</strong> Aap kis course me admission chahte hain?`,
      [
        { label: "B.Pharm (4 Years)", action: "pick_course", value: "Bachelor of Pharmacy (B.Pharm - 4 Years)", primary: true },
        { label: "D.Pharm (2 Years)", action: "pick_course", value: "Diploma in Pharmacy (D.Pharm - 2 Years)", primary: true },
        { label: "B.Pharm LEET (2nd Yr)", action: "pick_course", value: "B.Pharm Lateral Entry (LEET - 2nd Year)" },
        { label: "Other (BCA/BBA/B.Ed/BMLT)", action: "pick_course", value: "Other Courses (BCA, BBA, B.Ed, BMLT - iote.in)" },
        { label: "Quick 1-Step Form", action: "open_form", value: "open_form" }
      ]
    );
  }

  function isQuestionLikeDuringFlow(text) {
    const q = text.toLowerCase();
    return /\?|\b(eligibility|placement|company|cancel|stop|band)\b/i.test(q);
  }

  function handleGuidedStepInput(rawText) {
    const trimmed = rawText.trim();
    const lower = trimmed.toLowerCase();

    if (/^(cancel|stop|exit|close|nahi|chhodo)$/i.test(lower)) {
      botState.flowStep = null;
      replyWithDelay("Theek hai, admission form cancel kar diya gaya hai. Aap koi bhi course ya college details pooch sakte hain!", getDefaultChips());
      return true;
    }

    // If user asks a general question mid-flow, pause flow and answer intelligently
    if (isQuestionLikeDuringFlow(trimmed)) {
      botState.flowStep = null;
      return false;
    }

    if (botState.flowStep === "course") {
      botState.draft.course = normalizeCourseSelection(trimmed);
      botState.flowStep = "name";
      replyWithDelay(
        `Course set: <strong>${escapeHtml(botState.draft.course)}</strong>.<br><br><strong>Step 2/4:</strong> Student ka <strong>Full Name</strong> batayein:`,
        [{ label: "Cancel", action: "cancel_flow", value: "cancel" }]
      );
      return true;
    }

    if (botState.flowStep === "name") {
      if (trimmed.length < 2) {
        replyWithDelay("Kripya valid <strong>Student Full Name</strong> enter karein (at least 2 letters).");
        return true;
      }
      botState.draft.name = trimmed.slice(0, 120);
      botState.flowStep = "phone";
      replyWithDelay(
        `Thank you, <strong>${escapeHtml(botState.draft.name)}</strong>!<br><br><strong>Step 3/4:</strong> Apna <strong>10-digit Mobile / WhatsApp Number</strong> enter karein (taaki counselor aapse connect kar sakein):`,
        [{ label: "Cancel", action: "cancel_flow", value: "cancel" }]
      );
      return true;
    }

    if (botState.flowStep === "phone") {
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        replyWithDelay("Yeh mobile number valid nahi lag raha. Kripya sahi <strong>10-digit mobile number</strong> likhein (e.g. 9812345678).");
        return true;
      }
      botState.draft.phone = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : trimmed;
      botState.flowStep = "city";
      replyWithDelay(
        `Mobile number noted: <strong>${escapeHtml(botState.draft.phone)}</strong>.<br><br><strong>Step 4/4:</strong> Please select your <strong>City / District</strong> (or click <strong>Any</strong> to enter your location):`,
        [
          { label: "Faridabad", action: "pick_city", value: "Faridabad", primary: true },
          { label: "Ballabgarh", action: "pick_city", value: "Ballabgarh, Faridabad" },
          { label: "Palwal", action: "pick_city", value: "Palwal" },
          { label: "Delhi NCR", action: "pick_city", value: "Delhi NCR" },
          { label: "Any", action: "custom_city", value: "Any" }
        ]
      );
      return true;
    }

    if (botState.flowStep === "city") {
      const inputEl = document.getElementById("cbs-ai-input");
      if (inputEl) {
        inputEl.placeholder = "Ask B.Pharm, D.Pharm, eligibility or apply...";
      }
      const payload = {
        name: botState.draft.name,
        phone: botState.draft.phone,
        course: botState.draft.course || "Bachelor of Pharmacy (B.Pharm - 4 Years)",
        city: trimmed.slice(0, 120)
      };
      finalizeAdmissionLead(payload);
      return true;
    }

    return false;
  }

  function getDefaultChips() {
    return [
      { label: "Apply for Admission", action: "start_apply", value: "apply", primary: true },
      { label: "Quick Admission Form", action: "open_form", value: "open_form", primary: true },
      { label: "B.Pharm Details", action: "topic", value: "bpharm" },
      { label: "D.Pharm Details", action: "topic", value: "dpharm" },
      { label: "Other Courses (IOTE)", action: "topic", value: "other" },
      { label: "Contact Helpline", action: "topic", value: "contact" }
    ];
  }

  function resolveBotResponse(userText) {
    const q = userText.toLowerCase();
    const k = getCollegeKnowledge();

    // Direct application intent
    if (/\b(apply|admission|enroll|registration|register|admit|join|lena hai|admission chahiye|form bharna|book seat)\b/i.test(q) && !/\b(eligibility|date)\b/i.test(q)) {
      if (/\bleet\b|\blateral\b/i.test(q)) {
        startGuidedAdmission("B.Pharm Lateral Entry (LEET - 2nd Year)");
      } else if (/\bd\.?\s*pharm\b|\bdiploma\b/i.test(q)) {
        startGuidedAdmission("Diploma in Pharmacy (D.Pharm - 2 Years)");
      } else if (/\bb\.?\s*pharm\b|\bbachelor\b/i.test(q)) {
        startGuidedAdmission("Bachelor of Pharmacy (B.Pharm - 4 Years)");
      } else {
        startGuidedAdmission("");
      }
      return;
    }

    if (/\b(quick form|form kholo|open form)\b/i.test(q)) {
      renderQuickInlineForm();
      return;
    }

    // B.Pharm LEET
    if (/\b(leet|lateral|direct 2nd year|2nd year entry|second year entry)\b/i.test(q)) {
      recordTopic("B.Pharm LEET");
      replyWithDelay(
        `<strong>B.Pharm Lateral Entry (LEET - Direct 2nd Year)</strong>:<br>
        • <strong>Duration:</strong> 3 Years (Admission directly in 3rd Semester)<br>
        • <strong>Eligibility:</strong> Candidate must have passed <strong>D.Pharm</strong> from a PCI-approved institution.<br>
        • <strong>Affiliation:</strong> ${escapeHtml(k.bpharm.affiliation)} | Approved by PCI (<strong>${escapeHtml(k.pciCode)}</strong>).`,
        [
          { label: "Apply for B.Pharm LEET", action: "apply_course", value: "B.Pharm Lateral Entry (LEET - 2nd Year)", primary: true },
          { label: "Contact Helpline", action: "topic", value: "contact" }
        ]
      );
      return;
    }

    // B.Pharm
    if (/\b(b\.?\s*pharm|bachelor|bpharm|4 year|degree)\b/i.test(q)) {
      recordTopic("B.Pharm");
      replyWithDelay(
        `<strong>${escapeHtml(k.bpharm.title)}</strong>:<br>
        • <strong>Duration & Seats:</strong> ${escapeHtml(k.bpharm.duration)} | ${escapeHtml(k.bpharm.seats)}<br>
        • <strong>Affiliation & Approval:</strong> ${escapeHtml(k.bpharm.affiliation)} & PCI (<strong>${escapeHtml(k.pciCode)}</strong>)<br>
        • <strong>Eligibility:</strong> ${escapeHtml(k.bpharm.eligibility)}<br>
        • <strong>Highlights:</strong> 150-hr industrial/hospital internship, GPAT/NIPER mentorship & 15+ labs.`,
        [
          { label: "Apply for B.Pharm", action: "apply_course", value: "Bachelor of Pharmacy (B.Pharm - 4 Years)", primary: true },
          { label: "Contact Helpline", action: "topic", value: "contact" }
        ]
      );
      return;
    }

    // D.Pharm
    if (/\b(d\.?\s*pharm|diploma|dpharm|2 year)\b/i.test(q)) {
      recordTopic("D.Pharm");
      replyWithDelay(
        `<strong>${escapeHtml(k.dpharm.title)}</strong>:<br>
        • <strong>Duration & Seats:</strong> ${escapeHtml(k.dpharm.duration)} | ${escapeHtml(k.dpharm.seats)}<br>
        • <strong>Affiliation & Approval:</strong> ${escapeHtml(k.dpharm.affiliation)} & PCI (<strong>${escapeHtml(k.pciCode)}</strong>)<br>
        • <strong>Eligibility:</strong> ${escapeHtml(k.dpharm.eligibility)}<br>
        • <strong>Career Scope:</strong> Registered Pharmacist (R.Ph) licensure, medical store/wholesale license & direct B.Pharm 2nd Year lateral entry.`,
        [
          { label: "Apply for D.Pharm", action: "apply_course", value: "Diploma in Pharmacy (D.Pharm - 2 Years)", primary: true },
          { label: "Contact Helpline", action: "topic", value: "contact" }
        ]
      );
      return;
    }

    // Other Courses
    if (/\b(bca|bba|b\.?ed|bed|d\.?el\.?ed|bmlt|other course|iote|allied)\b/i.test(q)) {
      recordTopic("Other Allied Courses");
      replyWithDelay(
        `<strong>${escapeHtml(k.otherTitle)}</strong>:<br>
        CBS Group Campus (Institute of Teacher's Education - <a href="https://www.iote.in/" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:700;">iote.in</a>) ke through yeh programs available hain:<br>
        • <strong>BCA</strong> (3 Yrs) & <strong>BBA</strong> (3 Yrs)<br>
        • <strong>B.Ed</strong> (2 Yrs - NCTE Approved) & <strong>D.El.Ed</strong><br>
        • <strong>BMLT</strong> (Medical Lab Technology - 3 Yrs)`,
        [
          { label: "Enquire Allied Courses", action: "apply_course", value: "Other Courses (BCA, BBA, B.Ed, BMLT - iote.in)", primary: true },
          { label: "Pharmacy Courses", action: "topic", value: "courses" }
        ]
      );
      return;
    }

    // All courses overview / eligibility
    if (/\b(course|courses|program|syllabus|eligibility|eligible|qualification|12th|marks|percentage|stream|pcb|pcm)\b/i.test(q)) {
      recordTopic("Courses & Eligibility");
      replyWithDelay(
        `<strong>CBS College of Pharmacy & Technology (${escapeHtml(k.pciCode)})</strong> ke main courses:<br>
        1. <strong>B.Pharm (4 Years)</strong> — 10+2 Physics, Chemistry + Bio/Maths (min 50%, 45% reserved)<br>
        2. <strong>D.Pharm (2 Years)</strong> — 10+2 Science (PCB/PCM)<br>
        3. <strong>B.Pharm LEET (Direct 2nd Yr)</strong> — D.Pharm Pass<br>
        4. <strong>Allied Courses (iote.in):</strong> BCA, BBA, B.Ed, BMLT<br><br>Kaunsa course select karna chahenge?`,
        [
          { label: "Apply for B.Pharm", action: "apply_course", value: "Bachelor of Pharmacy (B.Pharm - 4 Years)", primary: true },
          { label: "Apply for D.Pharm", action: "apply_course", value: "Diploma in Pharmacy (D.Pharm - 2 Years)", primary: true },
          { label: "Apply for LEET", action: "apply_course", value: "B.Pharm Lateral Entry (LEET - 2nd Year)" }
        ]
      );
      return;
    }

    // Placements & MoUs
    if (/\b(placement|job|salary|package|company|companies|recruiter|mou|internship|training|tabilac|sterile|sceptre|cipla|sun pharma)\b/i.test(q)) {
      recordTopic("Placements & MoUs");
      replyWithDelay(
        `<strong>Placements & Industry MoUs (85%+ Placement & Training Rate):</strong><br>
        • <strong>50+ Pharma Recruiter Ties:</strong> Sun Pharma, Cipla, Abbott, Sterile India Pvt Ltd, Sceptre Medical Devices & Tabilac Pharmaceuticals.<br>
        • <strong>Active Industry MoUs & Industrial Visits:</strong> Regular plant visits (e.g., Yakult Danone India) & dedicated 150–500 hr hospital/industrial training.`,
        [
          { label: "Book Admission Counseling", action: "start_apply", value: "apply", primary: true },
          { label: "Course Details", action: "topic", value: "courses" }
        ]
      );
      return;
    }

    // Approvals / PCI / Leadership
    if (/\b(pci|approval|approved|affiliated|affiliation|principal|chairman|faculty|tarun|amit|scientist)\b/i.test(q)) {
      recordTopic("Approvals & Leadership");
      replyWithDelay(
        `<strong>Approvals & Leadership:</strong><br>
        • <strong>PCI Approved:</strong> College Code <strong>${escapeHtml(k.pciCode)}</strong> (Pharmacy Council of India, New Delhi)<br>
        • <strong>Affiliations:</strong> Pt. B.D. Sharma UHS Rohtak (B.Pharm) & HSBTE Panchkula Code ${escapeHtml(k.hsbteCode)} (D.Pharm)<br>
        • <strong>Chairman:</strong> Mr. Amit Bainsla | <strong>Principal:</strong> Dr. Tarun Virmani (Featured in Top 2% Scientists 2026).`,
        [
          { label: "Apply for Admission", action: "start_apply", value: "apply", primary: true },
          { label: "Course Details", action: "topic", value: "courses" }
        ]
      );
      return;
    }

    // Contact / Helpline
    if (/\b(contact|phone|number|call|email|whatsapp|timing|helpline|help)\b/i.test(q)) {
      recordTopic("Contact & Helpline");
      replyWithDelay(
        `<strong>CBS Admission Helpdesk:</strong><br>
        • <strong>Helpline:</strong> <a href="tel:+919910685202" style="color:#0284c7;font-weight:700;">${escapeHtml(k.phonePrimary)}</a> / ${escapeHtml(k.phoneSecondary)}<br>
        • <strong>Email:</strong> ${escapeHtml(k.email)}<br>
        • <strong>Timings:</strong> ${escapeHtml(k.hours)}<br><br>Aap chahein toh abhi chat me hi apni enquiry direct ERP me submit kar sakte hain!`,
        [
          { label: "Submit Enquiry to ERP", action: "open_form", value: "open_form", primary: true },
          { label: "Guided Admission Chat", action: "start_apply", value: "apply" }
        ]
      );
      return;
    }

    // Greetings
    if (/^(hi|hlo|hello|hey|namaste|good morning|good afternoon|good evening|hii+)\b/i.test(q.trim())) {
      replyWithDelay(
        `Namaste! Welcome to <strong>CBS College of Pharmacy &amp; Technology, Faridabad (PCI-299)</strong>.<br><br>I am your <strong>AI Admission Counsellor</strong>. How can I assist you with course details, eligibility or your admission enquiry today?`,
        getDefaultChips()
      );
      return;
    }

    // Smart Fallback
    replyWithDelay(
      `I can help you with <strong>CBS College of Pharmacy &amp; Technology, Faridabad (${escapeHtml(k.pciCode)})</strong>.<br>Please choose an option below or ask about <em>B.Pharm</em>, <em>D.Pharm</em>, <em>B.Pharm LEET</em>, or <em>Apply for Admission</em>:`,
      getDefaultChips()
    );
  }

  function handleActionClick(action, value) {
    if (action === "start_apply") {
      addChatMessage("user", "Apply for Admission");
      startGuidedAdmission("");
      return;
    }
    if (action === "apply_course") {
      addChatMessage("user", `Apply for ${value}`);
      startGuidedAdmission(value);
      return;
    }
    if (action === "open_form") {
      addChatMessage("user", "Open Quick Admission Form");
      showTypingIndicator();
      setTimeout(() => {
        hideTypingIndicator();
        renderQuickInlineForm();
      }, 250);
      return;
    }
    if (action === "pick_course") {
      addChatMessage("user", value);
      handleGuidedStepInput(value);
      return;
    }
    if (action === "pick_city") {
      addChatMessage("user", value);
      handleGuidedStepInput(value);
      return;
    }
    if (action === "custom_city") {
      addChatMessage("user", "Any");
      botState.flowStep = "city";
      const inputEl = document.getElementById("cbs-ai-input");
      if (inputEl) {
        inputEl.placeholder = "Enter your City / Location here...";
      }
      showTypingIndicator();
      setTimeout(() => {
        hideTypingIndicator();
        const formHtml = `
          <div class="cbs-ai-form-card">
            <div class="cbs-ai-form-title">Enter Your Location</div>
            <form class="cbs-ai-inline-form cbs-ai-city-form">
              <input type="text" name="customCity" class="cbs-ai-field" placeholder="Enter City / Town / District *" required />
              <button type="submit" class="cbs-ai-submit-btn">Confirm Location &amp; Submit</button>
            </form>
          </div>
        `;
        const msgEl = addChatMessage("bot", formHtml, [{ label: "Cancel", action: "cancel_flow", value: "cancel" }]);
        const cityForm = msgEl && msgEl.querySelector(".cbs-ai-city-form");
        const cityInput = cityForm && cityForm.querySelector('[name="customCity"]');
        if (cityInput) {
          setTimeout(() => cityInput.focus(), 100);
        }
        if (cityForm) {
          cityForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = cityInput ? cityInput.value.trim() : "";
            if (!val) return;
            const btn = cityForm.querySelector(".cbs-ai-submit-btn");
            if (btn) {
              btn.disabled = true;
              btn.textContent = "Submitted";
            }
            if (cityInput) cityInput.disabled = true;
            addChatMessage("user", val);
            handleGuidedStepInput(val);
          });
        }
      }, 220);
      return;
    }
    if (action === "cancel_flow") {
      const inputEl = document.getElementById("cbs-ai-input");
      if (inputEl) {
        inputEl.placeholder = "Ask B.Pharm, D.Pharm, eligibility or apply...";
      }
      addChatMessage("user", "Cancel");
      handleGuidedStepInput("cancel");
      return;
    }
    if (action === "topic") {
      const labelMap = {
        bpharm: "B.Pharm Eligibility & Details",
        dpharm: "D.Pharm Details",
        other: "Other Courses (BCA, BBA, B.Ed, BMLT)",
        courses: "Courses & Eligibility",
        contact: "Contact & Helpline",
        help: "Show all admission options"
      };
      const userText = labelMap[value] || value;
      addChatMessage("user", userText);
      resolveBotResponse(value === "help" ? "hello" : userText);
    }
  }

  function processUserSubmission(text) {
    const clean = String(text || "").trim();
    if (!clean) return;

    addChatMessage("user", clean);

    if (botState.flowStep && botState.flowStep !== "submitted") {
      const handled = handleGuidedStepInput(clean);
      if (handled) return;
    }

    resolveBotResponse(clean);
  }

  function showWelcomeMessage() {
    addChatMessage(
      "bot",
      `Namaste! Welcome to <strong>CBS College of Pharmacy &amp; Technology, Faridabad (PCI-299)</strong>.<br><br>I am your <strong>AI Admission Counsellor</strong>. I can help you with course details, eligibility, fees and the admission process.<br><br>You can also register your admission enquiry directly through our <strong>Admission Portal</strong>.`,
      getDefaultChips()
    );
    botState.initialized = true;
  }

  function resetAdmissionBot() {
    const container = document.getElementById("cbs-ai-messages");
    if (container) container.innerHTML = "";
    botState.flowStep = null;
    botState.draft = { course: "", name: "", phone: "", city: "" };
    botState.topicsAsked = [];
    showWelcomeMessage();
  }

  function openAdmissionBot(preselectedCourse = "") {
    const root = document.getElementById("cbs-ai-bot-root");
    if (!root) return;

    if (typeof window.closeFloatingHub === "function") {
      window.closeFloatingHub();
    }

    root.classList.add("is-open");
    botState.isOpen = true;

    const badge = document.getElementById("cbs-ai-unread-badge");
    if (badge) badge.style.display = "none";

    if (!botState.initialized) {
      showWelcomeMessage();
    }

    if (preselectedCourse) {
      startGuidedAdmission(preselectedCourse);
    }

    const input = document.getElementById("cbs-ai-input");
    if (input) {
      setTimeout(() => input.focus(), 180);
    }
  }

  function closeAdmissionBot() {
    const root = document.getElementById("cbs-ai-bot-root");
    if (!root) return;
    root.classList.remove("is-open");
    botState.isOpen = false;
  }

  function toggleAdmissionBot() {
    if (botState.isOpen) {
      closeAdmissionBot();
    } else {
      openAdmissionBot();
    }
  }

  function initAdmissionBot() {
    const root = document.getElementById("cbs-ai-bot-root");
    if (!root) return;

    const form = document.getElementById("cbs-ai-input-form");
    const input = document.getElementById("cbs-ai-input");
    const messagesBox = document.getElementById("cbs-ai-messages");
    const hubTrigger = document.getElementById("cbs-floating-trigger");

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = input.value.trim();
        if (!val) return;
        input.value = "";
        processUserSubmission(val);
      });
    }

    if (messagesBox) {
      messagesBox.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-bot-action]");
        if (!chip) return;
        const action = chip.getAttribute("data-bot-action");
        const value = chip.getAttribute("data-bot-value") || "";
        handleActionClick(action, value);
      });
    }

    if (hubTrigger) {
      hubTrigger.addEventListener("click", () => {
        if (botState.isOpen) {
          closeAdmissionBot();
        }
      });
    }
  }

  window.toggleAdmissionBot = toggleAdmissionBot;
  window.openAdmissionBot = openAdmissionBot;
  window.closeAdmissionBot = closeAdmissionBot;
  window.resetAdmissionBot = resetAdmissionBot;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAdmissionBot);
  } else {
    initAdmissionBot();
  }
})();
