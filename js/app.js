/**
 * CBS College of Pharmacy & Technology - Application Controller
 * Handles dynamic content population, global search, filtering,
 * fee estimator, interactive modals, and lead capture.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Batch all Lucide icon scans during initial render into a single pass
  const origCreateIcons = typeof lucide !== "undefined" ? lucide.createIcons : null;
  if (origCreateIcons) {
    lucide.createIcons = () => {};
  }

  // 2. Render Dynamic Components
  try {
    renderStatsRibbon();
    renderLatestBanners();
    renderLeadershipMessages();
    renderPrograms();
    renderDepartments();
    renderGallery();
    renderFaculty();
    renderHomeToppersPreview();
    renderHomeExamResults();
    renderEventsAndActivities();
    renderCirculars();
    renderRecruiterMarquee();
    renderApprovals();
    renderTestimonials();
    renderFaqs();
  } finally {
    if (origCreateIcons) {
      lucide.createIcons = origCreateIcons;
      origCreateIcons();
    }
  }

  // 3. Attach Event Listeners
  setupNavigation();
  setupGlobalSearch();
  setupModals();
  setupEnquiryForms();
  setupLeadershipCarousel();
  setupLatestBannersCarousel();
  setupScrollReveal();
  setupAnimatedCounters();
  setupBackToTopAndProgress();
  setupFloatingHub();
});

/* ==========================================================================
   Render Functions
   ========================================================================== */

