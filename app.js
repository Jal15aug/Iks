/* ==========================================================================
   IKS Study Hub — Interactive Router, Search, Progress & Quiz Logic
   100% Offline-Ready (Works directly from file:// in any browser)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    REVISED: "iks_study_revised_v1",
    THEME: "iks_study_theme_v1",
    QUIZ: "iks_study_quiz_v1"
  };

  const state = {
    route: "home",
    rgTab: "rg-all",
    bankTab: "unit1",
    bankSubFilter: "all", // for RG bank unit filter
    revised: loadJSON(STORAGE_KEYS.REVISED, {}),
    quizAnswers: loadJSON(STORAGE_KEYS.QUIZ, { unit1: {}, unit2: {} }),
    showAllMcqAnswers: { unit1: false, unit2: false }
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripTags(html) {
    return String(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  /* ------------------------------------------------------------------------
     Theme (Light Warm Paper vs Night Study Mode)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === "dark") {
      document.body.classList.add("dark-mode");
    }
    updateThemeIcon();
    document.getElementById("theme-toggle").addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, isDark ? "dark" : "light");
      } catch (_) {}
      updateThemeIcon();
    });
  }

  function updateThemeIcon() {
    const icon = document.getElementById("theme-icon");
    if (!icon) return;
    icon.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  }

  /* ------------------------------------------------------------------------
     Routing
     ------------------------------------------------------------------------ */
  function navigate(route, opts = {}) {
    state.route = route;
    if (opts.rgTab) state.rgTab = opts.rgTab;
    if (opts.bankTab) state.bankTab = opts.bankTab;
    if (opts.bankSubFilter) state.bankSubFilter = opts.bankSubFilter;

    // Update URL hash cleanly without jumping
    let hash = "#" + route;
    if (route === "revision-guide") hash += "/" + state.rgTab;
    if (route === "question-banks") hash += "/" + state.bankTab;
    if (window.location.hash !== hash) {
      history.replaceState(null, "", hash);
    }

    updateNavPills();
    renderCurrentRoute();

    if (opts.scrollToId) {
      setTimeout(() => {
        const el = document.getElementById(opts.scrollToId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    } else {
      window.scrollTo(0, 0);
    }
  }

  function parseHashOnLoad() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw) return;
    const [base, sub] = raw.split("/");
    if (["home", "unit-1", "unit-2", "unit-3", "unit-4", "revision-guide", "question-banks"].includes(base)) {
      state.route = base;
      if (base === "revision-guide" && sub) state.rgTab = sub;
      if (base === "question-banks" && sub) state.bankTab = sub;
    }
  }

  function updateNavPills() {
    document.querySelectorAll(".main-nav .nav-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.route === state.route);
    });
  }

  function getOverallProgress() {
    const unitIds = ["unit-1", "unit-2", "unit-3", "unit-4"];
    let total = 0;
    let done = 0;
    unitIds.forEach((uid) => {
      const unit = window.IKS_UNITS[uid];
      if (!unit) return;
      unit.topics.forEach((t) => {
        total += 1;
        if (state.revised[t.id]) done += 1;
      });
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function getUnitProgress(uid) {
    const unit = window.IKS_UNITS[uid];
    if (!unit) return { done: 0, total: 0 };
    const total = unit.topics.length;
    const done = unit.topics.filter((t) => state.revised[t.id]).length;
    return { done, total };
  }

  /* ------------------------------------------------------------------------
     Render Helpers
     ------------------------------------------------------------------------ */
  function renderTableHTML(table) {
    if (!table) return "";
    const ths = table.headers.map((h) => `<th>${h}</th>`).join("");
    const trs = table.rows
      .map(
        (row) =>
          `<tr>${row
            .map((cell, idx) =>
              idx === 0
                ? `<td><strong>${String(cell).replace(/\n/g, "<br>")}</strong></td>`
                : `<td>${String(cell).replace(/\n/g, "<br>")}</td>`
            )
            .join("")}</tr>`
      )
      .join("");
    return `
      <div class="table-wrap">
        <table class="study-table">
          <thead><tr>${ths}</tr></thead>
          <tbody>${trs}</tbody>
        </table>
      </div>`;
  }

  function renderBulletsHTML(items) {
    if (!items || !items.length) return "";
    return `<ul class="note-list">${items.map((b) => `<li>${b}</li>`).join("")}</ul>`;
  }

  function renderGroupsHTML(groups) {
    if (!groups || !groups.length) return "";
    return groups
      .map(
        (g) => `
      <div class="note-group">
        ${g.heading ? `<h3 class="note-group-title">${g.heading}</h3>` : ""}
        ${renderBulletsHTML(g.pts)}
      </div>`
      )
      .join("");
  }

  function renderFlowchartHTML(flow) {
    if (!flow) return "";
    const stepsHTML =
      flow.steps && flow.steps.length
        ? `<div class="flow-row">
            ${flow.steps
              .map((st, idx) => {
                const arrow = idx > 0 ? `<div class="flow-arrow" aria-hidden="true">→</div>` : "";
                return `${arrow}
                  <div class="flow-node ${st.tone || "indigo"}">
                    <strong>${st.title}</strong>
                    ${st.sub ? `<span>${st.sub}</span>` : ""}
                  </div>`;
              })
              .join("")}
          </div>`
        : "";

    const branchesHTML =
      flow.branches && flow.branches.length
        ? `<div class="flow-split">
            ${flow.branches
              .map(
                (br) => `
              <div class="flow-branch ${br.tone || "indigo"}">
                <div class="flow-branch-title">${br.title}</div>
                <ul>${(br.pts || []).map((p) => `<li>${p}</li>`).join("")}</ul>
              </div>`
              )
              .join("")}
          </div>`
        : "";

    return `
      <div class="flow-box">
        ${flow.caption ? `<div class="flow-caption">⚡ ${flow.caption}</div>` : ""}
        ${stepsHTML}
        ${branchesHTML}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 1: Home Page (4 Units Only + Separate Revision Guide Whole Section)
     ------------------------------------------------------------------------ */
  function renderHome() {
    const prog = getOverallProgress();
    const unitIds = ["unit-1", "unit-2", "unit-3", "unit-4"];

    const unitCardsHTML = unitIds
      .map((uid) => {
        const u = window.IKS_UNITS[uid];
        const up = getUnitProgress(uid);
        return `
          <button class="unit-card" data-open-unit="${u.id}" type="button">
            <div>
              <div class="unit-card-top">
                <span class="unit-num-pill">${u.number}</span>
                <span class="unit-time-pill">${u.readTime}</span>
              </div>
              <h3>${u.shortTitle}</h3>
              <p>${u.subtitle}</p>
              <div class="unit-topic-chips">
                ${u.chips.map((c) => `<span class="topic-chip">${c}</span>`).join("")}
              </div>
            </div>
            <div class="unit-card-footer">
              <span class="unit-progress-mini">Revised: ${up.done} / ${up.total} topics</span>
              <span class="unit-card-cta">Open ${u.number} Notes →</span>
            </div>
          </button>
        `;
      })
      .join("");

    const rgCardsHTML = window.IKS_REVISION_GUIDE.units
      .map(
        (ru) => `
        <button class="rg-card" data-open-rg="${ru.id}" type="button">
          <div>
            <span class="rg-card-tag">${ru.unitLabel}</span>
            <h4>${ru.title.replace(/^Unit \d:\s*/, "")}</h4>
            <p>${ru.summary}</p>
          </div>
          <span class="rg-card-link">Open ${ru.unitLabel} →</span>
        </button>
      `
      )
      .join("");

    return `
      <section class="hero-banner">
        <div class="hero-top">
          <div>
            <span class="hero-kicker">Night-Before Exam Notes • Easy English</span>
            <h1>Indian Knowledge Systems (IKS)</h1>
            <p>
              Everything from your class notes and the Revision Guide (SHSBT26101) written in super simple words and short points so you can finish everything before tomorrow's exam. Pick any of the 4 units below—or open the Revision Guide section.
            </p>
          </div>
          <div class="hero-progress-box">
            <strong>Your Revision Checklist</strong>
            <div class="progress-bar-track">
              <div class="progress-bar-fill" style="width:${prog.pct}%"></div>
            </div>
            <div class="hero-progress-meta">
              <span>${prog.done} of ${prog.total} topics done</span>
              <span>${prog.pct}%</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="notes-heading">
        <div class="section-header">
          <div>
            <span class="section-badge">Section 1 • Unit Notes</span>
            <h2 id="notes-heading">Pick a Unit to Read (Units 1 – 4 Only)</h2>
            <p>Click any unit card below to open its short, easy-English notes, tables &amp; pictures.</p>
          </div>
        </div>
        <div class="units-grid">
          ${unitCardsHTML}
        </div>
      </section>

      <section class="rg-home-section" aria-labelledby="rg-heading">
        <div class="section-header">
          <div>
            <span class="section-badge rg">Section 2 • Complete Revision Guide (SHSBT26101)</span>
            <h2 id="rg-heading">All-in-One Revision Guide (Units 1 – 4)</h2>
            <p>Separate section just for the Revision Guide PDF—covering Units 1–4, 30 Model Answers, and a 60-Second Cheat Sheet.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn-secondary" data-open-rg="rg-all" type="button">📖 Read All 4 RG Units</button>
            <button class="btn-primary" data-open-rg="rg-cheat" type="button">⚡ 60-Second Cheat Sheet</button>
          </div>
        </div>
        <div class="rg-grid">
          ${rgCardsHTML}
          <button class="rg-card" data-open-rg="rg-bank" type="button">
            <div>
              <span class="rg-card-tag">Part II • Practice Q&amp;As</span>
              <h4>30 Model Questions (Q1 – Q30)</h4>
              <p>15 Short Questions + 15 Big 8-Mark Questions with easy-English answers.</p>
            </div>
            <span class="rg-card-link">Practice 30 Q&amp;As →</span>
          </button>
        </div>
      </section>

      <section aria-labelledby="banks-heading">
        <div class="section-header">
          <div>
            <span class="section-badge">Section 3 • Test Yourself Before the Exam</span>
            <h2 id="banks-heading">Interactive Quizzes &amp; Question Banks</h2>
            <p>Check your readiness with instant-feedback 1-mark MCQs and toggleable 4-mark &amp; 8-mark answers.</p>
          </div>
        </div>
        <div class="banks-grid">
          <button class="bank-card" data-open-bank="unit1" type="button">
            <span class="bank-card-badge">Unit 1 Bank</span>
            <h4>30 MCQs + 30 Long Questions</h4>
            <p>History, Harappan cities, geography &amp; science with instant quiz scoring + 4-mark answers.</p>
          </button>
          <button class="bank-card" data-open-bank="unit2" type="button">
            <span class="bank-card-badge">Unit 2 Bank</span>
            <h4>30 MCQs + 30 4-Mark Questions</h4>
            <p>Proofs (Pramanas), schools, 9 Dravyas &amp; step-by-step mark answers.</p>
          </button>
          <button class="bank-card" data-open-bank="rg" type="button">
            <span class="bank-card-badge">Units 1–4 Model Bank</span>
            <h4>Revision Guide 30 Questions</h4>
            <p>All 15 short + 15 big 8-mark answers sorted cleanly by unit.</p>
          </button>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 2: Unit Notes View (unit-1 .. unit-4)
     ------------------------------------------------------------------------ */
  function renderUnitView(unitId) {
    const unit = window.IKS_UNITS[unitId];
    if (!unit) return renderHome();
    const unitOrder = ["unit-1", "unit-2", "unit-3", "unit-4"];
    const idx = unitOrder.indexOf(unitId);
    const prevId = idx > 0 ? unitOrder[idx - 1] : null;
    const nextId = idx < unitOrder.length - 1 ? unitOrder[idx + 1] : null;
    const up = getUnitProgress(unitId);

    const tocHTML = unit.topics
      .map((t) => {
        const isDone = Boolean(state.revised[t.id]);
        return `
          <li>
            <button class="toc-link ${isDone ? "done" : ""}" data-jump-topic="${t.id}" type="button">
              <span class="toc-dot"></span>
              <span>${t.kicker}: ${t.title.split(":")[0]}</span>
            </button>
          </li>`;
      })
      .join("");

    const topicsHTML = unit.topics
      .map((t) => {
        const isDone = Boolean(state.revised[t.id]);
        return `
          <article class="topic-card ${isDone ? "revised" : ""}" id="${t.id}">
            <div class="topic-header">
              <div>
                <span class="topic-kicker">${t.kicker}</span>
                <h2>${t.title}</h2>
              </div>
              <button class="revise-check-btn ${isDone ? "checked" : ""}" data-toggle-revised="${t.id}" type="button">
                ${isDone ? "✓ Revised" : "Mark Revised"}
              </button>
            </div>

            <p class="topic-lead">${t.lead}</p>

            ${renderFlowchartHTML(t.flowchart)}
            ${t.diagram ? `<div class="diagram-box"><div class="diagram-caption">${t.diagram.caption}</div>${t.diagram.svg}</div>` : ""}
            ${t.bullets ? `<div class="note-block">${renderBulletsHTML(t.bullets)}</div>` : ""}
            ${renderGroupsHTML(t.groups)}
            ${t.table ? renderTableHTML(t.table) : ""}
            ${t.bullets2 ? `<div class="note-block">${renderBulletsHTML(t.bullets2)}</div>` : ""}
            ${renderGroupsHTML(t.groups2)}
            ${t.table2 ? renderTableHTML(t.table2) : ""}
            ${t.examTip ? `<div class="callout exam-tip"><span class="callout-title">Exam Tip</span>${t.examTip}</div>` : ""}
          </article>
        `;
      })
      .join("");

    const bankShortcut =
      unitId === "unit-1"
        ? { tab: "unit1", label: "Practice Unit 1 (30 MCQs + 30 Long Qs) →" }
        : unitId === "unit-2"
        ? { tab: "unit2", label: "Practice Unit 2 (30 MCQs + 30 Long Qs) →" }
        : { tab: "rg", filter: unit.number, label: `Practice ${unit.number} Model Questions →` };

    return `
      <div class="view-topbar">
        <button class="btn-back" data-route="home" type="button">← Back to Home (4 Units)</button>
        <div class="quick-unit-switcher">
          ${unitOrder
            .map(
              (id) =>
                `<button class="sub-tab ${id === unitId ? "active-sage" : ""}" data-route="${id}" type="button">${window.IKS_UNITS[id].number}</button>`
            )
            .join("")}
          <button class="sub-tab" data-open-rg="rg-u${idx + 1}" type="button">Open in Revision Guide</button>
        </div>
      </div>

      <section class="unit-hero">
        <div class="unit-hero-badges">
          <span class="source-pill accent">${unit.number}</span>
          <span class="source-pill sage">${up.done} / ${up.total} Revised</span>
          ${unit.sources.map((s) => `<span class="source-pill">${s}</span>`).join("")}
        </div>
        <h1>${unit.title}</h1>
        <p>${unit.subtitle}</p>
        <div class="recap-strip">
          <strong>1-Minute Unit Summary (Must-Know Before Exam)</strong>
          <ul>${unit.recap.map((r) => `<li>${r}</li>`).join("")}</ul>
        </div>
      </section>

      <div class="unit-layout">
        <aside class="unit-sidebar" aria-label="Unit sections">
          <p class="sidebar-title">${unit.number} Topics</p>
          <ul class="toc-list">${tocHTML}</ul>
        </aside>
        <div class="notes-column">
          ${topicsHTML}
          <div class="unit-bottom-nav">
            <div>
              ${prevId ? `<button class="btn-secondary" data-route="${prevId}" type="button">← Previous (${window.IKS_UNITS[prevId].number})</button>` : `<button class="btn-secondary" data-route="home" type="button">← Back to Home</button>`}
            </div>
            <button class="btn-secondary" data-open-bank="${bankShortcut.tab}" ${bankShortcut.filter ? `data-bank-filter="${bankShortcut.filter}"` : ""} type="button">${bankShortcut.label}</button>
            <div>
              ${nextId ? `<button class="btn-primary" data-route="${nextId}" type="button">Next: ${window.IKS_UNITS[nextId].number} →</button>` : `<button class="btn-primary" data-route="revision-guide" type="button">Open Revision Guide Hub →</button>`}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 3: Dedicated Whole Revision Guide Hub (SHSBT26101)
     ------------------------------------------------------------------------ */
  function renderRevisionGuide() {
    const rg = window.IKS_REVISION_GUIDE;
    const tabs = [
      { id: "rg-all", label: "All 4 Units" },
      { id: "rg-u1", label: "Unit 1" },
      { id: "rg-u2", label: "Unit 2" },
      { id: "rg-u3", label: "Unit 3" },
      { id: "rg-u4", label: "Unit 4" },
      { id: "rg-bank", label: "Part II: 30-Q Bank" },
      { id: "rg-cheat", label: "⚡ 60-Sec Cheat Sheet" }
    ];

    function renderRgUnitCard(unitObj) {
      return `
        <div class="topic-card">
          <div class="topic-header">
            <div>
              <span class="topic-kicker">${rg.meta.code} • ${unitObj.unitLabel}</span>
              <h2>${unitObj.title}</h2>
            </div>
          </div>
          <p class="topic-lead">${unitObj.summary}</p>
          ${unitObj.sections
            .map(
              (sec) => `
              <div class="note-block">
                <h3>${sec.heading}</h3>
                ${renderFlowchartHTML(sec.flowchart)}
                ${renderBulletsHTML(sec.bullets)}
                ${renderGroupsHTML(sec.groups)}
                ${renderTableHTML(sec.table)}
                ${renderBulletsHTML(sec.bullets2)}
                ${renderGroupsHTML(sec.groups2)}
                ${renderTableHTML(sec.table2)}
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }

    let bodyHTML = "";
    if (state.rgTab === "rg-bank") {
      bodyHTML = renderRevisionGuideBankInner();
    } else if (state.rgTab === "rg-cheat") {
      bodyHTML = renderCheatSheetInner();
    } else if (state.rgTab === "rg-all") {
      bodyHTML = `<div class="notes-column">${rg.units.map(renderRgUnitCard).join("")}</div>`;
    } else {
      const unitObj = rg.units.find((u) => u.id === state.rgTab) || rg.units[0];
      bodyHTML = `<div class="notes-column">${renderRgUnitCard(unitObj)}</div>`;
    }

    return `
      <div class="view-topbar">
        <button class="btn-back" data-route="home" type="button">← Back to Home</button>
        <div class="quick-unit-switcher">
          <button class="sub-tab" data-route="unit-1" type="button">Go to Full Class Notes</button>
        </div>
      </div>

      <section class="unit-hero rg-theme">
        <div class="unit-hero-badges">
          <span class="source-pill accent">${rg.meta.code} • ${rg.meta.semester}</span>
          <span class="source-pill">${rg.meta.programs}</span>
        </div>
        <h1>${rg.meta.title}</h1>
        <p>Complete Revision Guide PDF (Part I Units 1–4 + Part II 30 Model Questions) all in one place, explained in simple English.</p>
        <div class="recap-strip">
          <strong>Course Outcomes (CO1 – CO4)</strong>
          <ul>${rg.meta.outcomes.map((o) => `<li><strong>${o.id}:</strong> ${o.text}</li>`).join("")}</ul>
        </div>
      </section>

      <div class="tab-bar" role="tablist" aria-label="Revision Guide sections">
        ${tabs
          .map(
            (tb) =>
              `<button class="sub-tab ${state.rgTab === tb.id ? "active" : ""}" data-rg-tab="${tb.id}" type="button">${tb.label}</button>`
          )
          .join("")}
      </div>

      ${bodyHTML}
    `;
  }

  function renderCheatSheetInner() {
    const cs = window.IKS_REVISION_GUIDE.cheatSheet;
    return `
      <div class="notes-column">
        <div class="topic-card">
          <div class="topic-header">
            <div>
              <span class="topic-kicker">Last-Minute Exam Hall Scan</span>
              <h2>${cs.title}</h2>
            </div>
          </div>
          <p class="topic-lead">${cs.subtitle}</p>
          <div class="note-block">
            <h3>Must-Remember Numbers, Dates &amp; Formulas</h3>
            ${renderTableHTML({ headers: ["Topic", "Exact Fact to Remember"], rows: cs.numbers })}
          </div>
          <div class="note-block">
            <h3>High-Yield Sanskrit Words in Simple English</h3>
            ${renderTableHTML({ headers: ["Term", "Easy Meaning"], rows: cs.glossary })}
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 4: Question Banks (Unit 1, Unit 2, Revision Guide 30-Q)
     ------------------------------------------------------------------------ */
  function renderQuestionBanks() {
    const tabs = [
      { id: "unit1", label: "Unit 1 (30 MCQs + 30 Long)" },
      { id: "unit2", label: "Unit 2 (30 MCQs + 30 Long)" },
      { id: "rg", label: "Revision Guide (15 Short + 15 8-Mark)" }
    ];

    let content = "";
    if (state.bankTab === "unit1" || state.bankTab === "unit2") {
      content = renderMcqAndLongBank(state.bankTab);
    } else {
      content = renderRevisionGuideBankInner();
    }

    return `
      <div class="view-topbar">
        <button class="btn-back" data-route="home" type="button">← Back to Home</button>
      </div>

      <section class="unit-hero">
        <div class="unit-hero-badges">
          <span class="source-pill sage">Interactive Exam Practice</span>
          <span class="source-pill">90 Total Questions Covered</span>
        </div>
        <h1>IKS Question Banks &amp; Self-Test</h1>
        <p>Test yourself with instant-score 1-mark MCQs or expand concise 4-mark and 8-mark model answers.</p>
      </section>

      <div class="tab-bar">
        ${tabs
          .map(
            (tb) =>
              `<button class="sub-tab ${state.bankTab === tb.id ? "active-sage" : ""}" data-bank-tab="${tb.id}" type="button">${tb.label}</button>`
          )
          .join("")}
      </div>

      ${content}
    `;
  }

  function renderMcqAndLongBank(key) {
    const bank = window.IKS_BANKS[key];
    const savedAns = state.quizAnswers[key] || {};
    const revealAll = Boolean(state.showAllMcqAnswers[key]);
    let score = 0;
    let answeredCount = 0;
    bank.mcqs.forEach((m, idx) => {
      if (savedAns[idx] !== undefined) {
        answeredCount += 1;
        if (savedAns[idx] === m.ans) score += 1;
      }
    });

    const mcqsHTML = bank.mcqs
      .map((m, qIdx) => {
        const picked = savedAns[qIdx];
        const showExp = picked !== undefined || revealAll;
        return `
          <div class="mcq-card">
            <p class="mcq-q">Q${qIdx + 1}. ${m.q}</p>
            <div class="mcq-options">
              ${m.opts
                .map((opt, oIdx) => {
                  let cls = "mcq-opt";
                  if (picked !== undefined || revealAll) {
                    if (oIdx === m.ans) cls += " correct";
                    else if (picked === oIdx) cls += " wrong";
                  }
                  const letter = ["A", "B", "C", "D"][oIdx];
                  return `<button class="${cls}" data-mcq-bank="${key}" data-qidx="${qIdx}" data-oidx="${oIdx}" type="button">${letter}) ${opt}</button>`;
                })
                .join("")}
            </div>
            ${showExp ? `<div class="mcq-exp"><strong>Answer (${["A", "B", "C", "D"][m.ans]}):</strong> ${m.exp}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const longHTML = bank.longQuestions
      .map(
        (lq, idx) => `
        <div class="qa-card">
          <div class="qa-head">
            <div>
              <span class="qa-meta">4-Mark Question</span>
              <p class="qa-title">${lq.q}</p>
            </div>
            <button class="qa-toggle" data-toggle-qa="true" type="button">Show Answer</button>
          </div>
          <div class="qa-body" hidden>
            <ul>${lq.pts.map((p) => `<li>${p}</li>`).join("")}</ul>
          </div>
        </div>
      `
      )
      .join("");

    return `
      <div class="quiz-toolbar">
        <div>
          <strong>${bank.title}</strong>
          <div style="font-size:13px;color:var(--text-muted)">${bank.subtitle}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <span class="score-pill">Score: ${score} / ${bank.mcqs.length} (${answeredCount} answered)</span>
          <button class="btn-secondary" data-toggle-all-mcq="${key}" type="button">${revealAll ? "Hide Key" : "Reveal All MCQs"}</button>
          <button class="btn-secondary" data-reset-quiz="${key}" type="button">Reset Quiz</button>
        </div>
      </div>

      <h3 style="margin:0 0 12px;color:var(--indigo)">Part A: 30 Short Questions / MCQs (1 Mark Each)</h3>
      ${mcqsHTML}

      <div style="display:flex;justify-content:space-between;align-items:center;margin:26px 0 12px;flex-wrap:wrap;gap:10px">
        <h3 style="margin:0;color:var(--indigo)">Part B: 30 Written Questions (4 Marks Each)</h3>
        <button class="btn-secondary" data-expand-all-qa="true" type="button">Show / Hide All Written Answers</button>
      </div>
      ${longHTML}
    `;
  }

  function renderRevisionGuideBankInner() {
    const rgBank = window.IKS_BANKS.revisionGuide;
    const filter = state.bankSubFilter || "all";
    const filterTabs = ["all", "Unit 1", "Unit 2", "Unit 3", "Unit 4"];

    const shorts = rgBank.shortQuestions.filter((q) => filter === "all" || q.unit === filter);
    const longs = rgBank.longQuestions.filter((q) => filter === "all" || q.unit === filter);

    return `
      <div class="quiz-toolbar">
        <div>
          <strong>${rgBank.title}</strong>
          <div style="font-size:13px;color:var(--text-muted)">${rgBank.subtitle}</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${filterTabs
            .map(
              (f) =>
                `<button class="sub-tab ${filter === f ? "active" : ""}" data-rg-filter="${f}" type="button">${f === "all" ? "All Units (30)" : f}</button>`
            )
            .join("")}
          <button class="btn-secondary" data-expand-all-qa="true" type="button">Show / Hide All</button>
        </div>
      </div>

      <h3 style="margin:0 0 12px;color:var(--indigo)">Section A: Short Questions (${shorts.length})</h3>
      ${shorts
        .map(
          (sq) => `
          <div class="qa-card">
            <div class="qa-head">
              <div>
                <span class="qa-meta">${sq.unit} • Short Answer (40–80 words)</span>
                <p class="qa-title">${sq.q}</p>
              </div>
              <button class="qa-toggle" data-toggle-qa="true" type="button">Show Answer</button>
            </div>
            <div class="qa-body" hidden>${sq.ans}</div>
          </div>
        `
        )
        .join("")}

      <h3 style="margin:26px 0 12px;color:var(--indigo)">Section B: Big 8-Mark Questions (${longs.length})</h3>
      ${longs
        .map(
          (lq) => `
          <div class="qa-card">
            <div class="qa-head">
              <div>
                <span class="qa-meta">${lq.unit} • 8-Mark Model Answer</span>
                <p class="qa-title">${lq.q}</p>
              </div>
              <button class="qa-toggle" data-toggle-qa="true" type="button">Show Answer</button>
            </div>
            <div class="qa-body" hidden>
              <ul>${lq.pts.map((p) => `<li>${p}</li>`).join("")}</ul>
            </div>
          </div>
        `
        )
        .join("")}
    `;
  }

  /* ------------------------------------------------------------------------
     Main View Renderer & Event Delegation
     ------------------------------------------------------------------------ */
  function renderCurrentRoute() {
    const app = document.getElementById("app-shell");
    if (!app) return;

    if (state.route === "home") {
      app.innerHTML = renderHome();
    } else if (state.route.startsWith("unit-")) {
      app.innerHTML = renderUnitView(state.route);
    } else if (state.route === "revision-guide") {
      app.innerHTML = renderRevisionGuide();
    } else if (state.route === "question-banks") {
      app.innerHTML = renderQuestionBanks();
    } else {
      app.innerHTML = renderHome();
    }
  }

  function setupGlobalEvents() {
    document.addEventListener("click", (e) => {
      const target = e.target.closest("button");
      if (!target) return;

      // Top nav / route links
      if (target.dataset.route) {
        navigate(target.dataset.route);
        return;
      }

      // Open Unit from Home
      if (target.dataset.openUnit) {
        navigate(target.dataset.openUnit);
        return;
      }

      // Open Revision Guide Tab
      if (target.dataset.openRg) {
        navigate("revision-guide", { rgTab: target.dataset.openRg });
        return;
      }
      if (target.dataset.rgTab) {
        state.rgTab = target.dataset.rgTab;
        navigate("revision-guide", { rgTab: target.dataset.rgTab });
        return;
      }

      // Open Question Bank Tab
      if (target.dataset.openBank) {
        navigate("question-banks", {
          bankTab: target.dataset.openBank,
          bankSubFilter: target.dataset.bankFilter || "all"
        });
        return;
      }
      if (target.dataset.bankTab) {
        navigate("question-banks", { bankTab: target.dataset.bankTab });
        return;
      }

      // Filter RG bank by unit
      if (target.dataset.rgFilter) {
        state.bankSubFilter = target.dataset.rgFilter;
        renderCurrentRoute();
        return;
      }

      // Jump to topic inside Unit
      if (target.dataset.jumpTopic) {
        const el = document.getElementById(target.dataset.jumpTopic);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      // Toggle revised topic checkbox
      if (target.dataset.toggleRevised) {
        const tid = target.dataset.toggleRevised;
        state.revised[tid] = !state.revised[tid];
        saveJSON(STORAGE_KEYS.REVISED, state.revised);
        renderCurrentRoute();
        return;
      }

      // MCQ option selection
      if (target.dataset.mcqBank !== undefined) {
        const bKey = target.dataset.mcqBank;
        const qIdx = Number(target.dataset.qidx);
        const oIdx = Number(target.dataset.oidx);
        state.quizAnswers[bKey] = state.quizAnswers[bKey] || {};
        state.quizAnswers[bKey][qIdx] = oIdx;
        saveJSON(STORAGE_KEYS.QUIZ, state.quizAnswers);
        const scrollY = window.scrollY;
        renderCurrentRoute();
        window.scrollTo(0, scrollY);
        return;
      }

      if (target.dataset.toggleAllMcq) {
        const bKey = target.dataset.toggleAllMcq;
        state.showAllMcqAnswers[bKey] = !state.showAllMcqAnswers[bKey];
        const scrollY = window.scrollY;
        renderCurrentRoute();
        window.scrollTo(0, scrollY);
        return;
      }

      if (target.dataset.resetQuiz) {
        const bKey = target.dataset.resetQuiz;
        state.quizAnswers[bKey] = {};
        state.showAllMcqAnswers[bKey] = false;
        saveJSON(STORAGE_KEYS.QUIZ, state.quizAnswers);
        renderCurrentRoute();
        return;
      }

      // QA Toggle single
      if (target.dataset.toggleQa) {
        const card = target.closest(".qa-card");
        const body = card && card.querySelector(".qa-body");
        if (body) {
          body.hidden = !body.hidden;
          target.textContent = body.hidden ? "Show Answer" : "Hide Answer";
        }
        return;
      }

      // QA Expand / Collapse all visible
      if (target.dataset.expandAllQa) {
        const bodies = Array.from(document.querySelectorAll(".qa-card .qa-body"));
        const anyHidden = bodies.some((b) => b.hidden);
        bodies.forEach((b) => {
          b.hidden = !anyHidden;
          const btn = b.closest(".qa-card").querySelector(".qa-toggle");
          if (btn) btn.textContent = b.hidden ? "Show Answer" : "Hide Answer";
        });
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Global Instant Search
     ------------------------------------------------------------------------ */
  function buildSearchIndex() {
    const items = [];
    ["unit-1", "unit-2", "unit-3", "unit-4"].forEach((uid) => {
      const u = window.IKS_UNITS[uid];
      u.topics.forEach((t) => {
        const flowText = t.flowchart
          ? [
              t.flowchart.caption || "",
              ...(t.flowchart.steps || []).map((s) => `${s.title} ${s.sub || ""}`),
              ...(t.flowchart.branches || []).map((b) => `${b.title} ${(b.pts || []).join(" ")}`)
            ].join(" ")
          : "";
        const groupText = [
          ...(t.groups || []),
          ...(t.groups2 || [])
        ]
          .map((g) => `${g.heading || ""} ${(g.pts || []).join(" ")}`)
          .join(" ");
        const text = [
          t.title,
          t.lead,
          flowText,
          groupText,
          ...(t.bullets || []),
          ...(t.bullets2 || []),
          t.table ? t.table.rows.flat().join(" ") : "",
          t.table2 ? t.table2.rows.flat().join(" ") : "",
          t.examTip || ""
        ]
          .map(stripTags)
          .join(" ");
        items.push({
          meta: `${u.number} Notes`,
          title: t.title,
          text,
          action: () => navigate(uid, { scrollToId: t.id })
        });
      });
    });

    window.IKS_REVISION_GUIDE.units.forEach((ru) => {
      ru.sections.forEach((sec) => {
        const flowText = sec.flowchart
          ? [
              sec.flowchart.caption || "",
              ...(sec.flowchart.steps || []).map((s) => `${s.title} ${s.sub || ""}`),
              ...(sec.flowchart.branches || []).map((b) => `${b.title} ${(b.pts || []).join(" ")}`)
            ].join(" ")
          : "";
        const groupText = [
          ...(sec.groups || []),
          ...(sec.groups2 || [])
        ]
          .map((g) => `${g.heading || ""} ${(g.pts || []).join(" ")}`)
          .join(" ");
        const text = [
          sec.heading,
          flowText,
          groupText,
          ...(sec.bullets || []),
          ...(sec.bullets2 || []),
          sec.table ? sec.table.rows.flat().join(" ") : "",
          sec.table2 ? sec.table2.rows.flat().join(" ") : ""
        ]
          .map(stripTags)
          .join(" ");
        items.push({
          meta: `Revision Guide • ${ru.unitLabel}`,
          title: sec.heading,
          text,
          action: () => navigate("revision-guide", { rgTab: ru.id })
        });
      });
    });

    window.IKS_BANKS.revisionGuide.shortQuestions.forEach((sq) => {
      items.push({
        meta: `RG Question (${sq.unit})`,
        title: sq.q,
        text: stripTags(sq.q + " " + sq.ans),
        action: () => navigate("question-banks", { bankTab: "rg", bankSubFilter: sq.unit })
      });
    });
    window.IKS_BANKS.revisionGuide.longQuestions.forEach((lq) => {
      items.push({
        meta: `RG 8-Mark (${lq.unit})`,
        title: lq.q,
        text: stripTags(lq.q + " " + lq.pts.join(" ")),
        action: () => navigate("question-banks", { bankTab: "rg", bankSubFilter: lq.unit })
      });
    });

    ["unit1", "unit2"].forEach((bKey) => {
      const label = bKey === "unit1" ? "Unit 1" : "Unit 2";
      const bank = window.IKS_BANKS[bKey];
      bank.mcqs.forEach((m, idx) => {
        items.push({
          meta: `${label} MCQ #${idx + 1}`,
          title: m.q,
          text: stripTags(m.q + " " + m.opts.join(" ") + " " + m.exp),
          action: () => navigate("question-banks", { bankTab: bKey })
        });
      });
      bank.longQuestions.forEach((lq) => {
        items.push({
          meta: `${label} 4-Mark Q`,
          title: lq.q,
          text: stripTags(lq.q + " " + lq.pts.join(" ")),
          action: () => navigate("question-banks", { bankTab: bKey })
        });
      });
    });

    return items;
  }

  function initSearch() {
    const input = document.getElementById("global-search-input");
    const box = document.getElementById("search-results");
    if (!input || !box) return;

    const index = buildSearchIndex();

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        box.hidden = true;
        box.innerHTML = "";
        return;
      }
      const matches = index
        .filter((it) => it.title.toLowerCase().includes(q) || it.text.toLowerCase().includes(q))
        .slice(0, 12);

      if (!matches.length) {
        box.innerHTML = `<div style="padding:12px;font-size:13.5px;color:var(--text-muted)">No matches found for "${escapeHTML(q)}".</div>`;
        box.hidden = false;
        return;
      }

      box.innerHTML = matches
        .map(
          (m, idx) => `
          <button class="search-item" data-search-idx="${idx}" type="button">
            <div class="search-item-meta">${escapeHTML(m.meta)}</div>
            <div class="search-item-title">${escapeHTML(m.title)}</div>
            <div class="search-item-snippet">${escapeHTML(m.text.slice(0, 140))}...</div>
          </button>
        `
        )
        .join("");
      box.hidden = false;

      box.querySelectorAll(".search-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = matches[Number(btn.dataset.searchIdx)];
          box.hidden = true;
          input.value = "";
          if (item && item.action) item.action();
        });
      });
    }

    input.addEventListener("input", runSearch);
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== input) {
        e.preventDefault();
        input.focus();
      } else if (e.key === "Escape") {
        box.hidden = true;
        input.blur();
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) box.hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     Back to Top Button
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", () => {
      btn.hidden = window.scrollY < 320;
    });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    parseHashOnLoad();
    initTheme();
    setupGlobalEvents();
    initSearch();
    initBackToTop();
    updateNavPills();
    renderCurrentRoute();
  });
})();