function renderStatsRibbon() {
  const container = document.getElementById("stats-ribbon-container");
  if (!container || !window.CBS_DATA) return;

  const stats = window.CBS_DATA.college.stats;
  container.innerHTML = stats.map(s => `
    <div class="stat-item">
      <div class="stat-icon">
        <i data-lucide="${s.icon || 'award'}"></i>
      </div>
      <div class="stat-number">${s.number}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function renderPrograms() {
  const container = document.getElementById("programs-grid-container");
  if (!container || !window.CBS_DATA) return;

  const programs = window.CBS_DATA.programs;
  container.innerHTML = programs.map(p => {
    const isExt = !!p.externalUrl;
    return `
    <div class="program-card ${isExt ? 'program-card-external' : ''}" id="card-${p.id}">
      <div class="program-card-media" ${isExt ? `onclick="window.open('${p.externalUrl}', '_blank')"` : `onclick="openProgramDetailsModal('${p.id}')"`} style="${isExt ? 'cursor:pointer;' : ''}">
        <img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async" />
        <span class="program-badge-floating">${p.badge}</span>
        <span class="program-duration-tag">${p.duration}</span>
        ${isExt ? `
        <div class="program-external-overlay">
          <i data-lucide="external-link" style="width:26px;height:26px;"></i>
          <span>Click to Visit iote.in Website</span>
        </div>` : ''}
      </div>
      <div class="program-card-body">
        <h3>${p.title}</h3>
        <div class="program-aff-line">
          <i data-lucide="${isExt ? 'globe' : 'shield-check'}" style="width:16px;height:16px;color:${isExt ? 'var(--cbs-gold-600)' : 'var(--cbs-gold-600)'};"></i>
          <span>${p.affiliation}</span>
        </div>
        <p class="program-desc">${p.summary}</p>

        <div class="program-meta-chips">
          <div class="meta-chip">
            <i data-lucide="clock" style="width:14px;height:14px;"></i>
            <span>Duration: <strong>${p.duration}</strong></span>
          </div>
          <div class="meta-chip">
            <i data-lucide="users" style="width:14px;height:14px;"></i>
            <span>Intake: <strong>${p.seats}</strong></span>
          </div>
          <div class="meta-chip">
            <i data-lucide="shield-check" style="width:14px;height:14px;"></i>
            <span>Approval: <strong>${p.approval}</strong></span>
          </div>
        </div>

        <div class="program-pillars-title">${isExt ? 'Available Programs Offered' : 'Core Training Highlights'}</div>
        <ul class="program-pillars-list">
          ${p.keyPillars.slice(0, 5).map(pillar => `
            <li>
              <i data-lucide="${isExt ? 'arrow-right-circle' : 'check'}"></i>
              <span>${pillar}</span>
            </li>
          `).join("")}
        </ul>

        <div class="program-card-actions">
          ${isExt ? `
            <a href="${p.externalUrl}" target="_blank" rel="noopener noreferrer" class="btn-program-primary btn-external-link" style="text-decoration:none;">
              <i data-lucide="external-link" style="width:16px;height:16px;"></i>
              <span>Explore Other Courses (iote.in)</span>
            </a>
            <a href="${p.externalUrl}" target="_blank" rel="noopener noreferrer" class="btn-program-details btn-external-details" style="text-decoration:none;">
              <span>Visit Website</span>
              <i data-lucide="arrow-up-right" style="width:15px;height:15px;"></i>
            </a>
          ` : `
            <button class="btn-program-primary" onclick="openAdmissionModal('${p.id}')">
              <i data-lucide="send" style="width:16px;height:16px;"></i>
              <span>Apply / Enquire</span>
            </button>
            <button class="btn-program-details" onclick="openProgramDetailsModal('${p.id}')">
              <span>Course Details</span>
            </button>
          `}
        </div>
      </div>
    </div>
  `;
  }).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function renderDepartments() {
  const container = document.getElementById("departments-grid-container");
  if (!container || !window.CBS_DATA) return;

  const depts = window.CBS_DATA.departments;
  container.innerHTML = depts.map(d => `
    <div class="dept-card" id="dept-${d.id}">
      <div class="dept-icon-wrapper">
        <i data-lucide="${d.icon || 'flask-conical'}"></i>
      </div>
      <h3>${d.name}</h3>
      <div class="dept-lead">Lead: ${d.lead}</div>
      <p class="dept-desc">${d.description}</p>
      <div class="dept-facilities-tag-title">Equipment & Labs</div>
      <ul class="dept-facilities-list">
        ${d.facilities.slice(0, 3).map(f => `<li>${f}</li>`).join("")}
      </ul>
    </div>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function renderGallery(activeCategory = "all") {
  const container = document.getElementById("gallery-grid-container");
  if (!container || !window.CBS_DATA) return;

  const items = window.CBS_DATA.infrastructure;
  const filtered = activeCategory === "all"
    ? items
    : items.filter(i => i.category.toLowerCase() === activeCategory.toLowerCase());

  container.innerHTML = filtered.map(item => `
    <div class="gallery-card" onclick="openLightbox('${item.image}', '${item.title}')">
      <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" />
      <span class="gallery-category-pill">${item.category}</span>
      <div class="gallery-card-overlay">
        <h4>${item.title}</h4>
        <p>${item.description}</p>
      </div>
    </div>
  `).join("");
}

function filterGalleryCategory(category, buttonEl) {
  document.querySelectorAll(".gallery-filter-btn").forEach(btn => btn.classList.remove("active"));
  if (buttonEl) buttonEl.classList.add("active");
  renderGallery(category);
}
window.filterGalleryCategory = filterGalleryCategory;

let currentFacultyDeptFilter = "all";

function renderFaculty(searchTerm = "", departmentFilter = "all") {
  const container = document.getElementById("faculty-grid-container");
  const counterEl = document.getElementById("faculty-counter-text");
  const clearBtn = document.getElementById("faculty-search-clear");
  if (!container || !window.CBS_DATA) return;

  currentFacultyDeptFilter = departmentFilter;
  let allFaculty = window.CBS_DATA.faculty || [];
  let faculty = [...allFaculty];

  // 1. Department / Category Filter
  if (departmentFilter !== "all") {
    faculty = faculty.filter(f => f.department && f.department.toLowerCase().includes(departmentFilter.toLowerCase()));
  }

  // 2. Keyword Search
  if (searchTerm && searchTerm.trim() !== "") {
    const q = searchTerm.toLowerCase().trim();
    if (clearBtn) clearBtn.style.display = "flex";
    faculty = faculty.filter(f =>
      f.name.toLowerCase().includes(q) ||
      (f.designation && f.designation.toLowerCase().includes(q)) ||
      (f.department && f.department.toLowerCase().includes(q)) ||
      (f.qualification && f.qualification.toLowerCase().includes(q)) ||
      (f.specialization && f.specialization.toLowerCase().includes(q))
    );
  } else {
    if (clearBtn) clearBtn.style.display = "none";
  }

  // 3. Counter text
  if (counterEl) {
    counterEl.textContent = `Showing ${faculty.length} of ${allFaculty.length} Mentors`;
  }

  // 4. Empty State
  if (faculty.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 2rem; background: #ffffff; border-radius: var(--radius-xl); border: 1px dashed var(--slate-300); min-width: 320px;">
        <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--slate-100); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;">
          <i data-lucide="search-x" style="width:28px;height:28px;color:var(--slate-400);"></i>
        </div>
        <h4 style="font-size: 1.15rem; color: var(--cbs-primary-950); margin-bottom: 0.35rem;">No faculty member matches your search</h4>
        <p style="color:var(--slate-500);font-size:0.875rem; max-width: 420px; margin: 0 auto 1.25rem;">Try another keyword or reset the search to view all faculty mentors.</p>
        <button type="button" class="btn-primary-hero" onclick="clearFacultySearch()" style="padding: 0.55rem 1.25rem; font-size: 0.85rem; margin: 0 auto;">
          <i data-lucide="rotate-ccw" style="width:14px;height:14px;"></i>
          <span>Show All ${allFaculty.length} Faculty</span>
        </button>
      </div>
    `;
    if (typeof lucide !== "undefined") lucide.createIcons();
    return;
  }

  // Helper map for department colors & icons
  function getDeptTheme(dept) {
    const d = (dept || "").toLowerCase();
    if (d.includes("pharmacology")) {
      return { gradient: "linear-gradient(135deg, #059669, #10b981)", tagClass: "pharmacology", icon: "heart-pulse" };
    } else if (d.includes("pharmaceutics")) {
      return { gradient: "linear-gradient(135deg, #1d4ed8, #3b82f6)", tagClass: "pharmaceutics", icon: "flask-conical" };
    } else if (d.includes("chemistry")) {
      return { gradient: "linear-gradient(135deg, #6d28d9, #8b5cf6)", tagClass: "chemistry", icon: "microscope" };
    } else if (d.includes("pharmacognosy")) {
      return { gradient: "linear-gradient(135deg, #b45309, #f59e0b)", tagClass: "pharmacognosy", icon: "leaf" };
    } else if (d.includes("practice")) {
      return { gradient: "linear-gradient(135deg, #0284c7, #38bdf8)", tagClass: "practice", icon: "stethoscope" };
    } else if (d.includes("regulatory") || d.includes("dra") || d.includes("quality")) {
      return { gradient: "linear-gradient(135deg, #db2777, #f43f5e)", tagClass: "dra", icon: "file-check" };
    } else {
      return { gradient: "linear-gradient(135deg, #334155, #64748b)", tagClass: "core", icon: "book-open" };
    }
  }

  // Sort strictly in descending order of experience
  faculty.sort((a, b) => (b.expYears || 0) - (a.expYears || 0));

  // 5. Render Horizontal 2-Row Slider Cards with Circular Avatar Portraits
  container.innerHTML = faculty.map(f => {
    const theme = getDeptTheme(f.department);
    const initials = (f.name || "").replace(/^(Mr\.|Ms\.|Dr\.)\s*/i, "").split(" ").filter(Boolean).map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const imgSrc = f.image || `./assets/images/faculty/fac_${f.id}.jpg`;

    return `
      <div class="faculty-card" id="faculty-${f.id}">
        <div class="faculty-card-stripe" style="background:${theme.gradient};"></div>
        <div class="faculty-card-header">
          <div class="faculty-avatar-wrap">
            <div class="faculty-avatar-circle-ring">
              <img src="${imgSrc}" 
                   alt="${f.name}" 
                   class="faculty-portrait-photo" 
                   loading="lazy" 
                   decoding="async" 
                   onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';" />
              <div class="faculty-avatar-monogram" style="display:none; background:${theme.gradient};">
                ${initials}
              </div>
            </div>
            <div class="faculty-avatar-badge" title="Verified PCI Mentor">
              <i data-lucide="check"></i>
            </div>
          </div>

          <div class="faculty-header-info">
            <div class="faculty-header-top-row">
              <span class="faculty-dept-tag ${theme.tagClass}">
                <i data-lucide="${theme.icon}"></i>
                <span>${f.department}</span>
              </span>
              <span class="faculty-exp-pill">
                <i data-lucide="award"></i>
                <span>${f.experience} Exp</span>
              </span>
            </div>
            <h4 class="faculty-name-title" title="${f.name}">${f.name}</h4>
            <div class="faculty-designation-text">${f.designation}</div>
          </div>
        </div>

        <div class="faculty-card-body">
          <div class="faculty-meta-box">
            <div class="fac-credential-item">
              <i data-lucide="graduation-cap"></i>
              <strong>Degree:</strong>
              <span>${f.qualification}</span>
            </div>
            <div class="fac-credential-item">
              <i data-lucide="microscope"></i>
              <strong>Specialization:</strong>
              <span>${f.specialization}</span>
            </div>
          </div>

          <div class="faculty-card-footer-bar">
            <span class="fac-pci-badge">
              <span class="pci-verified-dot"></span>
              <span>Verified Faculty</span>
            </span>
            <span class="fac-campus-pill">
              <i data-lucide="shield-check" style="width:13px;height:13px;color:var(--cbs-gold-600);"></i>
              <span>CBS Pharmacy</span>
            </span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function slideFacultyLeft() {
  const slider = document.getElementById("faculty-grid-container");
  if (slider) {
    slider.scrollBy({ left: -340, behavior: "smooth" });
  }
}
window.slideFacultyLeft = slideFacultyLeft;

function slideFacultyRight() {
  const slider = document.getElementById("faculty-grid-container");
  if (slider) {
    slider.scrollBy({ left: 340, behavior: "smooth" });
  }
}
window.slideFacultyRight = slideFacultyRight;

function filterFacultyByDept(dept, pillEl) {
  document.querySelectorAll(".fac-pill").forEach(p => p.classList.remove("active"));
  if (pillEl) pillEl.classList.add("active");
  const searchInput = document.getElementById("faculty-search-input");
  const query = searchInput ? searchInput.value : "";
  renderFaculty(query, dept);
}
window.filterFacultyByDept = filterFacultyByDept;

function handleFacultySearch(value) {
  renderFaculty(value, currentFacultyDeptFilter);
}
window.handleFacultySearch = handleFacultySearch;

function clearFacultySearch() {
  const searchInput = document.getElementById("faculty-search-input");
  if (searchInput) searchInput.value = "";
  renderFaculty("", "all");
}
window.clearFacultySearch = clearFacultySearch;

function renderHomeToppersPreview() {
  const container = document.getElementById("home-toppers-grid");
  if (!container || !window.CBS_DATA || !window.CBS_DATA.toppers) return;

  // Helper to format clean rank display (only Rank 1, 2, 3...)
  function getTopperRankMeta(rank) {
    if (rank === 1) {
      return { label: "1st Rank", medal: "🥇", rankClass: "rank-1" };
    } else if (rank === 2) {
      return { label: "2nd Rank", medal: "🥈", rankClass: "rank-2" };
    } else if (rank === 3) {
      return { label: "3rd Rank", medal: "🥉", rankClass: "rank-3" };
    } else {
      return { label: `${rank}th Rank`, medal: "🎖️", rankClass: "rank-other" };
    }
  }

  // Top rankers preview on homepage (B.Pharm & D.Pharm)
  let list = window.CBS_DATA.toppers;

  container.innerHTML = list.map(t => {
    const rMeta = getTopperRankMeta(t.rank);
    const courseClass = t.course.toLowerCase() === 'd.pharm' ? 'dpharm' : 'bpharm';

    return `
      <div class="topper-card" id="home-topper-${t.id}">
        <div class="topper-card-stripe ${courseClass}"></div>
        <div class="topper-rank-ribbon ${rMeta.rankClass}">
          <span>${rMeta.medal}</span>
          <span>${rMeta.label}</span>
        </div>

        <div class="topper-avatar-wrap">
          <div class="topper-avatar-ring ${rMeta.rankClass}">
            <img src="${t.image}" alt="${t.name}" class="topper-avatar-img" loading="lazy" decoding="async"
              onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'topper-avatar-monogram\\'>${t.name.slice(0, 2).toUpperCase()}</div>';" />
          </div>
          <div class="topper-medal-badge ${rMeta.rankClass}" title="${rMeta.label}">
            ${rMeta.medal}
          </div>
        </div>

        <h3 class="topper-name">${t.name}</h3>
        <div class="topper-course-badge-row">
          <span class="topper-course-pill ${courseClass}">
            <i data-lucide="${t.course === 'D.Pharm' ? 'flask-conical' : 'graduation-cap'}" style="width:12px;height:12px;"></i>
            <span>${t.course}</span>
          </span>
          <span class="topper-sem-tag ${courseClass}">
            <i data-lucide="calendar" style="width:12px;height:12px;"></i>
            <span>${t.semester}</span>
          </span>
          ${t.batch ? `
            <span class="topper-batch-tag">
              <i data-lucide="users" style="width:11px;height:11px;"></i>
              <span>${t.batch}</span>
            </span>
          ` : ""}
        </div>

        <div class="topper-score-box">
          <div class="topper-score-percentage">
            <span>${t.percentage}</span>
          </div>
          <div class="topper-score-label">${t.course === 'D.Pharm' ? 'Annual Year Score' : 'Semester Score'}</div>
        </div>
      </div>
    `;
  }).join("");

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}
window.renderHomeToppersPreview = renderHomeToppersPreview;

function renderHomeExamResults(filterProg = "all") {
  const container = document.getElementById("home-exam-results-grid");
  if (!container || !window.CBS_DATA || !window.CBS_DATA.examResults) return;

  let results = window.CBS_DATA.examResults;
  if (filterProg !== "all") {
    results = results.filter(r => r.course.toLowerCase() === filterProg.toLowerCase());
  }

  container.innerHTML = results.map(r => {
    const courseClass = r.course.toLowerCase() === 'd.pharm' ? 'dpharm' : 'bpharm';

    return `
      <div class="result-pdf-card" onclick="window.open('${r.pdfUrl}', '_blank')" title="Click to open ${r.title}">
        <div class="result-pdf-card-stripe ${courseClass}"></div>
        <div class="result-card-top-row">
          <span class="topper-course-pill ${courseClass}">
            <i data-lucide="${r.course === 'D.Pharm' ? 'flask-conical' : 'graduation-cap'}" style="width:12px;height:12px;"></i>
            <span>${r.course}</span>
          </span>
          <span class="topper-sem-tag">
            <i data-lucide="calendar" style="width:12px;height:12px;"></i>
            <span>${r.semester}</span>
          </span>
          <span class="topper-batch-tag">
            <i data-lucide="users" style="width:11px;height:11px;"></i>
            <span>${r.batch}</span>
          </span>
        </div>

        <div class="result-card-main-content">
          <div class="result-card-icon-box">
            <i data-lucide="file-text" class="result-doc-icon"></i>
            <span class="result-pdf-pill">PDF</span>
          </div>
          <div class="result-card-text">
            <h3 class="result-title">${r.course} • ${r.semester} ${r.course === 'D.Pharm' ? 'Annual Result' : 'Result'}</h3>
            <p class="result-board-label">${r.board}</p>
            <div class="result-highlight-text">
              <i data-lucide="check-circle-2" style="width:12px;height:12px;color:#10b981;"></i>
              <span>${r.topScore || r.status}</span>
            </div>
          </div>
        </div>

        <div class="result-card-action-bar">
          <div class="result-meta-file">
            <i data-lucide="file-check" style="width:13px;height:13px;color:var(--slate-400);"></i>
            <span>${r.fileSize} • Gazette</span>
          </div>
          <a href="${r.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn-open-result-pdf" onclick="event.stopPropagation()">
            <i data-lucide="file-text" style="width:14px;height:14px;"></i>
            <span>Open Result PDF</span>
            <i data-lucide="external-link" style="width:12px;height:12px;"></i>
          </a>
        </div>
      </div>
    `;
  }).join("");

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}
window.renderHomeExamResults = renderHomeExamResults;

function switchHomeResultsView(mode, btnEl) {
  const resultsGrid = document.getElementById("home-exam-results-grid");
  const toppersGrid = document.getElementById("home-toppers-grid");
  const btnResults = document.getElementById("home-view-btn-results");
  const btnToppers = document.getElementById("home-view-btn-toppers");

  if (mode === "results") {
    if (resultsGrid) resultsGrid.style.display = "grid";
    if (toppersGrid) toppersGrid.style.display = "none";
    if (btnResults) btnResults.classList.add("active");
    if (btnToppers) btnToppers.classList.remove("active");
  } else {
    if (resultsGrid) resultsGrid.style.display = "none";
    if (toppersGrid) toppersGrid.style.display = "grid";
    if (btnResults) btnResults.classList.remove("active");
    if (btnToppers) btnToppers.classList.add("active");
  }
}
window.switchHomeResultsView = switchHomeResultsView;

function renderCirculars(activeCategory = "all") {
  const container = document.getElementById("circulars-list-container");
  if (!container || !window.CBS_DATA) return;

  const circulars = window.CBS_DATA.circulars;
  const filtered = activeCategory === "all"
    ? circulars
    : circulars.filter(c => c.category.toLowerCase() === activeCategory.toLowerCase());

  container.innerHTML = filtered.map(c => `
    <div class="circular-item" id="${c.id}">
      <div class="circular-date-badge">
        <div class="day">${c.date.split(" ")[1].replace(",", "")}</div>
        <div class="month">${c.date.split(" ")[0].slice(0, 3)}</div>
      </div>
      <div class="circular-content">
        <span class="circular-category-badge ${c.urgent ? 'urgent' : ''}">${c.category} ${c.urgent ? '• Important' : ''}</span>
        <h4 class="circular-title">${c.title}</h4>
        <p class="circular-summary">${c.summary}</p>
      </div>
      <div class="circular-actions-wrap" style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
        ${c.pdfUrl ? `
          <a href="${c.pdfUrl}" target="_blank" class="circular-download-btn pdf-btn" style="text-decoration:none; background:linear-gradient(135deg, var(--cbs-gold-500), var(--cbs-gold-600)); color:var(--cbs-primary-950); font-weight:700; border-color:var(--cbs-gold-500);">
            <i data-lucide="file-down" style="width:14px;height:14px;"></i>
            <span>PDF Order</span>
          </a>
        ` : ''}
        <button class="circular-download-btn" onclick="openNoticeModal('${c.id}')">
          <i data-lucide="file-text" style="width:14px;height:14px;"></i>
          <span>Read Notice</span>
        </button>
      </div>
    </div>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function filterCirculars(category, pillEl) {
  document.querySelectorAll(".circ-pill").forEach(p => p.classList.remove("active"));
  if (pillEl) pillEl.classList.add("active");
  renderCirculars(category);
}
window.filterCirculars = filterCirculars;

function renderRecruiterMarquee() {
  const container = document.getElementById("recruiter-marquee-track");
  if (!container || !window.CBS_DATA) return;

  const recruiters = window.CBS_DATA.recruiters;
  const content = recruiters.map(r => `
    <div class="recruiter-chip">
      <i data-lucide="building-2" style="width:18px;height:18px;color:var(--cbs-gold-600);"></i>
      <span>${r.name}</span>
    </div>
  `).join("");

  // Duplicate for smooth continuous marquee
  container.innerHTML = `
    <div class="marquee-group">${content}</div>
    <div class="marquee-group" aria-hidden="true">${content}</div>
  `;

  if (typeof lucide !== "undefined") lucide.createIcons();
}

/* ==========================================================================
   Events & Activities Showcase Engine
   (Diwali, Dandiya Raas, Seminars, Guest Lectures, Presentations, Workshops)
   ========================================================================== */

let currentEventsFilter = "all";

function renderEventsAndActivities(category = "all") {
  const container = document.getElementById("events-activities-grid");
  if (!container || !window.CBS_DATA || !window.CBS_DATA.eventsAndActivities) return;

  currentEventsFilter = category;
  const allItems = window.CBS_DATA.eventsAndActivities;
  const filtered = category === "all" ? allItems : allItems.filter(item => item.category === category);

  container.innerHTML = filtered.map(item => `
    <div class="event-activity-card cbs-reveal cbs-reveal-scale" id="${item.id}">
      <div class="event-card-media" onclick="openLightbox('${item.image}', '${item.title.replace(/'/g, "\\'")}')">
        <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" />
        <span class="event-type-badge" style="background:${item.badgeColor || '#f59e0b'};">
          ${item.category === 'events' ? '<i data-lucide="sparkles" style="width:13px;height:13px;"></i>' : '<i data-lucide="book-open" style="width:13px;height:13px;"></i>'}
          <span>${item.typeLabel}</span>
        </span>
        <span class="event-date-chip">
          <i data-lucide="calendar" style="width:13px;height:13px;"></i>
          <span>${item.date}</span>
        </span>
        <div class="event-media-overlay">
          <i data-lucide="zoom-in" style="width:26px;height:26px;"></i>
          <span>Click to View Full Photo</span>
        </div>
      </div>
      <div class="event-card-body">
        <div class="event-location-row">
          <i data-lucide="map-pin" style="width:14px;height:14px;color:var(--cbs-gold-600);flex-shrink:0;"></i>
          <span>${item.location}</span>
        </div>
        <h3 class="event-card-title">${item.title}</h3>
        <p class="event-card-desc">${item.summary}</p>
        
        <div class="event-highlights-box">
          <div class="event-highlights-heading">Key Highlights & Activities:</div>
          <ul class="event-highlights-list">
            ${(item.highlights || []).map(h => `
              <li>
                <i data-lucide="check-circle-2"></i>
                <span>${h}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div class="event-card-footer">
          <button type="button" class="btn-event-view" onclick="openLightbox('${item.image}', '${item.title.replace(/'/g, "\\'")}')">
            <i data-lucide="image" style="width:14px;height:14px;"></i>
            <span>View Full Photo</span>
          </button>
          <a href="https://wa.me/919310123196?text=Hello%20CBS%20College,%20I%20saw%20the%20${encodeURIComponent(item.typeLabel)}%20(${encodeURIComponent(item.title)}).%20Please%20share%20more%20details." target="_blank" class="btn-event-share" title="Inquire on WhatsApp">
            <i data-lucide="message-circle" style="width:15px;height:15px;"></i>
            <span>Inquire</span>
          </a>
        </div>
      </div>
    </div>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}
window.renderEventsAndActivities = renderEventsAndActivities;

function filterEventsAndActivities(category, btn) {
  document.querySelectorAll("#events-category-filters .event-pill").forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderEventsAndActivities(category);
}
window.filterEventsAndActivities = filterEventsAndActivities;

function renderApprovals() {
  const container = document.getElementById("approvals-grid-container");
  if (!container || !window.CBS_DATA) return;

  const approvals = window.CBS_DATA.approvalsList;
  container.innerHTML = approvals.map(a => `
    <div class="approval-card">
      <div class="approval-badge-icon">
        <i data-lucide="shield-check"></i>
      </div>
      <h4>${a.body}</h4>
      <div class="approval-type">${a.type}</div>
      <p class="approval-scope">${a.scope}</p>
      <div class="approval-status-chip">
        <i data-lucide="badge-check" style="width:14px;height:14px;"></i>
        <span>${a.status}</span>
      </div>
    </div>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function renderTestimonials() {
  const container = document.getElementById("testimonials-grid-container");
  if (!container || !window.CBS_DATA) return;

  const testimonials = window.CBS_DATA.testimonials;
  container.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <i data-lucide="quote" class="quote-icon"></i>
      <p class="testimonial-quote">"${t.quote}"</p>
      <div class="testimonial-author">
        <img class="author-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy" decoding="async" />
        <div class="author-info">
          <h4>${t.name}</h4>
          <div class="batch">${t.batch}</div>
          <div class="role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function renderFaqs() {
  const container = document.getElementById("faqs-container");
  if (!container || !window.CBS_DATA) return;

  const faqs = window.CBS_DATA.faqs;
  container.innerHTML = faqs.map((f, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''}">
      <button class="faq-question-btn" onclick="toggleFaq(this)">
        <span>${f.q}</span>
        <i data-lucide="chevron-down" class="faq-chevron"></i>
      </button>
      <div class="faq-answer">
        <p>${f.a}</p>
      </div>
    </div>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function toggleFaq(btn) {
  const item = btn.closest(".faq-item");
  const isOpen = item.classList.contains("open");

  // Close all other FAQs
  document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));

  if (!isOpen) {
    item.classList.add("open");
  }
}
window.toggleFaq = toggleFaq;

function toggleMobileDrawer() {
  const overlay = document.getElementById("mobile-drawer-overlay");
  if (overlay) {
    overlay.classList.toggle("active");
    if (overlay.classList.contains("active")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
}
window.toggleMobileDrawer = toggleMobileDrawer;

function closeMobileDrawer() {
  const overlay = document.getElementById("mobile-drawer-overlay");
  if (overlay) {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}
window.closeMobileDrawer = closeMobileDrawer;

function setupNavigation() {
  const masterHeader = document.getElementById("master-header");

  // Sticky Header Animation: Never hides, smoothly docks and compacts on scroll
  window.addEventListener("scroll", () => {
    if (masterHeader) {
      if (window.scrollY > 40) {
        masterHeader.classList.add("scrolled");
      } else {
        masterHeader.classList.remove("scrolled");
      }
    }
  }, { passive: true });

  // Active section spy
  window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll(`.nav-link[href*="#${sectionId}"]`).forEach(link => {
          link.classList.add("active");
        });
      } else {
        document.querySelectorAll(`.nav-link[href*="#${sectionId}"]`).forEach(link => {
          link.classList.remove("active");
        });
      }
    });
  }, { passive: true });

  // Ensure clean official logo from assets/images/logo.png
  try {
    localStorage.removeItem("cbs_custom_logo");
  } catch (e) {
    // Ignore storage restriction if any
  }
}

/* ==========================================================================
   Toast Notification Handler
   ========================================================================== */

function showToast(message) {
  const toast = document.getElementById("cbs-toast");
  const msgEl = document.getElementById("toast-message");
  if (toast && msgEl) {
    msgEl.textContent = message;
    toast.classList.add("active");
    if (window.toastTimeout) clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
      toast.classList.remove("active");
    }, 4500);
  }
}
window.showToast = showToast;

/* ==========================================================================
   Global Search Functionality (Ctrl + K)
   ========================================================================== */

function setupGlobalSearch() {
  const searchModal = document.getElementById("search-modal");
  const searchInput = document.getElementById("global-search-input");
  const resultsContainer = document.getElementById("search-results-list");

  if (!searchModal || !searchInput || !resultsContainer) return;

  // Shortcut Ctrl + K or Cmd + K
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      openSearchModal();
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === "l" || e.key === "L")) {
      e.preventDefault();
      openLeadsPortalModal();
    }
    if (e.key === "Escape") {
      if (searchModal && searchModal.classList.contains("active")) closeSearchModal();
      const leadsModal = document.getElementById("admin-leads-modal");
      if (leadsModal && leadsModal.classList.contains("active")) closeLeadsPortalModal();
    }
  });

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    if (query.length < 2) {
      resultsContainer.innerHTML = `
        <div style="text-align: center; color: var(--slate-400); padding: 2rem;">
          Type at least 2 characters to search across courses, faculty, departments, circulars...
        </div>
      `;
      return;
    }

    const matches = [];

    // Search Programs
    window.CBS_DATA.programs.forEach(p => {
      if (p.title.toLowerCase().includes(query) || p.summary.toLowerCase().includes(query) || (p.keyPillars && p.keyPillars.some(k => k.toLowerCase().includes(query)))) {
        matches.push({
          type: p.isExternal ? "Allied Course (iote.in)" : "Program",
          title: p.title,
          desc: p.summary,
          link: p.externalUrl ? p.externalUrl : `#card-${p.id}`,
          action: () => {
            closeSearchModal();
            if (p.externalUrl) {
              window.open(p.externalUrl, "_blank");
            } else {
              openProgramDetailsModal(p.id);
            }
          }
        });
      }
    });

    // Search Faculty
    window.CBS_DATA.faculty.forEach(f => {
      if (f.name.toLowerCase().includes(query) || f.specialization.toLowerCase().includes(query) || f.department.toLowerCase().includes(query)) {
        matches.push({
          type: "Faculty",
          title: `${f.name} - ${f.designation}`,
          desc: `${f.department} | Specialization: ${f.specialization}`,
          link: `#faculty`,
          action: () => {
            closeSearchModal();
            const el = document.getElementById("faculty");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }
        });
      }
    });

    // Search Departments
    window.CBS_DATA.departments.forEach(d => {
      if (d.name.toLowerCase().includes(query) || d.description.toLowerCase().includes(query)) {
        matches.push({
          type: "Department",
          title: d.name,
          desc: d.description,
          link: `#departments`,
          action: () => {
            closeSearchModal();
            const el = document.getElementById("departments");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }
        });
      }
    });

    // Search Circulars
    window.CBS_DATA.circulars.forEach(c => {
      if (c.title.toLowerCase().includes(query) || c.summary.toLowerCase().includes(query)) {
        matches.push({
          type: "Notice",
          title: c.title,
          desc: `${c.date} • ${c.summary}`,
          link: `#circulars`,
          action: () => {
            closeSearchModal();
            openNoticeModal(c.id);
          }
        });
      }
    });

    // Search Events & Activities
    if (window.CBS_DATA.eventsAndActivities) {
      window.CBS_DATA.eventsAndActivities.forEach(ev => {
        if (ev.title.toLowerCase().includes(query) || ev.summary.toLowerCase().includes(query) || ev.typeLabel.toLowerCase().includes(query)) {
          matches.push({
            type: ev.category === "events" ? "Event" : "Activity",
            title: ev.title,
            desc: `${ev.typeLabel} • ${ev.summary}`,
            link: `#events-activities`,
            action: () => {
              closeSearchModal();
              const el = document.getElementById(ev.id) || document.getElementById("events-activities");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }
          });
        }
      });
    }

    if (matches.length === 0) {
      resultsContainer.innerHTML = `
        <div style="text-align: center; color: var(--slate-400); padding: 2rem;">
          No matching records found for "${e.target.value}".
        </div>
      `;
    } else {
      resultsContainer.innerHTML = matches.map((m, idx) => `
        <a class="search-result-item" href="${m.link}" onclick="event.preventDefault(); window.searchItemActions[${idx}]();">
          <div class="search-result-title">
            <span>${m.title}</span>
            <span class="search-result-badge">${m.type}</span>
          </div>
          <div class="search-result-desc">${m.desc}</div>
        </a>
      `).join("");

      window.searchItemActions = matches.map(m => m.action);
    }
  });
}

function openSearchModal() {
  const modal = document.getElementById("search-modal");
  const input = document.getElementById("global-search-input");
  if (modal && input) {
    modal.classList.add("active");
    input.value = "";
    input.focus();
  }
}
window.openSearchModal = openSearchModal;

function closeSearchModal() {
  const modal = document.getElementById("search-modal");
  if (modal) modal.classList.remove("active");
}
window.closeSearchModal = closeSearchModal;

/* ==========================================================================
   Modals (Admission, Program Details, Notice, Lightbox)
   ========================================================================== */

function setupModals() {
  // Close modals on clicking outside box
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove("active");
      }
    });
  });

  // Close modals on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.active, .lightbox-modal.active").forEach(m => {
        m.classList.remove("active");
      });
    }
  });
}

function openAdmissionModal(courseId = "bpharm") {
  const modal = document.getElementById("admission-modal");
  const select = document.getElementById("modal-course-select");
  if (modal) {
    if (select && courseId) {
      const match = Array.from(select.options).find(opt => opt.value.toLowerCase() === courseId.toLowerCase());
      if (match) {
        select.value = match.value;
      }
    }
    modal.classList.add("active");
  }
}
window.openAdmissionModal = openAdmissionModal;

function closeAdmissionModal() {
  const modal = document.getElementById("admission-modal");
  if (modal) modal.classList.remove("active");
}
window.closeAdmissionModal = closeAdmissionModal;

function openProgramDetailsModal(programId) {
  const modal = document.getElementById("program-details-modal");
  const contentBox = document.getElementById("program-details-content");
  if (!modal || !contentBox || !window.CBS_DATA) return;

  const prog = window.CBS_DATA.programs.find(p => p.id === programId);
  if (!prog) return;

  contentBox.innerHTML = `
    <div style="margin-bottom: 1.5rem;">
      <span class="program-badge-floating" style="position:static;display:inline-block;margin-bottom:0.75rem;">${prog.badge}</span>
      <h2 style="font-size: 1.75rem; margin-bottom: 0.5rem; color: var(--cbs-primary-950);">${prog.title}</h2>
      <p style="color: var(--cbs-gold-600); font-weight: 600; font-size: 0.9rem;">
        Affiliation: ${prog.affiliation} | Approved by ${prog.approval}
      </p>
    </div>

    <div style="background: var(--slate-50); border: 1px solid var(--slate-200); padding: 1.25rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
      <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--cbs-primary-950);">Eligibility Criteria:</h4>
      <p style="font-size: 0.875rem; color: var(--slate-700);">${prog.eligibility}</p>
    </div>

    <h4 style="font-size: 1.05rem; margin-bottom: 0.85rem; color: var(--cbs-primary-950);">Key Career Outcomes:</h4>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.65rem; margin-bottom: 1.75rem;">
      ${prog.careerProspects.map(c => `
        <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: var(--slate-700); background: #ffffff; border: 1px solid var(--slate-200); padding: 0.5rem 0.75rem; border-radius: var(--radius-sm);">
          <i data-lucide="check-circle-2" style="width:16px;height:16px;color:var(--cbs-gold-600);flex-shrink:0;"></i>
          <span>${c}</span>
        </div>
      `).join("")}
    </div>

    <h4 style="font-size: 1.05rem; margin-bottom: 0.85rem; color: var(--cbs-primary-950);">Curriculum Structure by Semester/Year:</h4>
    <div style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 2rem;">
      ${prog.curriculumHighlights.map(ch => `
        <div style="background: var(--slate-50); border-left: 3px solid var(--cbs-gold-500); padding: 0.75rem 1rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0;">
          <strong style="display:block; font-size: 0.85rem; color: var(--cbs-primary-950);">${ch.sem}</strong>
          <span style="font-size: 0.825rem; color: var(--slate-600);">${ch.subjects}</span>
        </div>
      `).join("")}
    </div>

    <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
      ${prog.externalUrl ? `
        <a href="${prog.externalUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary-hero" style="flex:1 1 200px; justify-content:center; text-decoration:none;">
          <i data-lucide="external-link" style="width:18px;height:18px;"></i>
          <span>Visit Official Portal (iote.in)</span>
        </a>
      ` : `
        <button class="btn-primary-hero" style="flex:1 1 200px; justify-content:center;" onclick="closeProgramDetailsModal(); openAdmissionModal('${prog.id}');">
          <span>Apply for ${prog.id.toUpperCase()}</span>
        </button>
      `}
      <button class="btn-secondary-hero" style="flex:1 1 120px; color:var(--cbs-primary-950); border-color:var(--slate-300); justify-content:center;" onclick="closeProgramDetailsModal();">
        <span>Close</span>
      </button>
    </div>
  `;

  modal.classList.add("active");
  if (typeof lucide !== "undefined") lucide.createIcons();
}
window.openProgramDetailsModal = openProgramDetailsModal;

function closeProgramDetailsModal() {
  const modal = document.getElementById("program-details-modal");
  if (modal) modal.classList.remove("active");
}
window.closeProgramDetailsModal = closeProgramDetailsModal;

function openChairmanAboutModal() {
  const modal = document.getElementById("chairman-about-modal");
  if (modal) {
    modal.classList.add("active");
    if (typeof lucide !== "undefined") lucide.createIcons();
  }
}
window.openChairmanAboutModal = openChairmanAboutModal;

function closeChairmanAboutModal() {
  const modal = document.getElementById("chairman-about-modal");
  if (modal) {
    modal.classList.remove("active");
  }
}
window.closeChairmanAboutModal = closeChairmanAboutModal;

function openNoticeModal(noticeId) {
  const modal = document.getElementById("notice-modal");
  const contentBox = document.getElementById("notice-modal-content");
  if (!modal || !contentBox || !window.CBS_DATA) return;

  const notice = window.CBS_DATA.circulars.find(c => c.id === noticeId);
  if (!notice) return;

  contentBox.innerHTML = `
    <div style="margin-bottom: 1.25rem;">
      <span class="circular-category-badge ${notice.urgent ? 'urgent' : ''}" style="margin-bottom: 0.5rem; display:inline-block;">${notice.category} Notice ${notice.urgent ? '• Important' : ''}</span>
      <h3 style="font-size: 1.35rem; color: var(--cbs-primary-950); margin-bottom: 0.5rem; line-height: 1.3;">${notice.title}</h3>
      <div style="font-size: 0.85rem; color: var(--slate-500);">Published Date: <strong>${notice.date}</strong> | Regulatory Board Reference: <strong>CBS/NOT/${notice.id.toUpperCase()}/2026</strong></div>
    </div>

    ${notice.image ? `
      <div style="margin-bottom: 1.25rem; border: 1px solid var(--slate-200); border-radius: var(--radius-md); overflow: hidden; background: #ffffff; box-shadow: 0 4px 14px rgba(0,0,0,0.06);">
        <div style="background: var(--slate-100); padding: 0.6rem 1rem; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--slate-200); font-size: 0.82rem; color: var(--slate-700); font-weight: 600;">
          <span style="display:inline-flex; align-items:center; gap:0.4rem;">
            <i data-lucide="${notice.pdfUrl ? 'file-text' : 'file-text'}" style="width:15px;height:15px;color:var(--cbs-gold-600);"></i>
            <span>${notice.category === 'Compliance' ? 'Official Signed Order / Committee Gazette' : (notice.category === 'Examination' ? 'Official Examination Date-Sheet Document' : 'Official Circular Document')}</span>
          </span>
          <a href="${notice.pdfUrl || notice.image}" target="_blank" style="color:var(--cbs-primary-700); text-decoration:none; font-weight:700; display:inline-flex; align-items:center; gap:0.25rem;">
            <i data-lucide="${notice.pdfUrl ? 'file-down' : 'external-link'}" style="width:13px;height:13px;"></i>
            <span>${notice.pdfUrl ? 'Download Official PDF' : 'View Full Document'}</span>
          </a>
        </div>
        <a href="${notice.pdfUrl || notice.image}" target="_blank" title="Click to view full high resolution document">
          <img src="${notice.image}" alt="${notice.title}" style="width: 100%; max-height: 520px; object-fit: contain; display: block; cursor: zoom-in; background: #ffffff; padding: 0.5rem;" />
        </a>
      </div>
    ` : ''}

    <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 1.25rem; font-size: 0.9rem; color: var(--slate-700); line-height: 1.65; margin-bottom: 1.5rem;">
      <p style="margin-bottom: 0.75rem; font-weight: 500;">${notice.summary}</p>
      ${notice.detailsHtml || ''}
      <p style="font-size: 0.8rem; color: var(--slate-500); margin: 0; border-top: 1px solid var(--slate-200); padding-top: 0.65rem;">
        This is an authentic verified notification issued under the seal and authority of Pt. B.D. Sharma University of Health Sciences, Rohtak & Academic Council, CBS College of Pharmacy & Technology, Faridabad.
      </p>
    </div>

    <div style="display: flex; gap: 0.75rem; align-items: center; justify-content: flex-end; flex-wrap: wrap;">
      ${notice.pdfUrl ? `
        <a href="${notice.pdfUrl}" target="_blank" class="btn-program-primary" style="text-decoration:none; flex: 1 1 220px; justify-content: center; background: linear-gradient(135deg, var(--cbs-gold-500), var(--cbs-gold-600)); color: var(--cbs-primary-950); font-weight: 700; box-shadow: 0 4px 14px rgba(245,158,11,0.3);">
          <i data-lucide="file-down" style="width:16px;height:16px;"></i>
          <span>Download Official PDF Order</span>
        </a>
      ` : ''}
      ${notice.image && !notice.pdfUrl ? `
        <a href="${notice.image}" target="_blank" class="btn-program-primary" style="text-decoration:none; flex: 1 1 200px; justify-content: center;">
          <i data-lucide="external-link" style="width:16px;height:16px;"></i>
          <span>Open Full Document</span>
        </a>
      ` : ''}
      <button class="btn-program-details" onclick="closeNoticeModal();" style="flex: 0 1 120px; text-align: center;">Close</button>
    </div>
  `;

  modal.classList.add("active");
  if (typeof lucide !== "undefined") lucide.createIcons();
}
window.openNoticeModal = openNoticeModal;

function closeNoticeModal() {
  const modal = document.getElementById("notice-modal");
  if (modal) modal.classList.remove("active");
}
window.closeNoticeModal = closeNoticeModal;

function openLightbox(imageUrl, title, actionHtml) {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-target-img");
  const caption = document.getElementById("lightbox-caption");
  const actions = document.getElementById("lightbox-actions");
  if (modal && img) {
    img.src = imageUrl;
    if (caption) caption.textContent = title || "";
    if (actions) {
      actions.innerHTML = actionHtml || "";
      if (window.lucide) lucide.createIcons();
    }
    modal.classList.add("active");
  }
}
window.openLightbox = openLightbox;

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  if (modal) {
    modal.classList.remove("active");
    const actions = document.getElementById("lightbox-actions");
    if (actions) actions.innerHTML = "";
  }
}
window.closeLightbox = closeLightbox;

function openCharterLightbox(type) {
  const charters = {
    vision: {
      img: './assets/images/about/cbs-vision-poster.webp',
      title: 'CBS College of Pharmacy & Technology — Our Vision'
    },
    motto: {
      img: './assets/images/about/cbs-motto-poster.webp',
      title: 'CBS College of Pharmacy & Technology — Institutional Motto'
    },
    mission: {
      img: './assets/images/about/cbs-mission-poster.webp',
      title: 'CBS College of Pharmacy & Technology — Our Mission'
    }
  };
  const c = charters[type];
  if (!c) return;
  openLightbox(c.img, c.title, "");
}
window.openCharterLightbox = openCharterLightbox;

function switchCharterTab(tabName) {
  const cards = document.querySelectorAll('.charter-item-card');
  const tabs = document.querySelectorAll('.charter-pill-tab');
  const grid = document.getElementById('charter-grid-view');

  tabs.forEach(btn => btn.classList.remove('active'));

  tabs.forEach(btn => {
    const onclickAttr = btn.getAttribute('onclick') || '';
    if (onclickAttr.indexOf("'" + tabName + "'") !== -1) {
      btn.classList.add('active');
    }
  });

  if (tabName === 'all') {
    if (grid) grid.className = 'charter-cards-grid mode-all';
    cards.forEach(card => card.style.display = 'flex');
  } else {
    if (grid) grid.className = 'charter-cards-grid mode-single';
    cards.forEach(card => {
      if (card.id === 'charter-card-' + tabName) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }
}
window.switchCharterTab = switchCharterTab;

/* ==========================================================================
   Enquiry Form Submissions & WhatsApp Dispatch
   ========================================================================== */

function setupEnquiryForms() {
  const heroForm = document.getElementById("hero-enquiry-form");
  const modalForm = document.getElementById("modal-enquiry-form");

  if (heroForm) {
    heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleFormSubmit(heroForm, "hero");
    });
  }

  if (modalForm) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleFormSubmit(modalForm, "modal");
    });
  }
}

function handleFormSubmit(form, source) {
  const name = form.querySelector('[name="fullName"]')?.value?.trim() || "";
  const phone = form.querySelector('[name="phone"]')?.value?.trim() || "";
  const courseSelect = form.querySelector('[name="course"]');
  const rawCourse = courseSelect?.value || "B.Pharm";
  const selectedLabel = courseSelect?.selectedOptions?.[0]?.textContent?.trim();
  const courseMap = {
    "B.Pharm": "Bachelor of Pharmacy (B.Pharm - 4 Years)",
    "bpharm": "Bachelor of Pharmacy (B.Pharm - 4 Years)",
    "D.Pharm": "Diploma in Pharmacy (D.Pharm - 2 Years)",
    "dpharm": "Diploma in Pharmacy (D.Pharm - 2 Years)",
    "B.Pharm-LEET": "B.Pharm Lateral Entry (LEET - 2nd Year)",
    "leet": "B.Pharm Lateral Entry (LEET - 2nd Year)",
    "Other-Courses": "Other Courses (BCA, BBA, B.Ed, BMLT - iote.in)",
    "other-courses": "Other Courses (BCA, BBA, B.Ed, BMLT - iote.in)"
  };
  const course = courseMap[rawCourse] || selectedLabel || rawCourse;
  const city = form.querySelector('[name="city"]')?.value?.trim() || "Faridabad, Delhi NCR";

  if (!phone || phone.replace(/\D/g, "").length < 10) {
    alert("Please provide a valid 10-digit mobile number so our admissions counselor can connect with you.");
    return;
  }

  const now = new Date();
  const dateFormatted = now.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });

  const isIote = /other-courses|iote|bca|bba|b\.?ed|bmlt/i.test(`${rawCourse} ${course}`);
  const leadData = {
    id: "lead-" + Date.now(),
    name: name,
    phone: phone,
    course: course,
    city: city,
    institute: isIote ? "IOTE" : "CBS",
    date: dateFormatted,
    source: (source === "hero" ? "Hero Direct Desk" : "Admission Modal") + (isIote ? " (IOTE)" : ""),
    status: "New"
  };

  // 1. Silently record lead in LocalStorage & persistent cloud API (/api/enquiry) for ERP Portal
  try {
    const existing = JSON.parse(localStorage.getItem("cbs_leads") || "[]");
    existing.unshift(leadData);
    localStorage.setItem("cbs_leads", JSON.stringify(existing));
  } catch (e) { }

  fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(leadData),
    keepalive: true
  }).catch(() => { });

  // 2. Pre-generate formatted WhatsApp message directly to Admin (+91 9310123196)
  const adminWhatsApp = "919310123196";
  const message = `🎓 *NEW ADMISSION ENQUIRY - CBS COLLEGE* 🎓\n━━━━━━━━━━━━━━━━━━━━\n👤 *Student Name:* ${name}\n📞 *Mobile Number:* ${phone}\n📚 *Interested Program:* ${course}\n📍 *City / District:* ${city}\n⏰ *Date & Time:* ${dateFormatted}\n🌐 *Source:* ${source === "hero" ? "Website Hero Desk" : "Admission Modal"}\n━━━━━━━━━━━━━━━━━━━━\n_Hello CBS Admissions Cell, please share detailed syllabus, admission eligibility and fee schedule._`;

  const whatsappUrl = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;

  // 3. Immediately dispatch directly to Admin's WhatsApp (No website login needed by Admin)
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  if (isMobile) {
    setTimeout(() => {
      window.location.href = whatsappUrl;
    }, 250);
  } else {
    try {
      const win = window.open(whatsappUrl, "_blank");
      if (!win || win.closed || typeof win.closed === "undefined") {
        window.location.href = whatsappUrl;
      }
    } catch (err) {
      window.location.href = whatsappUrl;
    }
  }

  // 4. Display high-converting instant confirmation card
  form.innerHTML = `
    <div style="text-align: center; padding: 2rem 1rem;">
      <div style="width: 58px; height: 58px; border-radius: 50%; background: #dcfce7; color: #16a34a; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; border: 2px solid #86efac;">
        <i data-lucide="check-circle" style="width: 32px; height: 32px;"></i>
      </div>
      <h3 style="color: ${source === 'hero' ? '#ffffff' : 'var(--cbs-primary-950)'}; font-size: 1.3rem; margin-bottom: 0.5rem; font-weight: 800;">
        Enquiry Sent Directly to WhatsApp!
      </h3>
      <p style="color: ${source === 'hero' ? 'var(--slate-300)' : 'var(--slate-600)'}; font-size: 0.88rem; margin-bottom: 0.5rem; line-height: 1.55;">
        Thank you <strong>${name}</strong>. Your enquiry for <strong>${course}</strong> has been forwarded directly to our Admissions Officer's WhatsApp (<strong>+91 9310123196</strong>).
      </p>
      <p style="color: var(--cbs-gold-400); font-size: 0.82rem; margin-bottom: 1.5rem; font-weight: 700;">
        Our Admissions Officer will call you at <strong>${phone}</strong> shortly.
      </p>
      <div style="display:flex; flex-direction:column; gap:0.65rem;">
        <a href="${whatsappUrl}" target="_blank" class="btn-submit-enquiry" style="background:#25d366; color:#ffffff; text-decoration:none; display:inline-flex; align-items:center; justify-content:center; gap:0.5rem; font-weight:700; box-shadow: 0 4px 14px rgba(37, 211, 102, 0.4);">
          <i data-lucide="message-circle" style="width: 18px; height: 18px;"></i>
          <span>Click Here if WhatsApp Did Not Open Automatically</span>
        </a>
      </div>
    </div>
  `;

  if (typeof lucide !== "undefined") lucide.createIcons();
}

/* ==========================================================================
   Admin Admission Enquiries & Leads Portal Engine (Protected)
   ========================================================================== */

let currentLeadsList = [];
let currentAdminPin = "";

async function loadAllLeads() {
  let serverLeads = [];
  try {
    const res = await fetch(`/api/leads?pin=${encodeURIComponent(currentAdminPin || 'cbs2027')}`);
    if (res.ok) {
      serverLeads = await res.json();
    }
  } catch (e) { }

  let localLeads = [];
  try {
    localLeads = JSON.parse(localStorage.getItem("cbs_leads") || "[]");
  } catch (e) { }

  // Merge unique by phone + date or id
  const map = new Map();
  if (Array.isArray(serverLeads)) {
    serverLeads.forEach(l => {
      if (l && l.phone) map.set(l.phone + "_" + (l.date || ''), l);
    });
  }
  if (Array.isArray(localLeads)) {
    localLeads.forEach(l => {
      if (l && l.phone) map.set(l.phone + "_" + (l.date || ''), l);
    });
  }

  currentLeadsList = Array.from(map.values());
  return currentLeadsList;
}

async function openLeadsPortalModal() {
  const pin = prompt("🔒 Admin Security Authentication Required\nPlease enter Admin Security PIN to view admission enquiries:");
  if (!pin) return;
  if (pin.trim() !== "cbs2027" && pin.trim() !== "9910685202") {
    alert("❌ Access Denied: Incorrect PIN. Student lead records are strictly confidential.");
    return;
  }
  currentAdminPin = pin.trim();
  const modal = document.getElementById("admin-leads-modal");
  if (!modal) return;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  await renderLeadsTable();
}
window.openLeadsPortalModal = openLeadsPortalModal;

function closeLeadsPortalModal() {
  const modal = document.getElementById("admin-leads-modal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = "";
}
window.closeLeadsPortalModal = closeLeadsPortalModal;

async function renderLeadsTable(searchTerm = "") {
  const container = document.getElementById("leads-table-body");
  const countBadge = document.getElementById("leads-count-badge");
  if (!container) return;

  container.innerHTML = `
    <tr>
      <td colspan="6" style="text-align:center; padding: 2rem; color: var(--slate-500);">
        Loading enquiries...
      </td>
    </tr>
  `;

  const leads = await loadAllLeads();
  let filtered = leads;
  if (searchTerm && searchTerm.trim() !== "") {
    const q = searchTerm.toLowerCase().trim();
    filtered = leads.filter(l =>
      (l.name && l.name.toLowerCase().includes(q)) ||
      (l.phone && l.phone.includes(q)) ||
      (l.course && l.course.toLowerCase().includes(q)) ||
      (l.city && l.city.toLowerCase().includes(q))
    );
  }

  if (countBadge) {
    countBadge.textContent = `${filtered.length} Total Enquiries`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; padding: 3rem 1rem; color: var(--slate-500);">
          <i data-lucide="inbox" style="width:40px;height:40px;margin: 0 auto 0.75rem;opacity:0.5;display:block;"></i>
          <strong style="color:var(--cbs-primary-950);font-size:1.05rem;">No Admission Enquiries Found</strong>
          <p style="font-size:0.85rem;margin:0.35rem 0 0 0;">New student enquiries submitted on the website will be logged here automatically.</p>
        </td>
      </tr>
    `;
    if (typeof lucide !== "undefined") lucide.createIcons();
    return;
  }

  container.innerHTML = filtered.map((l, idx) => `
    <tr style="border-bottom:1px solid var(--slate-200);">
      <td style="padding:0.85rem 1rem; font-size:0.8rem; color: var(--slate-600); white-space:nowrap;">
        <strong>${l.date || 'Today'}</strong>
      </td>
      <td style="padding:0.85rem 1rem;">
        <strong style="color:var(--cbs-primary-950); font-size:0.95rem; display:block;">${l.name || 'Anonymous'}</strong>
        <span style="font-size:0.75rem; color:var(--slate-500);">${l.source || 'Website Lead'}</span>
      </td>
      <td style="padding:0.85rem 1rem;">
        <a href="tel:${l.phone}" style="font-weight:700; color:var(--cbs-primary-900); text-decoration:none; display:inline-flex; align-items:center; gap:0.35rem;">
          <i data-lucide="phone" style="width:14px;height:14px;color:var(--cbs-gold-600);"></i>
          <span>${l.phone}</span>
        </a>
      </td>
      <td style="padding:0.85rem 1rem;">
        <span class="aff-tag highlight" style="font-size:0.75rem; padding:0.25rem 0.6rem;">${l.course || 'B.Pharm'}</span>
      </td>
      <td style="padding:0.85rem 1rem; font-size:0.85rem; color:var(--slate-700);">
        ${l.city || 'Delhi NCR'}
      </td>
      <td style="padding:0.85rem 1rem;">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <a href="tel:${l.phone}" class="btn-program-primary" style="padding:0.4rem 0.65rem; font-size:0.75rem; text-decoration:none;" title="Call Student">
            <i data-lucide="phone-call" style="width:13px;height:13px;"></i> Call
          </a>
          <a href="https://wa.me/91${(l.phone || '').replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(l.name || 'Student')},%20Greetings%20from%20CBS%20College%20of%20Pharmacy%20%26%20Technology.%20We%20received%20your%20admission%20enquiry%20for%20${encodeURIComponent(l.course || 'Pharmacy')}.%20How%20can%20we%20assist%20you%20today?" target="_blank" class="btn-secondary-hero" style="padding:0.4rem 0.65rem; font-size:0.75rem; background:#25d366; color:#ffffff; border-color:#25d366; text-decoration:none;" title="Chat on WhatsApp">
            <i data-lucide="message-circle" style="width:13px;height:13px;"></i> WhatsApp
          </a>
          <button type="button" onclick="deleteLead('${l.phone}', '${l.date}')" style="background:transparent;border:none;cursor:pointer;color:var(--slate-400);padding:0.4rem;" title="Delete Record">
            <i data-lucide="trash-2" style="width:15px;height:15px;"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();
}
window.renderLeadsTable = renderLeadsTable;

function deleteLead(phone, date) {
  if (!confirm("Are you sure you want to remove this enquiry from your dashboard?")) return;
  try {
    let local = JSON.parse(localStorage.getItem("cbs_leads") || "[]");
    local = local.filter(l => !(l.phone === phone && l.date === date));
    localStorage.setItem("cbs_leads", JSON.stringify(local));
  } catch (e) { }
  renderLeadsTable();
}
window.deleteLead = deleteLead;

function exportLeadsToCSV() {
  if (!currentLeadsList || currentLeadsList.length === 0) {
    alert("No enquiries available to export.");
    return;
  }
  let csv = "Date,Student Name,Mobile Number,Course,City,Source\n";
  currentLeadsList.forEach(l => {
    const row = [
      `"${l.date || ''}"`,
      `"${(l.name || '').replace(/"/g, '""')}"`,
      `"${l.phone || ''}"`,
      `"${(l.course || '').replace(/"/g, '""')}"`,
      `"${(l.city || '').replace(/"/g, '""')}"`,
      `"${l.source || ''}"`
    ];
    csv += row.join(",") + "\n";
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `CBS_Admission_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
window.exportLeadsToCSV = exportLeadsToCSV;

/* ==========================================================================
   Leadership Messages Slider (Chairman, Principal)
   ========================================================================== */

let currentLeadershipIndex = 0;
let leadershipAutoplayTimer = null;
let isLeadershipAutoplayActive = true;

function renderLeadershipMessages() {
  const track = document.getElementById("leadership-slides-track");
  const dotsContainer = document.getElementById("leadership-slider-dots");
  const currNum = document.getElementById("leadership-curr-num");
  const totalNum = document.getElementById("leadership-total-num");

  if (!track || !window.CBS_DATA || !window.CBS_DATA.leadershipMessages) return;

  const messages = window.CBS_DATA.leadershipMessages;

  track.innerHTML = messages.map((m, idx) => `
    <div class="leadership-slide-item" data-index="${idx}" data-id="${m.id}">
      <div class="leadership-card-inner">
        <div class="leadership-media-col">
          <div class="leadership-photo-frame">
            <img src="${m.image}" alt="${m.name}" class="leadership-photo-img" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='./assets/images/logo.webp';" />
            <div class="leadership-role-badge" style="background:${m.tagColor || '#f59e0b'};">
              <i data-lucide="award" style="width:13px;height:13px;"></i>
              <span>${m.tag}</span>
            </div>
          </div>
          <div class="leadership-name-block">
            <h3 class="leader-name">${m.name}</h3>
            <p class="leader-designation">${m.designation}</p>
            ${m.qualification ? `
              <div class="leader-cred-stack">
                <span class="leader-cred-badge qual"><i data-lucide="graduation-cap" style="width:13px;height:13px;"></i> ${m.qualification}</span>
                ${m.specialization ? `<span class="leader-cred-badge spec"><i data-lucide="flask-conical" style="width:13px;height:13px;"></i> ${m.specialization}</span>` : ""}
                ${m.experience ? `<span class="leader-cred-badge exp"><i data-lucide="award" style="width:13px;height:13px;"></i> ${m.experience}</span>` : ""}
              </div>
            ` : ""}
            ${m.id === "chairman" ? `
              <div style="margin-top:0.75rem;width:100%;max-width:280px;">
                <button type="button" class="leader-about-quick-pill" onclick="openChairmanAboutModal()" title="View full profile and vision of Chairman Mr. Amit Bainsla">
                  <i data-lucide="user-check" style="width:14px;height:14px;color:var(--cbs-gold-400);"></i>
                  <span>About Chairman Profile</span>
                  <i data-lucide="arrow-right" style="width:13px;height:13px;color:var(--cbs-gold-400);"></i>
                </button>
              </div>
            ` : ""}
            ${m.scientistRank ? `
              <div class="leader-scientist-badge" title="Stanford University & Elsevier Top 2% Scientists Global Recognition 2026">
                <div class="scientist-badge-pill">
                  <div class="scientist-badge-title">${m.scientistRank.title}</div>
                  <div class="scientist-badge-sub">
                    <span class="scientist-gold-line"></span>
                    <span class="scientist-sub-text">${m.scientistRank.subTitle}</span>
                    <span class="scientist-gold-line"></span>
                  </div>
                </div>

                <div class="scientist-rank-grid">
                  <div class="scientist-rank-card">
                    <div class="scientist-rank-header">GLOBAL RANK</div>
                    <div class="scientist-rank-num">${m.scientistRank.globalRank}</div>
                  </div>
                  <div class="scientist-rank-card">
                    <div class="scientist-rank-header">SUB-FIELD GLOBAL RANK</div>
                    <div class="scientist-rank-num">${m.scientistRank.subFieldRank}</div>
                  </div>
                </div>
              </div>
            ` : ""}
            ${m.researchProfiles ? `
              <div class="leader-research-links-box">
                <div class="research-links-box-head">
                  <i data-lucide="scroll-text" style="width:13px;height:13px;color:var(--cbs-gold-400);"></i>
                  <span>Official Research Profiles</span>
                </div>
                <div class="research-links-pills">
                  ${m.researchProfiles.map(rp => `
                    <a href="${rp.url}" target="_blank" rel="noopener noreferrer" class="research-link-pill ${rp.id}" title="Open ${rp.title} (${rp.badge}) in new tab">
                      <div class="rlp-icon">
                        <i data-lucide="${rp.icon}" style="width:15px;height:15px;"></i>
                      </div>
                      <div class="rlp-info">
                        <span class="rlp-name">${rp.title}</span>
                        <span class="rlp-tag">${rp.badge}</span>
                      </div>
                      <i data-lucide="external-link" class="rlp-arrow" style="width:13px;height:13px;"></i>
                    </a>
                  `).join("")}
                </div>
              </div>
            ` : ""}
          </div>
        </div>

        <div class="leadership-content-col">
          <div class="quote-watermark-icon">
            <i data-lucide="quote"></i>
          </div>
          <span class="leadership-eyebrow">${m.role}</span>
          <h2 class="leadership-heading">${m.heading}</h2>
          <blockquote class="leadership-quote-text">
            "${m.quote}"
          </blockquote>

          <div class="leadership-highlights-grid">
            ${(m.highlights || []).map(h => `
              <div class="leader-highlight-chip">
                <i data-lucide="check-circle-2"></i>
                <span>${h}</span>
              </div>
            `).join("")}
          </div>

          ${m.researchProfiles ? `
            <div class="leadership-research-showcase">
              <div class="research-showcase-bar">
                <div class="rsb-left">
                  <div class="rsb-icon-badge">
                    <i data-lucide="award" style="width:17px;height:17px;color:#f59e0b;"></i>
                  </div>
                  <div>
                    <h4 class="rsb-title">Verified Academic & Research Profiles</h4>
                    <p class="rsb-sub">Explore Dr. Tarun Virmani's indexed research, citations & international publications</p>
                  </div>
                </div>
                <span class="rsb-chip"><i data-lucide="badge-check" style="width:13px;height:13px;color:#10b981;"></i> Peer-Reviewed</span>
              </div>
              <div class="research-showcase-grid">
                ${m.researchProfiles.map(rp => `
                  <a href="${rp.url}" target="_blank" rel="noopener noreferrer" class="research-showcase-card ${rp.id}" title="Open ${rp.title} in new tab">
                    <div class="rsc-left">
                      <div class="rsc-icon-wrap">
                        <i data-lucide="${rp.icon}" style="width:18px;height:18px;"></i>
                      </div>
                      <div class="rsc-text">
                        <span class="rsc-title">${rp.title}</span>
                        <span class="rsc-desc">${rp.desc}</span>
                      </div>
                    </div>
                    <div class="rsc-btn">
                      <span>View Profile</span>
                      <i data-lucide="external-link" style="width:13px;height:13px;"></i>
                    </div>
                  </a>
                `).join("")}
              </div>
            </div>
          ` : ""}

          <div class="leadership-card-actions">
            <button type="button" class="btn-primary-hero" onclick="openAdmissionModal('${m.name}')" style="padding:0.65rem 1.35rem;font-size:0.875rem;">
              <i data-lucide="send" style="width:16px;height:16px;"></i>
              <span>Enquire For 2027 Admissions</span>
            </button>
            ${m.id === "chairman" ? `
              <button type="button" class="btn-secondary-hero btn-about-chairman" onclick="openChairmanAboutModal()" style="padding:0.65rem 1.15rem;font-size:0.875rem;cursor:pointer;">
                <i data-lucide="user-check" style="width:16px;height:16px;color:var(--cbs-gold-400);"></i>
                <span>About Chairman & Leadership Vision</span>
              </button>
            ` : `
              <a href="#about" class="btn-secondary-hero" style="padding:0.65rem 1.15rem;font-size:0.875rem;text-decoration:none;">
                <i data-lucide="landmark" style="width:16px;height:16px;color:var(--cbs-gold-400);"></i>
                <span>Our Vision & Heritage</span>
              </a>
            `}
          </div>
        </div>
      </div>
    </div>
  `).join("");

  // Render Dots
  if (dotsContainer) {
    dotsContainer.innerHTML = messages.map((_, i) => `
      <div class="leadership-dot ${i === 0 ? 'active' : ''}" onclick="goToLeadershipSlide(${i})" title="Go to slide ${i + 1}"></div>
    `).join("");
  }

  if (totalNum) {
    totalNum.textContent = String(messages.length).padStart(2, "0");
  }
  if (currNum) {
    currNum.textContent = "01";
  }

  currentLeadershipIndex = 0;
  updateLeadershipCarouselUI();

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}
window.renderLeadershipMessages = renderLeadershipMessages;

function updateLeadershipCarouselUI() {
  const track = document.getElementById("leadership-slides-track");
  const dots = document.querySelectorAll(".leadership-dot");
  const currNum = document.getElementById("leadership-curr-num");
  const messages = window.CBS_DATA?.leadershipMessages || [];

  if (!track || messages.length === 0) return;

  if (currentLeadershipIndex >= messages.length) {
    currentLeadershipIndex = 0;
  } else if (currentLeadershipIndex < 0) {
    currentLeadershipIndex = messages.length - 1;
  }

  track.style.transform = `translateX(-${currentLeadershipIndex * 100}%)`;

  dots.forEach((d, i) => {
    if (i === currentLeadershipIndex) {
      d.classList.add("active");
    } else {
      d.classList.remove("active");
    }
  });

  if (currNum) {
    currNum.textContent = String(currentLeadershipIndex + 1).padStart(2, "0");
  }
}

function nextLeadershipSlide() {
  currentLeadershipIndex++;
  updateLeadershipCarouselUI();
}
window.nextLeadershipSlide = nextLeadershipSlide;

function prevLeadershipSlide() {
  currentLeadershipIndex--;
  updateLeadershipCarouselUI();
}
window.prevLeadershipSlide = prevLeadershipSlide;

function goToLeadershipSlide(index) {
  currentLeadershipIndex = index;
  updateLeadershipCarouselUI();
}
window.goToLeadershipSlide = goToLeadershipSlide;

function startLeadershipAutoplay() {
  stopLeadershipAutoplay();
  if (isLeadershipAutoplayActive) {
    leadershipAutoplayTimer = setInterval(() => {
      nextLeadershipSlide();
    }, 6000);
  }
}

function stopLeadershipAutoplay() {
  if (leadershipAutoplayTimer) {
    clearInterval(leadershipAutoplayTimer);
    leadershipAutoplayTimer = null;
  }
}

function pauseLeadershipAutoplay() {
  stopLeadershipAutoplay();
}
window.pauseLeadershipAutoplay = pauseLeadershipAutoplay;

function resumeLeadershipAutoplay() {
  if (isLeadershipAutoplayActive) {
    startLeadershipAutoplay();
  }
}
window.resumeLeadershipAutoplay = resumeLeadershipAutoplay;

function toggleLeadershipAutoplay() {
  const btn = document.getElementById("leadership-autoplay-btn");
  isLeadershipAutoplayActive = !isLeadershipAutoplayActive;

  if (isLeadershipAutoplayActive) {
    startLeadershipAutoplay();
    if (btn) btn.innerHTML = `<i data-lucide="pause"></i>`;
  } else {
    stopLeadershipAutoplay();
    if (btn) btn.innerHTML = `<i data-lucide="play"></i>`;
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}
window.toggleLeadershipAutoplay = toggleLeadershipAutoplay;

function setupLeadershipCarousel() {
  startLeadershipAutoplay();

  const carousel = document.getElementById("leadership-carousel");
  if (carousel) {
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchEndX < touchStartX - 40) {
        nextLeadershipSlide();
      } else if (touchEndX > touchStartX + 40) {
        prevLeadershipSlide();
      }
    }, { passive: true });
  }
}
window.setupLeadershipCarousel = setupLeadershipCarousel;


/* ==========================================================================
   Latest Banners & Official Highlights Component
   ========================================================================== */

let currentBannerIndex = 0;
let bannerAutoplayTimer = null;
let isBannerAutoplayActive = true;
let currentBannerList = [];

function renderLatestBanners(filterCat = "all") {
  const track = document.getElementById("banner-slides-track");
  const grid = document.getElementById("banner-quick-grid");
  const dotsContainer = document.getElementById("banner-slider-dots");
  const currNum = document.getElementById("banner-curr-num");
  const totalNum = document.getElementById("banner-total-num");

  if (!track || !window.CBS_DATA || !window.CBS_DATA.banners) return;

  const allBanners = window.CBS_DATA.banners;
  currentBannerList = filterCat === "all" ? allBanners : allBanners.filter(b => b.category === filterCat);

  if (currentBannerList.length === 0) {
    currentBannerList = allBanners; // fallback if empty
  }

  // 1. Render Carousel Slides (Pure Banners, no text content)
  track.innerHTML = currentBannerList.map((b, idx) => `
    <div class="banner-slide-item pure-banner-slide" data-index="${idx}" data-id="${b.id}">
      <div class="pure-banner-img-wrap" onclick="openBannerLightbox('${b.id}')" title="Click to view full photo">
        <div class="lightbox-shield-overlay" title="Image Protected © CBS College"></div>
        <img src="${b.image}" alt="${b.title || 'CBS College Official Banner'}" class="pure-banner-img" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="${idx === 0 ? 'sync' : 'async'}" />
      </div>
    </div>
  `).join("");

  // 2. Render Slider Dots
  if (dotsContainer) {
    dotsContainer.innerHTML = currentBannerList.map((_, i) => `
      <div class="banner-dot ${i === 0 ? 'active' : ''}" onclick="goToBannerSlide(${i})" title="Go to slide ${i + 1}"></div>
    `).join("");
  }

  // 3. Update counter numbers
  if (totalNum) {
    totalNum.textContent = String(currentBannerList.length).padStart(2, "0");
  }
  if (currNum) {
    currNum.textContent = "01";
  }

  currentBannerIndex = 0;
  updateBannerCarouselUI();

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function updateBannerCarouselUI() {
  const track = document.getElementById("banner-slides-track");
  const dots = document.querySelectorAll(".banner-dot");
  const currNum = document.getElementById("banner-curr-num");

  if (!track || currentBannerList.length === 0) return;

  if (currentBannerIndex >= currentBannerList.length) {
    currentBannerIndex = 0;
  } else if (currentBannerIndex < 0) {
    currentBannerIndex = currentBannerList.length - 1;
  }

  track.style.transform = `translateX(-${currentBannerIndex * 100}%)`;

  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentBannerIndex);
  });

  if (currNum) {
    currNum.textContent = String(currentBannerIndex + 1).padStart(2, "0");
  }
}

function nextBannerSlide() {
  if (currentBannerList.length <= 1) return;
  currentBannerIndex = (currentBannerIndex + 1) % currentBannerList.length;
  updateBannerCarouselUI();
}
window.nextBannerSlide = nextBannerSlide;

function prevBannerSlide() {
  if (currentBannerList.length <= 1) return;
  currentBannerIndex = (currentBannerIndex - 1 + currentBannerList.length) % currentBannerList.length;
  updateBannerCarouselUI();
}
window.prevBannerSlide = prevBannerSlide;

function goToBannerSlide(idx) {
  currentBannerIndex = idx;
  updateBannerCarouselUI();
}
window.goToBannerSlide = goToBannerSlide;

function setupLatestBannersCarousel() {
  startBannerAutoplay();

  // Touch Swipe Support
  const carousel = document.getElementById("featured-banner-carousel");
  if (carousel) {
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    function handleSwipe() {
      if (touchEndX < touchStartX - 50) {
        nextBannerSlide(); // swipe left
      }
      if (touchEndX > touchStartX + 50) {
        prevBannerSlide(); // swipe right
      }
    }
  }
}

function startBannerAutoplay() {
  stopBannerAutoplay();
  if (isBannerAutoplayActive) {
    bannerAutoplayTimer = setInterval(() => {
      nextBannerSlide();
    }, 5500);
  }
}

function stopBannerAutoplay() {
  if (bannerAutoplayTimer) {
    clearInterval(bannerAutoplayTimer);
    bannerAutoplayTimer = null;
  }
}

function pauseBannerAutoplay() {
  stopBannerAutoplay();
}
window.pauseBannerAutoplay = pauseBannerAutoplay;

function resumeBannerAutoplay() {
  if (isBannerAutoplayActive) {
    startBannerAutoplay();
  }
}
window.resumeBannerAutoplay = resumeBannerAutoplay;

function toggleBannerAutoplay() {
  const btn = document.getElementById("banner-autoplay-btn");
  isBannerAutoplayActive = !isBannerAutoplayActive;

  if (isBannerAutoplayActive) {
    startBannerAutoplay();
    if (btn) btn.innerHTML = `<i data-lucide="pause"></i>`;
  } else {
    stopBannerAutoplay();
    if (btn) btn.innerHTML = `<i data-lucide="play"></i>`;
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}
window.toggleBannerAutoplay = toggleBannerAutoplay;

function filterBanners(category, pillBtn) {
  document.querySelectorAll(".banner-pill").forEach(p => p.classList.remove("active"));
  if (pillBtn) {
    pillBtn.classList.add("active");
  }

  renderLatestBanners(category);
}
window.filterBanners = filterBanners;

/* Lightbox Modal */
function openBannerLightbox(bannerId) {
  const modal = document.getElementById("banner-lightbox-modal");
  const content = document.getElementById("banner-lightbox-content");
  if (!modal || !content || !window.CBS_DATA || !window.CBS_DATA.banners) return;

  const banner = window.CBS_DATA.banners.find(b => b.id === bannerId);
  if (!banner) return;

  content.innerHTML = `
    <div class="banner-modal-preview-wrap" style="position:relative;text-align:center;">
      <div class="lightbox-shield-overlay" title="Image Protected © CBS College"></div>
      <img src="${banner.image}" alt="${banner.title || 'CBS Official Banner'}" class="banner-modal-preview-img" style="max-height:85vh;width:auto;max-width:100%;object-fit:contain;border-radius:var(--radius-lg);margin:0 auto;display:block;" />
    </div>
  `;

  modal.classList.add("active");

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}
window.openBannerLightbox = openBannerLightbox;

function closeBannerLightbox() {
  const modal = document.getElementById("banner-lightbox-modal");
  if (modal) {
    modal.classList.remove("active");
  }
}
window.closeBannerLightbox = closeBannerLightbox;


/* ==========================================================================
   Comprehensive Scroll Reveal & Animation Controller
   ========================================================================== */

function setupScrollReveal() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".cbs-reveal").forEach(el => el.classList.add("is-revealed"));
    return;
  }

  // Auto-apply reveal classes to key sections and cards across the website
  const targetSelectors = [
    ".section-header",
    ".hero-admission-card",
    ".cbs-gate-banner-card",
    ".featured-banner-carousel",
    ".banner-quick-card",
    ".about-visual-stack",
    ".about-content-stack",
    ".showcase-player-card",
    ".showcase-info-column",
    ".program-card",
    ".dept-card",
    ".faculty-card",
    ".circular-row-card",
    ".stat-item",
    ".testimonial-card",
    ".faq-item",
    ".contact-grid > div",
    ".approvals-grid > div"
  ];

  targetSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      if (!el.classList.contains("cbs-reveal")) {
        el.classList.add("cbs-reveal");
        // Apply subtle staggered delay based on index in parent
        const delayClass = `cbs-delay-${(idx % 4) + 1}`;
        el.classList.add(delayClass);
      }
    });
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -40px 0px"
  });

  document.querySelectorAll(".cbs-reveal").forEach(el => observer.observe(el));
}

function setupAnimatedCounters() {
  const statsContainer = document.getElementById("stats-ribbon-container");
  if (!statsContainer || !("IntersectionObserver" in window)) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasAnimated) {
      hasAnimated = true;
      animateAllStatsCounters();
    }
  }, { threshold: 0.2 });

  observer.observe(statsContainer);
}

function animateAllStatsCounters() {
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach(el => {
    const rawText = el.textContent.trim();
    // Parse numeric parts vs prefix/suffix
    const match = rawText.match(/([^\d.]*)([\d.]+)([^\d.]*)/);
    if (!match) return;

    const prefix = match[1] || "";
    const targetVal = parseFloat(match[2]);
    const suffix = match[3] || "";
    const isDecimal = match[2].includes(".");

    const duration = 1600; // 1.6s
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = targetVal * easeProgress;

      if (isDecimal) {
        el.textContent = `${prefix}${currentVal.toFixed(1)}${suffix}`;
      } else {
        el.textContent = `${prefix}${Math.floor(currentVal)}${suffix}`;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = rawText; // set exact original text at end
      }
    }

    requestAnimationFrame(step);
  });
}

function setupBackToTopAndProgress() {
  const btn = document.getElementById("cbs-back-to-top");
  const circle = document.querySelector(".progress-ring-circle");
  if (!btn) return;

  const circumference = 2 * Math.PI * 19; // r=19 -> ~119.38
  if (circle) {
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;
  }

  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollY > 280) {
      btn.classList.add("is-visible");
    } else {
      btn.classList.remove("is-visible");
    }

    if (circle && maxScroll > 0) {
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      const offset = circumference - (progress * circumference);
      circle.style.strokeDashoffset = offset;
    }
  }, { passive: true });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
window.scrollToTop = scrollToTop;

function setupFloatingHub() {
  const hub = document.getElementById("cbs-floating-hub");
  if (!hub) return;

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!hub.contains(e.target)) {
      hub.classList.remove("active");
    }
  });
}

function toggleFloatingHub() {
  const hub = document.getElementById("cbs-floating-hub");
  if (hub) {
    hub.classList.toggle("active");
  }
}
window.toggleFloatingHub = toggleFloatingHub;

function closeFloatingHub() {
  const hub = document.getElementById("cbs-floating-hub");
  if (hub) {
    hub.classList.remove("active");
  }
}
window.closeFloatingHub = closeFloatingHub;

/* ==========================================================================
   Smart Social Media Redirect & Mobile App Deep-Linking
   (Opens Native Instagram / Facebook App if installed on iOS/Android,
    or falls back to official web profile)
   ========================================================================== */
function openSocialMedia(event, platform) {
  if (event && event.preventDefault) {
    event.preventDefault();
  }

  const isAndroid = /Android/i.test(navigator.userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isMobile = isAndroid || isIOS;

  if (platform === "instagram") {
    const webUrl = "https://www.instagram.com/cbscollegefaridabad/";
    if (!isMobile) {
      window.open(webUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const appUrl = "instagram://user?username=cbscollegefaridabad";
    const startTime = Date.now();
    let appOpened = false;

    const onVisibilityChange = () => {
      if (document.hidden) {
        appOpened = true;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange, { once: true });

    window.location.href = appUrl;

    setTimeout(() => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (!appOpened && (Date.now() - startTime < 2000)) {
        window.location.href = webUrl;
      }
    }, 1000);

  } else if (platform === "facebook") {
    const webUrl = "https://www.facebook.com/cbscollegefaridabad";
    if (!isMobile) {
      window.open(webUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const appUrl = isAndroid
      ? "fb://page/cbscollegefaridabad"
      : "fb://facewebmodal/f?href=https://www.facebook.com/cbscollegefaridabad";
    const startTime = Date.now();
    let appOpened = false;

    const onVisibilityChange = () => {
      if (document.hidden) {
        appOpened = true;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange, { once: true });

    window.location.href = appUrl;

    setTimeout(() => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (!appOpened && (Date.now() - startTime < 2000)) {
        window.location.href = webUrl;
      }
    }, 1000);
  }
}
window.openSocialMedia = openSocialMedia;

/* ==========================================================================
   Career Gmail Launcher (Opens Gmail with College Email Auto-Filled)
   ========================================================================== */
function openCareerGmail(e) {
  const collegeEmail = "cbscollege2014@gmail.com";
  const subject = encodeURIComponent("Career Application / Faculty Recruitment - CBS College of Pharmacy & Technology");
  const body = encodeURIComponent("Respected Hiring Team / Principal Sir,\n\nI am writing to express my interest in career and faculty/administrative positions at CBS College of Pharmacy & Technology, Faridabad.\n\nPlease find my resume and details attached for your review.\n\nFull Name:\nContact Number:\nQualification:\nSpecialization / Post Applied For:\n\nThank you,\n");

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {
    // Mobile: launch Gmail or default mail app with prefilled address
    window.location.href = `mailto:${collegeEmail}?subject=${subject}&body=${body}`;
  } else {
    // Desktop: direct Gmail Web Compose URL
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${collegeEmail}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  }
  if (e && e.preventDefault) e.preventDefault();
}
window.openCareerGmail = openCareerGmail;

/* ==========================================================================
   ERP Portal Modal Handlers (Coming Soon Showcase)
   ========================================================================== */
function openErpModal(e) {
  if (e && e.preventDefault) e.preventDefault();
  const modal = document.getElementById("erp-portal-modal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }
}
window.openErpModal = openErpModal;

function closeErpModal() {
  const modal = document.getElementById("erp-portal-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}
window.closeErpModal = closeErpModal;

// Close ERP modal on Escape key press
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeErpModal();
  }
});

