/**
 * ============================================================================
 *  AL-AZHAR ALGORITHMS EXAMINATION PORTAL — ENGINE v2.0
 *  Supervised by: Eng. Mohamed Shosha
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.EXAM_CONFIG;
  const CHAPTERS = window.EXAM_CHAPTERS;
  const ALL_QUESTIONS = window.EXAM_QUESTIONS;

  const EXAM_KEY = (CFG.examId || "default_v1").replace(/[^a-z0-9_-]/gi, "_");
  const STORAGE_ACTIVE_KEY = `alazhar_active_session_${EXAM_KEY}`;
  const STORAGE_RECORDS_KEY = "alazhar_algo_submissions_v2";
  const STORAGE_THEME_KEY = "alazhar_algo_theme_v2";
  const STORAGE_LOCK_KEY = `alazhar_locked_attempt_${EXAM_KEY}`;
  const STORAGE_COMPLETED_IDS_KEY = `alazhar_completed_ids_${EXAM_KEY}`;
  const LOCK_COOKIE_NAME = `alazhar_exam_locked_${EXAM_KEY}`;

  let state = {
    view: "landing", // landing | exam | report | instructor
    session: null,
    currentReport: null,
    timerInterval: null,
    scheduleInterval: null,
    reviewFilterStatus: "all",
    reviewFilterChapter: "all",
    instructorUnlocked: false,
    scratchpadOpen: false,
    mobileNavOpen: false
  };

  const $ = (id) => document.getElementById(id);

  // =========================================================================
  // INITIALIZATION & THEME ENGINE
  // =========================================================================
  function init() {
    applyBranding();
    syncThemeUI();
    renderLandingChapters();
    checkSavedSession();
    updateAccessGateUI();
    startScheduleTicker();
    bindEvents();
  }

  function applyBranding() {
    $("navPlatformTitle").textContent = CFG.platformTitle;
    $("heroInstructorName").textContent = CFG.instructorName;
    $("deliveryInstructorName").textContent = CFG.instructorName;
    if (!CFG.allowPracticeByChapter) {
      $("examModeGroup").classList.add("hidden");
    }
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function toggleTheme() {
    const next = getCurrentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_THEME_KEY, next);
    syncThemeUI();
    showToast(next === "dark" ? "Switched to Dark Mode" : "Switched to Light Mode", "info");
  }

  function syncThemeUI() {
    const isDark = getCurrentTheme() === "dark";
    const lbl = $("themeLabelText");
    if (lbl) lbl.textContent = isDark ? "Light" : "Dark";
  }

  // =========================================================================
  // TOAST NOTIFICATIONS
  // =========================================================================
  function showToast(message, variant = "info") {
    const stack = $("toastStack");
    if (!stack) return;
    const maxToasts = window.innerWidth <= 720 ? 1 : 2;
    while (stack.children.length >= maxToasts) {
      stack.firstElementChild.remove();
    }
    const el = document.createElement("div");
    el.className = `toast toast-${variant}`;
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, window.innerWidth <= 720 ? 2400 : 3200);
  }

  // =========================================================================
  // LANDING PAGE RENDERING
  // =========================================================================
  function renderLandingChapters() {
    const container = $("landingChapterList");
    container.innerHTML = CHAPTERS.map((ch) => {
      const qs = ALL_QUESTIONS.filter((q) => q.chapter === ch.id);
      const totalMarks = qs.reduce((acc, q) => acc + q.marks, 0);
      const newBadge = ch.id === 6 ? `<span class="chapter-new-tag">NEW · Set in Java</span>` : "";
      return `
        <div class="chapter-row">
          <div class="chapter-num-badge" style="background:${ch.color}">${ch.code}</div>
          <div class="chapter-row-body">
            <div class="chapter-row-title-line">
              <span class="chapter-row-title">${ch.title}</span>
              ${newBadge}
            </div>
            <div class="chapter-row-meta">${qs.length} Questions · ${totalMarks} Marks · ${ch.pages}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  // =========================================================================
  // SCHEDULED WINDOW & SINGLE-ATTEMPT LOCK ENGINE
  // =========================================================================
  function getCookie(name) {
    try {
      const m = document.cookie.match(new RegExp("(?:^|; )" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)"));
      return m ? decodeURIComponent(m[1]) : null;
    } catch (_) {
      return null;
    }
  }

  function setCookie(name, value, maxAgeSeconds) {
    try {
      document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAgeSeconds}; path=/; SameSite=Lax`;
    } catch (_) {}
  }

  function getAttemptLock() {
    if (!CFG.singleAttemptMode) return null;
    try {
      const raw = localStorage.getItem(STORAGE_LOCK_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const ck = getCookie(LOCK_COOKIE_NAME);
    if (ck) {
      try {
        return JSON.parse(ck);
      } catch (_) {
        return { verificationCode: ck, student: { name: "Examinee", studentId: "—" }, submittedAt: null };
      }
    }
    return null;
  }

  function setAttemptLock(report) {
    if (!CFG.singleAttemptMode || !report) return;
    const summary = {
      verificationCode: report.verificationCode,
      student: {
        name: report.student.name,
        email: report.student.email,
        studentId: report.student.studentId,
        section: report.student.section
      },
      modeLabel: report.modeLabel,
      earnedMarks: report.earnedMarks,
      totalMarks: report.totalMarks,
      percent: report.percent,
      submittedAt: report.submittedAt
    };
    try {
      localStorage.setItem(STORAGE_LOCK_KEY, JSON.stringify(summary));
      const ids = getCompletedIdentities();
      const sid = String(report.student.studentId || "").trim().toLowerCase();
      const em = String(report.student.email || "").trim().toLowerCase();
      if (sid && !ids.studentIds.includes(sid)) ids.studentIds.push(sid);
      if (em && !ids.emails.includes(em)) ids.emails.push(em);
      localStorage.setItem(STORAGE_COMPLETED_IDS_KEY, JSON.stringify(ids));
    } catch (_) {}
    // Keep cookie compact
    const compact = JSON.stringify({
      verificationCode: report.verificationCode,
      student: { name: report.student.name, studentId: report.student.studentId },
      earnedMarks: report.earnedMarks,
      totalMarks: report.totalMarks,
      percent: report.percent,
      submittedAt: report.submittedAt
    });
    setCookie(LOCK_COOKIE_NAME, compact, 60 * 60 * 24 * 30);
  }

  function getCompletedIdentities() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_COMPLETED_IDS_KEY) || "{}");
      return {
        studentIds: Array.isArray(raw.studentIds) ? raw.studentIds : [],
        emails: Array.isArray(raw.emails) ? raw.emails : []
      };
    } catch (_) {
      return { studentIds: [], emails: [] };
    }
  }

  function clearAttemptLock() {
    localStorage.removeItem(STORAGE_LOCK_KEY);
    localStorage.removeItem(STORAGE_COMPLETED_IDS_KEY);
    localStorage.removeItem(STORAGE_ACTIVE_KEY);
    setCookie(LOCK_COOKIE_NAME, "", 0);
  }

  function getScheduleState() {
    const sched = CFG.examSchedule;
    if (!sched || !sched.enabled || !sched.openAt || !sched.closeAt) {
      return { status: "open_unscheduled", openMs: null, closeMs: null };
    }
    const openMs = Date.parse(sched.openAt);
    const closeMs = Date.parse(sched.closeAt);
    if (Number.isNaN(openMs) || Number.isNaN(closeMs)) {
      return { status: "open_unscheduled", openMs: null, closeMs: null };
    }
    const now = Date.now();
    if (now < openMs) return { status: "before", openMs, closeMs, remainingMs: openMs - now };
    if (now < closeMs) return { status: "live", openMs, closeMs, remainingMs: closeMs - now };
    return { status: "closed", openMs, closeMs, remainingMs: 0 };
  }

  function formatCairoDateTime(ms) {
    try {
      return new Date(ms).toLocaleString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });
    } catch (_) {
      return new Date(ms).toLocaleString();
    }
  }

  function updateCountdownDigits(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if ($("cdDays")) $("cdDays").textContent = String(d).padStart(2, "0");
    if ($("cdHours")) $("cdHours").textContent = String(h).padStart(2, "0");
    if ($("cdMins")) $("cdMins").textContent = String(m).padStart(2, "0");
    if ($("cdSecs")) $("cdSecs").textContent = String(s).padStart(2, "0");
  }

  function startScheduleTicker() {
    if (state.scheduleInterval) clearInterval(state.scheduleInterval);
    state.scheduleInterval = setInterval(() => {
      if (state.view === "landing") {
        updateAccessGateUI();
      }
    }, 1000);
  }

  function updateAccessGateUI() {
    const lock = getAttemptLock();
    const sched = getScheduleState();

    const heroPanel = $("heroSchedulePanel");
    const heroKicker = $("heroScheduleKicker");
    const heroTitle = $("heroScheduleTitle");
    const heroSub = $("heroScheduleSub");
    const cdGrid = $("heroCountdownGrid");
    const headerPill = $("headerWindowPill");
    const headerText = $("headerWindowText");

    const gatePanel = $("accessGatePanel");
    const gateIcon = $("accessGateIcon");
    const gateTitle = $("accessGateTitle");
    const gateDesc = $("accessGateDesc");
    const gateMeta = $("accessGateMeta");
    const gateActions = $("accessGateActions");
    const regForm = $("registrationForm");
    const modeGroup = $("examModeGroup");

    if (!heroPanel || !gatePanel || !regForm) return;

    heroPanel.classList.remove("state-scheduled", "state-closed", "state-locked");
    headerPill.classList.remove("status-scheduled", "status-closed");
    gatePanel.classList.remove("gate-locked", "gate-closed");

    // 1) Student already submitted / completed single-attempt exam
    if (lock) {
      heroPanel.classList.add("state-locked");
      heroKicker.textContent = "ATTEMPT COMPLETED · LOCKED";
      heroTitle.textContent = "Examination Submitted & Locked";
      heroSub.textContent = "Single-attempt policy enforced — re-entry is disabled on this device.";
      cdGrid.classList.add("hidden");

      headerPill.classList.add("status-closed");
      headerText.textContent = "Attempt Locked";

      regForm.classList.add("hidden");
      $("resumeBanner").classList.add("hidden");
      gatePanel.classList.remove("hidden");
      gatePanel.classList.add("gate-locked");
      gateIcon.textContent = "🔒";
      gateTitle.textContent = "Examination Completed — Access Locked";
      gateDesc.textContent = "Your official single-attempt examination has been submitted and permanently locked. You cannot re-enter or retake this exam.";

      const scoreStr = lock.totalMarks ? `${lock.earnedMarks} / ${lock.totalMarks} (${lock.percent}%)` : "Recorded";
      const timeStr = lock.submittedAt ? formatCairoDateTime(Date.parse(lock.submittedAt)) : "Recorded";
      gateMeta.innerHTML = `
        <div class="access-gate-meta-row"><span>Examinee</span><strong>${escapeHtml(lock.student?.name || "Student")}</strong></div>
        <div class="access-gate-meta-row"><span>Student ID</span><strong>${escapeHtml(lock.student?.studentId || "—")}</strong></div>
        <div class="access-gate-meta-row"><span>Score</span><strong>${scoreStr}</strong></div>
        <div class="access-gate-meta-row"><span>Verification Code</span><strong><code>${escapeHtml(lock.verificationCode || "—")}</code></strong></div>
        <div class="access-gate-meta-row"><span>Submitted</span><strong>${escapeHtml(timeStr)}</strong></div>
      `;
      gateMeta.classList.remove("hidden");

      const savedFull = loadSubmissionRecords().find((r) => r.verificationCode === lock.verificationCode);
      if (savedFull) {
        gateActions.classList.remove("hidden");
      } else {
        gateActions.classList.add("hidden");
      }
      return;
    }

    // 2) Scheduled exam hasn't opened yet
    if (sched.status === "before") {
      heroPanel.classList.add("state-scheduled");
      heroKicker.textContent = "SCHEDULED EXAM · OPENS SOON";
      heroTitle.textContent = "Examination Starts Soon";
      heroSub.textContent = `Opens: ${formatCairoDateTime(sched.openMs)} (${CFG.examSchedule.timezoneLabel || "Cairo Time"})`;
      cdGrid.classList.remove("hidden");
      updateCountdownDigits(sched.remainingMs);

      headerPill.classList.add("status-scheduled");
      headerText.textContent = "Scheduled · Locked";

      regForm.classList.add("hidden");
      gatePanel.classList.remove("hidden");
      gateIcon.textContent = "⏳";
      gateTitle.textContent = "Examination Window Not Open Yet";
      gateDesc.textContent = "The official examination portal will automatically unlock at the scheduled opening time. Please stay on this page.";
      gateMeta.innerHTML = `
        <div class="access-gate-meta-row"><span>Opens At</span><strong>${escapeHtml(formatCairoDateTime(sched.openMs))}</strong></div>
        <div class="access-gate-meta-row"><span>Closes At</span><strong>${escapeHtml(formatCairoDateTime(sched.closeMs))}</strong></div>
        <div class="access-gate-meta-row"><span>Duration</span><strong>${CFG.examDurationMinutes} Minutes (Single Attempt)</strong></div>
      `;
      gateMeta.classList.remove("hidden");
      gateActions.classList.add("hidden");
      return;
    }

    // 3) Scheduled exam window closed
    if (sched.status === "closed") {
      heroPanel.classList.add("state-closed");
      heroKicker.textContent = "EXAMINATION WINDOW CLOSED";
      heroTitle.textContent = "Entry Period Has Ended";
      heroSub.textContent = `Closed on ${formatCairoDateTime(sched.closeMs)}`;
      cdGrid.classList.add("hidden");

      headerPill.classList.add("status-closed");
      headerText.textContent = "Window Closed";

      regForm.classList.add("hidden");
      gatePanel.classList.remove("hidden");
      gatePanel.classList.add("gate-closed");
      gateIcon.textContent = "⛔";
      gateTitle.textContent = "Examination Window Closed";
      gateDesc.textContent = "The scheduled examination period has officially ended. New entries are no longer accepted.";
      gateMeta.innerHTML = `
        <div class="access-gate-meta-row"><span>Closed At</span><strong>${escapeHtml(formatCairoDateTime(sched.closeMs))}</strong></div>
        <div class="access-gate-meta-row"><span>Instructor</span><strong>${escapeHtml(CFG.instructorName)}</strong></div>
      `;
      gateMeta.classList.remove("hidden");
      gateActions.classList.add("hidden");
      return;
    }

    // 4) Open (either scheduled LIVE window or unscheduled open mode)
    gatePanel.classList.add("hidden");
    regForm.classList.remove("hidden");

    if (sched.status === "live") {
      heroKicker.textContent = "OFFICIAL WINDOW · LIVE NOW";
      heroTitle.textContent = "Exam Window Is Open";
      heroSub.textContent = `Closes: ${formatCairoDateTime(sched.closeMs)} · 1 Attempt Only`;
      cdGrid.classList.remove("hidden");
      updateCountdownDigits(sched.remainingMs);
      headerText.textContent = "LIVE · Exam Open";

      if (CFG.examSchedule.lockToOfficialExamOnly && modeGroup) {
        $("examModeSelect").value = "full";
        modeGroup.classList.add("hidden");
      }
    } else {
      heroKicker.textContent = "PORTAL STATUS · LIVE";
      heroTitle.textContent = "Examination Portal Open";
      heroSub.textContent = CFG.singleAttemptMode
        ? `Single-attempt timed assessment · ${CFG.examDurationMinutes} minutes from entry`
        : `${CFG.examDurationMinutes} minutes · Instant verified report`;
      cdGrid.classList.add("hidden");
      headerText.textContent = `${ALL_QUESTIONS.length} Qs · ${CFG.examDurationMinutes} Min`;
      if (CFG.allowPracticeByChapter && modeGroup) {
        modeGroup.classList.remove("hidden");
      }
    }
  }

  function checkSavedSession() {
    const raw = localStorage.getItem(STORAGE_ACTIVE_KEY);
    if (!raw) {
      $("resumeBanner").classList.add("hidden");
      return;
    }
    try {
      const saved = JSON.parse(raw);
      if (saved && saved.student && Array.isArray(saved.questionIds)) {
        // Compute true wall-clock remaining seconds
        const now = Date.now();
        let rem = saved.remainingSeconds;
        if (typeof saved.expiresAtMs === "number") {
          rem = Math.max(0, Math.ceil((saved.expiresAtMs - now) / 1000));
          saved.remainingSeconds = rem;
        }
        // If time already expired while student was away, auto-submit & lock immediately!
        if (rem <= 0) {
          state.session = saved;
          finalizeExamSubmission(true);
          showToast(`Your ${CFG.examDurationMinutes}-minute examination time expired. Your saved answers were automatically submitted and locked.`, "warning");
          return;
        }
        const answeredCount = Object.keys(saved.answers || {}).length;
        $("resumeBannerDesc").textContent =
          `${saved.student.name} (${saved.modeLabel}) — ${answeredCount}/${saved.questionIds.length} answered · ${formatTime(rem)} left`;
        $("resumeBanner").classList.remove("hidden");
      }
    } catch (_) {
      localStorage.removeItem(STORAGE_ACTIVE_KEY);
    }
  }

  // =========================================================================
  // VIEW SWITCHING
  // =========================================================================
  function showView(viewName) {
    state.view = viewName;
    ["viewLanding", "viewExam", "viewReport", "viewInstructor"].forEach((id) => {
      $(id).classList.add("hidden");
      $(id).classList.remove("active");
    });

    const map = {
      landing: "viewLanding",
      exam: "viewExam",
      report: "viewReport",
      instructor: "viewInstructor"
    };
    const activeEl = $(map[viewName]);
    activeEl.classList.remove("hidden");
    activeEl.classList.add("active");

    document.body.classList.toggle("view-exam-active", viewName === "exam");

    if (viewName === "exam") {
      $("examTopbarControls").classList.remove("hidden");
      $("examThemeToggleBtn").classList.remove("hidden");
      $("landingTopbarActions").classList.add("hidden");
    } else {
      $("examTopbarControls").classList.add("hidden");
      $("examThemeToggleBtn").classList.add("hidden");
      $("landingTopbarActions").classList.remove("hidden");
      setScratchpadOpen(false);
      setMobileNavOpen(false);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // REGISTRATION & EXAM LAUNCH
  // =========================================================================
  function handleRegistrationSubmit(e) {
    e.preventDefault();
    const name = $("studentName").value.trim();
    const email = $("studentEmail").value.trim();
    const studentId = $("studentId").value.trim();
    const section = $("studentSection").value.trim();
    const mode = $("examModeSelect").value;

    const errEl = $("regError");
    errEl.classList.add("hidden");

    if (name.length < 3) return showFormError(errEl, "Please enter your full name (at least 3 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showFormError(errEl, "Please enter a valid email address.");

    // Guard 1: Check Scheduled Exam Window
    const sched = getScheduleState();
    if (sched.status === "before") {
      updateAccessGateUI();
      return showFormError(errEl, `This examination opens on ${formatCairoDateTime(sched.openMs)}.`);
    }
    if (sched.status === "closed") {
      updateAccessGateUI();
      return showFormError(errEl, "The examination window has officially closed.");
    }

    // Guard 2: Strict Single-Attempt Lock (Device + Email + Optional Student ID)
    if (CFG.singleAttemptMode) {
      if (getAttemptLock()) {
        updateAccessGateUI();
        return showFormError(errEl, "You have already completed this examination. Re-entry is locked.");
      }
      const doneIds = getCompletedIdentities();
      const sidNorm = studentId.toLowerCase();
      if (
        (sidNorm && doneIds.studentIds.includes(sidNorm)) ||
        doneIds.emails.includes(email.toLowerCase())
      ) {
        return showFormError(errEl, "An examination attempt has already been submitted for this Student ID or Email.");
      }
    }

    const effectiveMode = (sched.status === "live" && CFG.examSchedule.lockToOfficialExamOnly) ? "full" : mode;
    let selectedQuestions = [];
    let modeLabel = "";
    let durationMin = CFG.examDurationMinutes;

    if (effectiveMode === "full") {
      selectedQuestions = [...ALL_QUESTIONS];
      modeLabel = `Official Comprehensive DS Exam (Ch 1–${CHAPTERS.length} · ${ALL_QUESTIONS.length} Qs)`;
      durationMin = CFG.examDurationMinutes;
    } else {
      const chNum = parseInt(effectiveMode.replace("ch", ""), 10);
      const chObj = CHAPTERS.find((c) => c.id === chNum);
      selectedQuestions = ALL_QUESTIONS.filter((q) => q.chapter === chNum);
      modeLabel = `${chObj.code} Drill (${chObj.shortTitle})`;
      durationMin = Math.max(15, selectedQuestions.length * 3);
    }

    const startedAtMs = Date.now();
    let expiresAtMs = startedAtMs + durationMin * 60 * 1000;
    if (sched.status === "live" && CFG.examSchedule.hardCloseExamAtEnd && sched.closeMs) {
      expiresAtMs = Math.min(expiresAtMs, sched.closeMs);
    }
    const actualDurationSec = Math.max(60, Math.ceil((expiresAtMs - startedAtMs) / 1000));

    state.session = {
      student: { name, email, studentId, section },
      mode: effectiveMode,
      modeLabel,
      questionIds: selectedQuestions.map((q) => q.id),
      currentIndex: 0,
      answers: {},
      flagged: [],
      tabSwitches: 0,
      scratchpad: "",
      startedAt: new Date(startedAtMs).toISOString(),
      startedAtMs,
      expiresAtMs,
      totalDurationSeconds: actualDurationSec,
      remainingSeconds: actualDurationSec
    };

    saveSession();
    startExamUI();
    showToast(`Examination started — Your ${durationMin}-minute single-attempt timer is running.`, "success");
  }

  function showFormError(el, msg) {
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function resumeSavedSession() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_ACTIVE_KEY));
      if (saved) {
        if (typeof saved.expiresAtMs === "number") {
          saved.remainingSeconds = Math.max(0, Math.ceil((saved.expiresAtMs - Date.now()) / 1000));
        }
        state.session = saved;
        if (typeof state.session.tabSwitches !== "number") state.session.tabSwitches = 0;
        if (typeof state.session.scratchpad !== "string") state.session.scratchpad = "";
        if (state.session.remainingSeconds <= 0) {
          finalizeExamSubmission(true);
          showToast("Your examination time has elapsed. Answers auto-submitted and locked.", "warning");
          return;
        }
        startExamUI();
        showToast("Resumed your saved examination session.", "info");
      }
    } catch (_) {
      localStorage.removeItem(STORAGE_ACTIVE_KEY);
    }
  }

  function startExamUI() {
    $("sidebarStudentName").textContent = state.session.student.name;
    const metaParts = [];
    if (state.session.student.studentId) metaParts.push(`ID: ${state.session.student.studentId}`);
    if (state.session.student.section) metaParts.push(state.session.student.section);
    $("sidebarStudentMeta").textContent = metaParts.length ? metaParts.join(" · ") : state.session.student.email;
    $("scratchpadTextarea").value = state.session.scratchpad || "";
    updateIntegrityUI();
    showView("exam");
    renderCurrentQuestion();
    renderNavigator();
    updateProgressUI();
    startTimer();
  }

  function saveSession() {
    if (state.session) {
      localStorage.setItem(STORAGE_ACTIVE_KEY, JSON.stringify(state.session));
    }
  }

  // =========================================================================
  // ACADEMIC INTEGRITY MONITOR & SCRATCHPAD
  // =========================================================================
  function handleVisibilityChange() {
    if (!CFG.enableIntegrityMonitor) return;
    if (state.view === "exam" && state.session && document.hidden) {
      state.session.tabSwitches = (state.session.tabSwitches || 0) + 1;
      saveSession();
      updateIntegrityUI();
    } else if (state.view === "exam" && state.session && !document.hidden && state.session.tabSwitches > 0) {
      showToast(`Academic Integrity Notice: Tab switch #${state.session.tabSwitches} logged on your report.`, "warning");
    }
  }

  function updateIntegrityUI() {
    const pill = $("integrityPill");
    const txt = $("integrityText");
    if (!pill || !txt || !state.session) return;
    const sw = state.session.tabSwitches || 0;
    if (sw === 0) {
      pill.classList.remove("warn");
      txt.textContent = "Clean Session";
    } else {
      pill.classList.add("warn");
      txt.textContent = `${sw} Tab Switch${sw > 1 ? "es" : ""}`;
    }
  }

  function setScratchpadOpen(open) {
    if (open) setMobileNavOpen(false);
    state.scratchpadOpen = open;
    $("scratchpadDrawer").classList.toggle("hidden", !open);
    if (open) {
      $("scratchpadTextarea").focus();
    }
  }

  function setMobileNavOpen(open) {
    state.mobileNavOpen = open;
    const sidebar = $("examSidebar");
    const backdrop = $("mobileNavBackdrop");
    const toggleBtn = $("mobileNavToggleBtn");
    if (open && state.scratchpadOpen) {
      state.scratchpadOpen = false;
      $("scratchpadDrawer").classList.add("hidden");
    }
    if (sidebar) sidebar.classList.toggle("sheet-open", open);
    if (backdrop) backdrop.classList.toggle("hidden", !open);
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("sheet-locked", open);
  }

  // =========================================================================
  // WALL-CLOCK TIMER (TAMPER-RESISTANT ACROSS RELOADS / SLEEP)
  // =========================================================================
  function startTimer() {
    stopTimer();
    let warnedFiveMin = false;
    const syncTick = () => {
      if (!state.session) return stopTimer();
      if (typeof state.session.expiresAtMs === "number") {
        state.session.remainingSeconds = Math.max(0, Math.ceil((state.session.expiresAtMs - Date.now()) / 1000));
      } else {
        state.session.remainingSeconds = Math.max(0, state.session.remainingSeconds - 1);
      }
      updateTimerDisplay();
      if (state.session.remainingSeconds % 5 === 0) saveSession();
      if (!warnedFiveMin && state.session.remainingSeconds <= 300 && state.session.remainingSeconds > 0) {
        warnedFiveMin = true;
        showToast("5 minutes remaining — review your flagged questions!", "warning");
      }
      if (state.session.remainingSeconds <= 0) {
        stopTimer();
        finalizeExamSubmission(true);
      }
    };
    syncTick();
    state.timerInterval = setInterval(syncTick, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    const secs = state.session ? state.session.remainingSeconds : 0;
    $("timerDisplay").textContent = formatTime(secs);
    const pill = $("timerPill");
    pill.classList.remove("warning", "danger");
    if (secs <= 300) pill.classList.add("danger");
    else if (secs <= 900) pill.classList.add("warning");
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  // =========================================================================
  // EXAM ARENA RENDERING
  // =========================================================================
  function getSessionQuestions() {
    return state.session.questionIds.map((id) => ALL_QUESTIONS.find((q) => q.id === id));
  }

  function renderCurrentQuestion() {
    const qs = getSessionQuestions();
    const idx = state.session.currentIndex;
    const q = qs[idx];
    const ch = CHAPTERS.find((c) => c.id === q.chapter);

    $("qNumberBadge").textContent = `Question ${idx + 1} of ${qs.length}`;
    $("qChapterBadge").textContent = ch.shortTitle;
    $("qChapterBadge").style.background = `${ch.color}22`;
    $("qChapterBadge").style.color = ch.color;
    $("qMarksBadge").textContent = `${q.marks} Marks`;

    const diffEl = $("qDiffBadge");
    diffEl.textContent = q.difficulty;
    diffEl.className = `badge-diff diff-${q.difficulty}`;

    $("qSource").textContent = `Curriculum Source: ${q.source}`;
    $("qPrompt").innerHTML = q.question;

    const codeBox = $("qCodeContainer");
    if (q.code) {
      codeBox.innerHTML = `<pre class="code-block">${escapeHtml(q.code)}</pre>`;
      codeBox.classList.remove("hidden");
    } else {
      codeBox.innerHTML = "";
      codeBox.classList.add("hidden");
    }

    const extraBox = $("qExtraContainer");
    if (q.htmlExtra) {
      extraBox.innerHTML = q.htmlExtra;
      extraBox.classList.remove("hidden");
    } else {
      extraBox.innerHTML = "";
      extraBox.classList.add("hidden");
    }

    const isFlagged = state.session.flagged.includes(q.id);
    $("flagBtn").classList.toggle("flagged", isFlagged);
    $("flagText").textContent = isFlagged ? "Flagged" : "Flag for Review";

    renderAnswerControl(q);

    $("prevBtn").disabled = idx === 0;
    if (idx === qs.length - 1) {
      $("nextBtn").textContent = "Review & Submit →";
      $("nextBtn").className = "btn btn-gold";
    } else {
      $("nextBtn").textContent = "Next Question →";
      $("nextBtn").className = "btn btn-primary";
    }

    // Sync Mobile Bottom Exam Dock
    const mobileCount = $("mobileDockCount");
    if (mobileCount) mobileCount.textContent = `Q ${idx + 1} / ${qs.length}`;
    const mobilePrev = $("mobilePrevBtn");
    if (mobilePrev) mobilePrev.disabled = idx === 0;
    const mobileNext = $("mobileNextBtn");
    const mobileNextLabel = $("mobileNextLabel");
    if (mobileNext && mobileNextLabel) {
      const isLast = idx === qs.length - 1;
      mobileNextLabel.textContent = isLast ? "Submit" : "Next";
      mobileNext.classList.toggle("dock-submit", isLast);
    }

    renderNavigator();
  }

  function formatOptionContent(rawText) {
    const raw = String(rawText || "").trim();
    const parts = raw.split(/\s*;\s+/).filter(Boolean).map((p) => escapeHtml(p));

    const styleSegment = (seg) => {
      let out = seg.replace(/\s*(?:⇒|→)\s*/g, ` <span class="opt-arrow">⇒</span> `);
      const colonIdx = out.indexOf(":");
      if (colonIdx > 0 && colonIdx <= 34 && !out.slice(0, colonIdx).includes("<span")) {
        const key = out.slice(0, colonIdx).trim();
        const val = out.slice(colonIdx + 1).trim();
        out = `<span class="opt-key">${key}:</span> <span class="opt-val">${val}</span>`;
      }
      return out;
    };

    if (parts.length > 1) {
      return `<div class="opt-lines">${parts.map((p) => `<div class="opt-line"><span class="opt-bullet"></span><span>${styleSegment(p)}</span></div>`).join("")}</div>`;
    }
    return `<div class="opt-single">${styleSegment(escapeHtml(raw))}</div>`;
  }

  function formatExplanationSteps(rawHtml) {
    const raw = String(rawHtml || "").trim();
    let lines = raw.split(/<br\s*\/?>/i).map((s) => s.trim()).filter(Boolean);

    if (lines.length === 1 && lines[0].length > 130) {
      // Split cleanly on sentence boundaries or semicolons outside HTML tags for easier scanning
      const splitSemi = lines[0].split(/;\s+(?=[A-Z0-9<])/).map((s) => s.trim()).filter(Boolean);
      if (splitSemi.length > 1) {
        lines = splitSemi;
      } else {
        const splitSent = lines[0].split(/\.\s+(?=[A-Z<])/).map((s, idx, arr) =>
          (idx < arr.length - 1 && !s.endsWith(".") && !s.endsWith("!") && !s.endsWith("?")) ? s + "." : s
        ).filter(Boolean);
        if (splitSent.length > 1) lines = splitSent;
      }
    }

    if (lines.length <= 1) {
      return `<div class="sol-single">${raw}</div>`;
    }

    return `<ul class="sol-steps">${lines.map((line) => `<li>${line}</li>`).join("")}</ul>`;
  }

  function renderAnswerControl(q) {
    const area = $("qAnswerArea");
    const savedVal = state.session.answers[q.id];

    if (q.type === "mcq") {
      const letters = ["A", "B", "C", "D"];
      area.innerHTML = `<div class="options-stack">
        ${q.options.map((opt, i) => `
          <button type="button" class="option-card ${savedVal === i ? "selected" : ""}" data-opt-idx="${i}">
            <span class="option-letter">${letters[i]}</span>
            <div class="option-text">${formatOptionContent(opt)}</div>
            <span class="option-check" aria-hidden="true">${savedVal === i ? "✓" : ""}</span>
          </button>
        `).join("")}
      </div>`;

      area.querySelectorAll(".option-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          recordAnswer(q.id, parseInt(btn.getAttribute("data-opt-idx"), 10));
          renderAnswerControl(q);
        });
      });
    } else if (q.type === "tf") {
      area.innerHTML = `<div class="tf-grid">
        <button type="button" class="tf-card ${savedVal === true ? "selected" : ""}" data-tf="true">
          <span class="tf-icon tf-true">✔</span>
          <div class="tf-text"><strong>True</strong><small>Statement is correct</small></div>
        </button>
        <button type="button" class="tf-card ${savedVal === false ? "selected" : ""}" data-tf="false">
          <span class="tf-icon tf-false">✖</span>
          <div class="tf-text"><strong>False</strong><small>Statement is incorrect</small></div>
        </button>
      </div>`;

      area.querySelectorAll(".tf-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          recordAnswer(q.id, btn.getAttribute("data-tf") === "true");
          renderAnswerControl(q);
        });
      });
    } else if (q.type === "input") {
      const valStr = savedVal !== undefined ? String(savedVal) : "";
      area.innerHTML = `
        <div class="input-answer-box">
          <label for="exactAnswerInput">Enter Your Exact Numerical / Trace Result:</label>
          <input type="text" id="exactAnswerInput" value="${escapeAttr(valStr)}" placeholder="${escapeAttr(q.placeholder || "Type your answer...")}" autocomplete="off" />
          <div class="input-hint">Auto-graded exact value — spaces and case are ignored. Tip: press <code>S</code> to open the Scratchpad.</div>
        </div>
      `;
      const inputEl = $("exactAnswerInput");
      inputEl.addEventListener("input", () => {
        const cleaned = inputEl.value.trim();
        if (cleaned === "") delete state.session.answers[q.id];
        else state.session.answers[q.id] = cleaned;
        saveSession();
        updateProgressUI();
        renderNavigator();
      });
    }
  }

  function recordAnswer(qId, value) {
    state.session.answers[qId] = value;
    saveSession();
    updateProgressUI();
    renderNavigator();
  }

  function clearCurrentAnswer() {
    const qId = state.session.questionIds[state.session.currentIndex];
    delete state.session.answers[qId];
    saveSession();
    renderCurrentQuestion();
    updateProgressUI();
  }

  function toggleCurrentFlag() {
    const qId = state.session.questionIds[state.session.currentIndex];
    const idx = state.session.flagged.indexOf(qId);
    if (idx === -1) {
      state.session.flagged.push(qId);
      showToast("Question flagged for review.", "info");
    } else {
      state.session.flagged.splice(idx, 1);
    }
    saveSession();
    renderCurrentQuestion();
  }

  function jumpToNextUnanswered() {
    const ids = state.session.questionIds;
    const total = ids.length;
    for (let offset = 1; offset <= total; offset++) {
      const idx = (state.session.currentIndex + offset) % total;
      const val = state.session.answers[ids[idx]];
      if (val === undefined || val === "") {
        state.session.currentIndex = idx;
        saveSession();
        renderCurrentQuestion();
        setMobileNavOpen(false);
        if (window.innerWidth <= 960) window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }
    showToast("All questions have been answered!", "success");
  }

  function renderNavigator() {
    const grid = $("questionNavGrid");
    const ids = state.session.questionIds;
    grid.innerHTML = ids.map((id, i) => {
      const isCurrent = i === state.session.currentIndex;
      const isAnswered = state.session.answers[id] !== undefined && state.session.answers[id] !== "";
      const isFlagged = state.session.flagged.includes(id);

      let cls = "nav-q-btn";
      if (isCurrent) cls += " current";
      else if (isFlagged) cls += " flagged";
      else if (isAnswered) cls += " answered";

      return `<button type="button" class="${cls}" data-nav-idx="${i}" title="Question ${i + 1}">${i + 1}</button>`;
    }).join("");

    grid.querySelectorAll(".nav-q-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.session.currentIndex = parseInt(btn.getAttribute("data-nav-idx"), 10);
        saveSession();
        renderCurrentQuestion();
        setMobileNavOpen(false);
        if (window.innerWidth <= 960) window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function updateProgressUI() {
    const total = state.session.questionIds.length;
    const answered = state.session.questionIds.filter(
      (id) => state.session.answers[id] !== undefined && state.session.answers[id] !== ""
    ).length;
    const pct = Math.round((answered / total) * 100);
    $("topProgressText").textContent = `${answered} / ${total} Answered`;
    $("topProgressFill").style.width = `${pct}%`;
    $("navAnsweredSummary").textContent = `${answered} / ${total}`;
    const mobAns = $("mobileDockAnswered");
    if (mobAns) mobAns.textContent = `${answered}✓`;
    const mobBar = $("mobileTopProgressFill");
    if (mobBar) mobBar.style.width = `${pct}%`;
  }

  // =========================================================================
  // SUBMISSION & AUTO-GRADING ENGINE
  // =========================================================================
  function openSubmitModal() {
    setMobileNavOpen(false);
    const total = state.session.questionIds.length;
    const answered = state.session.questionIds.filter(
      (id) => state.session.answers[id] !== undefined && state.session.answers[id] !== ""
    ).length;
    const unanswered = total - answered;
    const flagged = state.session.flagged.length;

    $("submitModalMessage").textContent = unanswered > 0
      ? `You still have ${unanswered} unanswered question(s). Are you sure you want to submit and grade your exam now?`
      : "All questions answered! Confirm below to grade your exam and generate your official report.";

    $("submitModalStats").innerHTML = `
      <div class="m-stat"><strong>${answered}</strong><span>Answered</span></div>
      <div class="m-stat"><strong>${unanswered}</strong><span>Unanswered</span></div>
      <div class="m-stat"><strong>${flagged}</strong><span>Flagged</span></div>
    `;
    $("submitModal").classList.remove("hidden");
  }

  function closeSubmitModal() {
    $("submitModal").classList.add("hidden");
  }

  function normalizeInput(val) {
    return String(val || "").trim().toLowerCase().replace(/\s+/g, "");
  }

  function evaluateQuestion(q, studentVal) {
    const isUnanswered = studentVal === undefined || studentVal === null || String(studentVal).trim() === "";
    if (isUnanswered) return { status: "unanswered", earnedMarks: 0, isCorrect: false };

    let isCorrect = false;
    if (q.type === "mcq" || q.type === "tf") {
      isCorrect = studentVal === q.answer;
    } else if (q.type === "input") {
      const norm = normalizeInput(studentVal);
      isCorrect = q.acceptedAnswers.some((acc) => normalizeInput(acc) === norm);
    }

    return {
      status: isCorrect ? "correct" : "wrong",
      earnedMarks: isCorrect ? q.marks : 0,
      isCorrect
    };
  }

  function generateVerificationCode(student, earned, total, isoDate) {
    const seed = `${student.email}|${student.studentId}|${earned}|${total}|${isoDate}|MS2`;
    let hash = 5381;
    for (let i = 0; i < seed.length; i++) {
      hash = ((hash << 5) + hash) + seed.charCodeAt(i);
      hash = hash & 0xffffffff;
    }
    const hex = Math.abs(hash).toString(16).toUpperCase().padStart(6, "0").slice(0, 6);
    return `ALZ-DS-${hex}`;
  }

  function finalizeExamSubmission(autoSubmitted = false) {
    closeSubmitModal();
    stopTimer();
    setScratchpadOpen(false);

    const qs = getSessionQuestions();
    const submittedAt = new Date().toISOString();
    const elapsedSeconds = Math.max(1, state.session.totalDurationSeconds - state.session.remainingSeconds);

    let earnedMarks = 0, totalMarks = 0, correctCount = 0, wrongCount = 0, unansweredCount = 0;
    const chapterStatsMap = {};

    const items = qs.map((q) => {
      const studentVal = state.session.answers[q.id];
      const res = evaluateQuestion(q, studentVal);

      totalMarks += q.marks;
      earnedMarks += res.earnedMarks;
      if (res.status === "correct") correctCount++;
      else if (res.status === "wrong") wrongCount++;
      else unansweredCount++;

      if (!chapterStatsMap[q.chapter]) {
        const chObj = CHAPTERS.find((c) => c.id === q.chapter);
        chapterStatsMap[q.chapter] = {
          chapterId: q.chapter,
          code: chObj.code,
          title: chObj.title,
          pages: chObj.pages,
          studyTip: chObj.studyTip,
          color: chObj.color,
          earned: 0,
          total: 0,
          correct: 0,
          count: 0
        };
      }
      chapterStatsMap[q.chapter].earned += res.earnedMarks;
      chapterStatsMap[q.chapter].total += q.marks;
      chapterStatsMap[q.chapter].count += 1;
      if (res.isCorrect) chapterStatsMap[q.chapter].correct += 1;

      return {
        questionId: q.id,
        chapter: q.chapter,
        studentAnswer: studentVal !== undefined ? studentVal : null,
        status: res.status,
        earnedMarks: res.earnedMarks,
        maxMarks: q.marks
      };
    });

    const percent = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;
    const passed = percent >= CFG.passingScorePercent;
    const grade = computeLetterGrade(percent);
    const verificationCode = generateVerificationCode(state.session.student, earnedMarks, totalMarks, submittedAt);

    const report = {
      verificationCode,
      instructor: CFG.instructorName,
      course: CFG.courseName,
      student: { ...state.session.student },
      mode: state.session.mode,
      modeLabel: state.session.modeLabel,
      autoSubmitted,
      tabSwitches: state.session.tabSwitches || 0,
      startedAt: state.session.startedAt,
      submittedAt,
      elapsedSeconds,
      earnedMarks,
      totalMarks,
      percent,
      grade,
      passed,
      correctCount,
      wrongCount,
      unansweredCount,
      chapterStats: Object.values(chapterStatsMap).sort((a, b) => a.chapterId - b.chapterId),
      items
    };

    saveSubmissionRecord(report);
    setAttemptLock(report);
    localStorage.removeItem(STORAGE_ACTIVE_KEY);
    state.session = null;
    state.currentReport = report;
    checkSavedSession();
    updateAccessGateUI();

    renderReportView(report);
    showView("report");

    if (passed) {
      launchConfetti();
    }
    if (CFG.webhookUrl && CFG.webhookUrl.trim() !== "") {
      sendToWebhook(report);
    }
  }

  function computeLetterGrade(pct) {
    if (pct >= 90) return "A+ (Excellent)";
    if (pct >= 85) return "A (Very Good+)";
    if (pct >= 75) return "B+ (Very Good)";
    if (pct >= 65) return "B (Good)";
    if (pct >= 60) return "C (Pass)";
    return "F (Needs Revision)";
  }

  function saveSubmissionRecord(report) {
    const records = loadSubmissionRecords();
    if (!records.some((r) => r.verificationCode === report.verificationCode)) {
      records.unshift(report);
      localStorage.setItem(STORAGE_RECORDS_KEY, JSON.stringify(records));
    }
  }

  function loadSubmissionRecords() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_RECORDS_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }

  // =========================================================================
  // POST-EXAM REPORT & SMART STUDY ROADMAP
  // =========================================================================
  function renderReportView(report) {
    $("reportVerCode").textContent = report.verificationCode;
    $("reportTimestamp").textContent = new Date(report.submittedAt).toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    const sw = report.tabSwitches || 0;
    const intEl = $("reportIntegrityBadge");
    intEl.textContent = sw === 0 ? "Integrity: Clean Session (0 switches)" : `Integrity: ${sw} Tab Switch(es) Logged`;
    intEl.className = sw === 0 ? "ver-integrity" : "ver-integrity warn";

    $("repName").textContent = report.student.name;
    $("repEmail").textContent = report.student.email;
    $("repId").textContent = report.student.studentId || "—";
    $("repSection").textContent = report.student.section || "—";
    $("repMode").textContent = report.modeLabel;
    $("repDuration").textContent = formatDurationHuman(report.elapsedSeconds);

    $("repPercent").textContent = `${report.percent}%`;
    $("repScoreText").textContent = `${report.earnedMarks} / ${report.totalMarks}`;

    const gradeEl = $("repGradeBadge");
    gradeEl.textContent = `${report.passed ? "PASSED" : "NEEDS REVISION"} · ${report.grade}`;
    gradeEl.className = `grade-pill ${report.passed ? "grade-pass" : "grade-fail"}`;

    $("repCorrectCount").textContent = report.correctCount;
    $("repWrongCount").textContent = report.wrongCount;
    $("repUnansweredCount").textContent = report.unansweredCount;

    const circle = $("scoreRingCircle");
    const circumference = 2 * Math.PI * 58;
    circle.style.stroke = report.percent >= 75 ? "#10b981" : report.percent >= 60 ? "#f59e0b" : "#ef4444";
    circle.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
      circle.style.strokeDashoffset = circumference - (report.percent / 100) * circumference;
    });

    $("webhookStatusBadge").classList.add("hidden");
    $("deliveryFeedback").classList.add("hidden");

    // Enforce Single-Attempt Lock on Report Actions
    if (CFG.singleAttemptMode && !state.instructorUnlocked) {
      $("retakeExamBtn").classList.add("hidden");
      $("reportLockBadge").classList.remove("hidden");
    } else {
      $("retakeExamBtn").classList.remove("hidden");
      $("reportLockBadge").classList.add("hidden");
    }

    renderReportChapterBars(report);
    renderStudyRoadmap(report);

    const chSelect = $("reviewChapterFilter");
    chSelect.innerHTML = `<option value="all">All Chapters</option>` +
      report.chapterStats.map((c) => `<option value="${c.chapterId}">${c.code}: ${c.title}</option>`).join("");

    state.reviewFilterStatus = "all";
    state.reviewFilterChapter = "all";
    document.querySelectorAll("#reviewStatusFilters .pill").forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-filter") === "all");
    });

    renderReviewQuestions(report);
  }

  function renderReportChapterBars(report) {
    $("reportChapterBars").innerHTML = report.chapterStats.map((ch) => {
      const pct = ch.total > 0 ? Math.round((ch.earned / ch.total) * 100) : 0;
      const barColor = pct >= 80 ? "#10b981" : pct >= 60 ? "#f59e0b" : "#ef4444";
      const label = pct >= 80 ? "Mastered" : pct >= 60 ? "Satisfactory" : "Needs Review";
      return `
        <div class="ch-bar-row">
          <div class="ch-bar-head">
            <span class="ch-bar-title">${ch.code} — ${ch.title}</span>
            <span class="ch-bar-score">${ch.earned}/${ch.total} (${pct}%) · ${label}</span>
          </div>
          <div class="ch-track">
            <div class="ch-fill" style="width:${pct}%; background:${barColor}"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderStudyRoadmap(report) {
    const box = $("studyRoadmapContent");
    const enriched = report.chapterStats.map((c) => {
      const meta = CHAPTERS.find((x) => x.id === c.chapterId) || {};
      return {
        ...c,
        pages: c.pages || meta.pages || "",
        studyTip: c.studyTip || meta.studyTip || "",
        pct: c.total > 0 ? Math.round((c.earned / c.total) * 100) : 0
      };
    });

    const sorted = [...enriched].sort((a, b) => a.pct - b.pct);
    const weak = sorted.filter((c) => c.pct < 75);
    const strongest = sorted[sorted.length - 1];

    let html = "";
    if (weak.length === 0) {
      html += `
        <div class="study-tip-card strong">
          <div class="study-tip-head"><span>Outstanding Mastery Across All Chapters!</span><span>${report.percent}%</span></div>
          <div class="study-tip-body">You scored ≥ 75% across every module. Review any missed questions below to lock in a full 100% performance on exam day.</div>
        </div>
      `;
    } else {
      weak.slice(0, 3).forEach((ch) => {
        html += `
          <div class="study-tip-card priority">
            <div class="study-tip-head">
              <span>Priority Revision: ${ch.code} (${ch.pct}%)</span>
              <span class="study-tip-pages">${ch.pages}</span>
            </div>
            <div class="study-tip-body">${ch.studyTip}</div>
          </div>
        `;
      });
    }

    if (strongest && strongest.pct >= 75) {
      html += `
        <div class="study-tip-card strong">
          <div class="study-tip-head">
            <span>Strongest Module: ${strongest.code} (${strongest.pct}%)</span>
            <span class="study-tip-pages">${strongest.pages}</span>
          </div>
          <div class="study-tip-body">Solid command of <strong>${strongest.title}</strong>. Keep up this momentum!</div>
        </div>
      `;
    }

    box.innerHTML = html;
  }

  function renderReviewQuestions(report) {
    const list = $("reviewQuestionsList");
    const filtered = report.items.filter((item) => {
      const statusOk = state.reviewFilterStatus === "all" || item.status === state.reviewFilterStatus;
      const chOk = state.reviewFilterChapter === "all" || String(item.chapter) === String(state.reviewFilterChapter);
      return statusOk && chOk;
    });

    if (filtered.length === 0) {
      list.innerHTML = `<div class="card" style="text-align:center;color:var(--text-muted);padding:32px;">No questions match the selected filter.</div>`;
      return;
    }

    list.innerHTML = filtered.map((item) => {
      const q = ALL_QUESTIONS.find((x) => x.id === item.questionId);
      const ch = CHAPTERS.find((c) => c.id === q.chapter);
      const globalIdx = report.items.findIndex((x) => x.questionId === item.questionId) + 1;

      const statusLabel = item.status === "correct"
        ? `✔ Correct (+${item.earnedMarks}/${item.maxMarks})`
        : item.status === "wrong"
          ? `✖ Incorrect (0/${item.maxMarks})`
          : `— Unanswered (0/${item.maxMarks})`;

      const studentIcon = item.status === "correct" ? "✔" : item.status === "wrong" ? "✖" : "—";
      const studentBoxClass = item.status === "correct" ? "student-right" : item.status === "wrong" ? "student-wrong" : "student-empty";

      return `
        <article class="review-item is-${item.status}">
          <div class="review-item-head">
            <div class="q-badges">
              <span class="badge-num">Q${globalIdx}</span>
              <span class="badge-chapter" style="background:${ch.color}22;color:${ch.color}">${ch.shortTitle}</span>
              <span class="badge-diff diff-${q.difficulty}">${q.difficulty}</span>
              <span class="review-source-tag">${q.source}</span>
            </div>
            <span class="status-badge status-${item.status}">${statusLabel}</span>
          </div>

          <div class="review-question-box">
            <div class="review-q-label">Question</div>
            <div class="review-q-text">${q.question}</div>
          </div>
          ${q.code ? `<pre class="code-block">${escapeHtml(q.code)}</pre>` : ""}
          ${q.htmlExtra ? q.htmlExtra : ""}

          <div class="review-comparison">
            <div class="ans-box ${studentBoxClass}">
              <div class="ans-box-label"><span class="ans-icon">${studentIcon}</span> Your Answer</div>
              <div class="ans-box-body">${formatReadableAnswerRich(q, item.studentAnswer)}</div>
            </div>
            <div class="ans-box model-ans">
              <div class="ans-box-label"><span class="ans-icon">★</span> Correct Answer</div>
              <div class="ans-box-body">${formatCorrectAnswerRich(q)}</div>
            </div>
          </div>

          <div class="solution-box">
            <div class="solution-box-title">💡 Model Solution &amp; Step-by-Step Explanation</div>
            <div class="solution-box-body">${formatExplanationSteps(q.explanation)}</div>
          </div>
        </article>
      `;
    }).join("");
  }

  function formatReadableAnswerRich(q, val) {
    if (val === null || val === undefined || val === "") {
      return `<div class="ans-empty-text">Not Answered</div>`;
    }
    if (q.type === "mcq") {
      const letter = ["A", "B", "C", "D"][val];
      return `<div class="ans-choice-wrap"><span class="ans-letter-pill">${letter}</span><div class="ans-choice-content">${formatOptionContent(q.options[val])}</div></div>`;
    }
    if (q.type === "tf") {
      return `<div class="ans-single-val">${val === true ? "True" : "False"}</div>`;
    }
    return `<div class="ans-single-val mono">${escapeHtml(String(val))}</div>`;
  }

  function formatCorrectAnswerRich(q) {
    if (q.type === "mcq") {
      const letter = ["A", "B", "C", "D"][q.answer];
      return `<div class="ans-choice-wrap"><span class="ans-letter-pill ans-letter-model">${letter}</span><div class="ans-choice-content">${formatOptionContent(q.options[q.answer])}</div></div>`;
    }
    if (q.type === "tf") {
      return `<div class="ans-single-val">${q.answer === true ? "True" : "False"}</div>`;
    }
    return `<div class="ans-single-val mono">${escapeHtml(q.displayAnswer || q.acceptedAnswers[0])}</div>`;
  }

  // =========================================================================
  // CONFETTI CELEBRATION (LIGHTWEIGHT PURE CANVAS)
  // =========================================================================
  function launchConfetti() {
    const canvas = $("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#10b981", "#facc15", "#14b8a6", "#3b82f6", "#f59e0b"];
    const pieces = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 160,
      r: 4 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.4);
        ctx.restore();
      });
      frame++;
      if (frame < 130) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(step);
  }

  // =========================================================================
  // REPORT DELIVERY (WHATSAPP, EMAIL, WEBHOOK, JSON, COPY)
  // =========================================================================
  function buildPlainTextSummary(report) {
    const missedIds = report.items
      .map((it, idx) => (it.status !== "correct" ? `Q${idx + 1}` : null))
      .filter(Boolean);

    const chLines = report.chapterStats
      .map((c) => `• ${c.code}: ${c.earned}/${c.total} (${Math.round((c.earned / c.total) * 100)}%)`)
      .join("\n");

    const sw = report.tabSwitches || 0;

    return [
      `📘 AL-AZHAR DATA STRUCTURES EXAM REPORT`,
      `Instructor: ${report.instructor}`,
      `Verification Code: ${report.verificationCode}`,
      `Integrity: ${sw === 0 ? "Clean Session (0 tab switches)" : sw + " tab switch(es)"}`,
      `────────────────────────`,
      `Student: ${report.student.name}`,
      `Email: ${report.student.email}`,
      `ID / Section: ${report.student.studentId || "—"} | ${report.student.section || "—"}`,
      `Mode: ${report.modeLabel}`,
      `Time Taken: ${formatDurationHuman(report.elapsedSeconds)}`,
      `────────────────────────`,
      `FINAL SCORE: ${report.earnedMarks} / ${report.totalMarks} (${report.percent}%)`,
      `Grade: ${report.grade}`,
      `Correct: ${report.correctCount} | Wrong: ${report.wrongCount} | Unanswered: ${report.unansweredCount}`,
      `────────────────────────`,
      `Chapter Breakdown:`,
      chLines,
      `────────────────────────`,
      `Missed Questions: ${missedIds.length > 0 ? missedIds.join(", ") : "None (Perfect Score!)"}`,
      `Submitted: ${new Date(report.submittedAt).toLocaleString("en-GB")}`
    ].join("\n");
  }

  function showDeliveryFeedback(msg) {
    const el = $("deliveryFeedback");
    el.innerHTML = msg;
    el.classList.remove("hidden");
  }

  function handleSendWhatsApp() {
    if (!state.currentReport) return;
    const text = buildPlainTextSummary(state.currentReport);
    const phone = (CFG.instructorWhatsApp || "").replace(/[^0-9]/g, "");

    if (!phone) {
      copyToClipboard(text);
      showDeliveryFeedback(
        `<strong>Formatted Report Copied to Clipboard!</strong> Your instructor's WhatsApp number is not yet set in <code>js/config.js</code> (<code>instructorWhatsApp</code>). Paste this summary directly to <strong>${CFG.instructorName}</strong> on WhatsApp.`
      );
      showToast("Report copied to clipboard!", "success");
      return;
    }

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    showDeliveryFeedback(`WhatsApp report window opened for <strong>${CFG.instructorName}</strong>.`);
  }

  function handleSendEmail() {
    if (!state.currentReport) return;
    const r = state.currentReport;
    const idPart = r.student.studentId ? ` (${r.student.studentId})` : "";
    const subject = `[Data Structures Exam] ${r.student.name}${idPart} — ${r.earnedMarks}/${r.totalMarks} (${r.percent}%)`;
    window.location.href = `mailto:${encodeURIComponent(CFG.instructorEmail || "")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildPlainTextSummary(r))}`;
    showDeliveryFeedback("Email composer opened with your verified report summary.");
  }

  function handleDownloadJson() {
    if (!state.currentReport) return;
    const r = state.currentReport;
    const safeName = r.student.name.replace(/[^a-z0-9]/gi, "_").slice(0, 30);
    const safeId = r.student.studentId ? `_${r.student.studentId.replace(/[^a-z0-9]/gi, "_")}` : "";
    const filename = `DS_Exam_Report_${safeName}${safeId}_${r.verificationCode}.json`;
    triggerDownload(new Blob([JSON.stringify(r, null, 2)], { type: "application/json" }), filename);
    showDeliveryFeedback(`Downloaded <code>${filename}</code>. Send this file to <strong>${CFG.instructorName}</strong> for dashboard import.`);
  }

  function handleCopyText() {
    if (!state.currentReport) return;
    copyToClipboard(buildPlainTextSummary(state.currentReport));
    showDeliveryFeedback("Verified text report copied to clipboard!");
    showToast("Report summary copied!", "success");
  }

  async function sendToWebhook(report) {
    const badge = $("webhookStatusBadge");
    badge.classList.remove("hidden", "webhook-ok", "webhook-err");
    badge.textContent = "Syncing to instructor...";
    try {
      const response = await fetch(CFG.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(report)
      });
      if (!response.ok && response.type !== "opaque") throw new Error("HTTP " + response.status);
      badge.classList.add("webhook-ok");
      badge.textContent = "✔ Automatically Sent to Instructor";
    } catch (_) {
      badge.classList.add("webhook-err");
      badge.textContent = "⚠ Auto-sync unavailable — Use WhatsApp / Download JSON";
    }
  }

  // =========================================================================
  // INSTRUCTOR PORTAL
  // =========================================================================
  function openInstructorPortal() {
    showView("instructor");
    if (state.instructorUnlocked) {
      $("instructorPinGate").classList.add("hidden");
      $("instructorDashboardContent").classList.remove("hidden");
      renderInstructorDashboard();
    } else {
      $("instructorPinGate").classList.remove("hidden");
      $("instructorDashboardContent").classList.add("hidden");
      $("instructorPinInput").value = "";
      $("pinError").classList.add("hidden");
    }
  }

  function computePinHash(pin) {
    const s = "ALZ_MS_SALT_2026::" + String(pin);
    let h1 = 0x811c9dc5;
    let h2 = 5381;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 = ((h2 << 5) + h2) ^ c;
    }
    return ((h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0")).toUpperCase();
  }

  function unlockInstructor() {
    const entered = $("instructorPinInput").value.trim();
    const matchesHash = CFG.instructorPinHash && computePinHash(entered) === CFG.instructorPinHash;
    const matchesPlain = CFG.instructorPin && entered === String(CFG.instructorPin);
    if (matchesHash || matchesPlain) {
      state.instructorUnlocked = true;
      $("instructorPinGate").classList.add("hidden");
      $("instructorDashboardContent").classList.remove("hidden");
      renderInstructorDashboard();
      showToast("Instructor Portal unlocked.", "success");
    } else {
      showFormError($("pinError"), "Incorrect Instructor Password / PIN. Access denied.");
    }
  }

  function renderInstructorDashboard() {
    const waOk = Boolean((CFG.instructorWhatsApp || "").trim());
    const emailOk = Boolean((CFG.instructorEmail || "").trim());
    const webOk = Boolean((CFG.webhookUrl || "").trim());

    const sched = getScheduleState();
    const schedLabel = sched.status === "open_unscheduled"
      ? "Schedule: Always Open (Set Friday hours in js/config.js)"
      : `Schedule: ${sched.status.toUpperCase()} (${formatCairoDateTime(sched.openMs)} → ${formatCairoDateTime(sched.closeMs)})`;

    $("configStatusStrip").innerHTML = `
      <span class="cfg-pill ${waOk ? "ok" : "pending"}">WhatsApp: ${waOk ? "Connected (" + CFG.instructorWhatsApp + ")" : "Not Set (js/config.js)"}</span>
      <span class="cfg-pill ${emailOk ? "ok" : "pending"}">Email: ${emailOk ? CFG.instructorEmail : "Not Set"}</span>
      <span class="cfg-pill ${CFG.singleAttemptMode ? "ok" : "pending"}">Single-Attempt Lock: ${CFG.singleAttemptMode ? "Active (Strict)" : "Disabled"}</span>
      <span class="cfg-pill ${sched.status === "live" ? "ok" : "pending"}">${escapeHtml(schedLabel)}</span>
      <span class="cfg-pill ${webOk ? "ok" : "pending"}">Google Sheets Webhook: ${webOk ? "Active" : "Optional — See Setup Guide"}</span>
    `;

    const allRecords = loadSubmissionRecords();
    const query = ($("searchSubmissionsInput").value || "").trim().toLowerCase();
    const filtered = allRecords.filter((r) => {
      if (!query) return true;
      return (
        r.student.name.toLowerCase().includes(query) ||
        r.student.email.toLowerCase().includes(query) ||
        String(r.student.studentId).toLowerCase().includes(query) ||
        String(r.student.section).toLowerCase().includes(query) ||
        r.verificationCode.toLowerCase().includes(query)
      );
    });

    const count = allRecords.length;
    const avgPct = count ? Math.round(allRecords.reduce((a, r) => a + r.percent, 0) / count) : 0;
    const highest = count ? Math.max(...allRecords.map((r) => r.percent)) : 0;
    const passRate = count ? Math.round((allRecords.filter((r) => r.passed).length / count) * 100) : 0;

    $("instructorKpiGrid").innerHTML = `
      <div class="kpi-card"><div class="kpi-val">${count}</div><div class="kpi-lbl">Total Submissions</div></div>
      <div class="kpi-card"><div class="kpi-val">${avgPct}%</div><div class="kpi-lbl">Class Average</div></div>
      <div class="kpi-card"><div class="kpi-val">${highest}%</div><div class="kpi-lbl">Highest Score</div></div>
      <div class="kpi-card"><div class="kpi-val">${passRate}%</div><div class="kpi-lbl">Pass Rate (≥${CFG.passingScorePercent}%)</div></div>
    `;

    if (count > 0) {
      const chAgg = CHAPTERS.map((ch) => {
        let earned = 0, total = 0;
        allRecords.forEach((r) => {
          const found = (r.chapterStats || []).find((c) => c.chapterId === ch.id);
          if (found) { earned += found.earned; total += found.total; }
        });
        return { ...ch, pct: total > 0 ? Math.round((earned / total) * 100) : null };
      });
      $("classChapterAnalytics").innerHTML = `
        <div class="card" style="padding:14px 16px;background:var(--surface-soft);">
          <strong style="font-size:0.84rem;color:var(--text-heading);display:block;margin-bottom:8px;">Class Mastery Averages by Chapter</strong>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
            ${chAgg.map((c) => `
              <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px 10px;">
                <div style="font-size:0.74rem;font-weight:700;color:${c.color}">${c.shortTitle}</div>
                <div style="font-size:1.1rem;font-weight:800;color:var(--text-heading)">${c.pct !== null ? c.pct + "%" : "—"}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      $("classChapterAnalytics").innerHTML = "";
    }

    const tbody = $("submissionsTableBody");
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:26px;">No exam submissions found yet. Complete an exam or import student <code>.json</code> report files above.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((r) => {
      const sw = r.tabSwitches || 0;
      return `
        <tr>
          <td><strong>${escapeHtml(r.student.name)}</strong></td>
          <td>${escapeHtml(r.student.email)}</td>
          <td>${escapeHtml(r.student.studentId || "—")} · ${escapeHtml(r.student.section || "—")}</td>
          <td>${escapeHtml(r.modeLabel)}</td>
          <td><strong>${r.earnedMarks}/${r.totalMarks}</strong> (${r.percent}%)</td>
          <td><span class="status-badge ${sw === 0 ? "status-correct" : "status-wrong"}">${sw === 0 ? "Clean" : sw + " Sw"}</span></td>
          <td><code>${r.verificationCode}</code></td>
          <td>${new Date(r.submittedAt).toLocaleDateString("en-GB")}</td>
          <td><button class="btn btn-outline btn-sm" data-view-code="${r.verificationCode}">View</button></td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll("[data-view-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = allRecords.find((x) => x.verificationCode === btn.getAttribute("data-view-code"));
        if (target) {
          state.currentReport = target;
          renderReportView(target);
          showView("report");
        }
      });
    });
  }

  function handleImportJsonFiles(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    let imported = 0;

    Promise.all(
      files.map((file) => file.text().then((txt) => {
        try {
          const obj = JSON.parse(txt);
          if (obj && obj.verificationCode && obj.student && Array.isArray(obj.items)) {
            saveSubmissionRecord(obj);
            imported++;
          }
        } catch (_) {}
      }))
    ).then(() => {
      e.target.value = "";
      renderInstructorDashboard();
      showToast(`Imported ${imported} valid student report(s).`, "success");
    });
  }

  function exportAllToCsv() {
    const records = loadSubmissionRecords();
    if (!records.length) {
      showToast("No submissions available to export.", "warning");
      return;
    }
    const headers = [
      "VerificationCode", "FullName", "Email", "StudentID", "Section",
      "ExamMode", "Score", "TotalMarks", "Percentage", "Grade", "Status", "TabSwitches",
      "Correct", "Wrong", "Unanswered", "Ch1_Arrays_%", "Ch2_ArrayList_%", "Ch3_LinkedList_%", "Ch4_Stack_%", "Ch5_Queue_%", "Ch6_Set_%", "SubmittedAt"
    ];

    const rows = records.map((r) => {
      const getChPct = (id) => {
        const found = (r.chapterStats || []).find((c) => c.chapterId === id);
        return found && found.total > 0 ? Math.round((found.earned / found.total) * 100) + "%" : "";
      };
      return [
        r.verificationCode, r.student.name, r.student.email, r.student.studentId, r.student.section,
        r.modeLabel, r.earnedMarks, r.totalMarks, `${r.percent}%`, r.grade, r.passed ? "PASS" : "FAIL", r.tabSwitches || 0,
        r.correctCount, r.wrongCount, r.unansweredCount,
        getChPct(1), getChPct(2), getChPct(3), getChPct(4), getChPct(5), getChPct(6), r.submittedAt
      ].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",");
    });

    const csv = [headers.join(","), ...rows].join("\r\n");
    triggerDownload(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }), `AlAzhar_DataStructures_Results_${new Date().toISOString().slice(0, 10)}.csv`);
    showToast("Exported class results to CSV (Excel).", "success");
  }

  // =========================================================================
  // EVENTS & KEYBOARD SHORTCUTS
  // =========================================================================
  function bindEvents() {
    $("themeToggleBtn").addEventListener("click", toggleTheme);
    $("examThemeToggleBtn").addEventListener("click", toggleTheme);

    $("registrationForm").addEventListener("submit", handleRegistrationSubmit);
    $("resumeExamBtn").addEventListener("click", resumeSavedSession);
    $("discardSessionBtn").addEventListener("click", () => {
      if (confirm("Discard your saved in-progress exam?")) {
        localStorage.removeItem(STORAGE_ACTIVE_KEY);
        checkSavedSession();
      }
    });

    $("brandHomeBtn").addEventListener("click", () => {
      if (state.view === "exam") return;
      checkSavedSession();
      updateAccessGateUI();
      showView("landing");
    });

    $("viewLockedReportBtn").addEventListener("click", () => {
      const lock = getAttemptLock();
      if (!lock) return;
      const found = loadSubmissionRecords().find((r) => r.verificationCode === lock.verificationCode);
      if (found) {
        state.currentReport = found;
        renderReportView(found);
        showView("report");
      }
    });

    // Exam arena controls
    $("prevBtn").addEventListener("click", () => {
      if (state.session.currentIndex > 0) {
        state.session.currentIndex--;
        saveSession();
        renderCurrentQuestion();
        if (window.innerWidth <= 960) window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    $("nextBtn").addEventListener("click", () => {
      const last = state.session.questionIds.length - 1;
      if (state.session.currentIndex < last) {
        state.session.currentIndex++;
        saveSession();
        renderCurrentQuestion();
        if (window.innerWidth <= 960) window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        openSubmitModal();
      }
    });

    // Mobile Bottom Exam Dock & Slide-Up Navigator Sheet
    if ($("mobilePrevBtn")) {
      $("mobilePrevBtn").addEventListener("click", () => $("prevBtn").click());
    }
    if ($("mobileNextBtn")) {
      $("mobileNextBtn").addEventListener("click", () => $("nextBtn").click());
    }
    if ($("mobileNavToggleBtn")) {
      $("mobileNavToggleBtn").addEventListener("click", () => setMobileNavOpen(!state.mobileNavOpen));
    }
    if ($("mobileNavCloseBtn")) {
      $("mobileNavCloseBtn").addEventListener("click", () => setMobileNavOpen(false));
    }
    if ($("mobileNavBackdrop")) {
      $("mobileNavBackdrop").addEventListener("click", () => setMobileNavOpen(false));
    }

    $("clearAnswerBtn").addEventListener("click", clearCurrentAnswer);
    $("flagBtn").addEventListener("click", toggleCurrentFlag);
    $("jumpUnansweredBtn").addEventListener("click", jumpToNextUnanswered);
    $("topSubmitBtn").addEventListener("click", openSubmitModal);
    $("sidebarSubmitBtn").addEventListener("click", openSubmitModal);
    $("cancelSubmitBtn").addEventListener("click", closeSubmitModal);
    $("confirmSubmitBtn").addEventListener("click", () => finalizeExamSubmission(false));

    // Scratchpad
    $("toggleScratchpadBtn").addEventListener("click", () => setScratchpadOpen(!state.scratchpadOpen));
    $("closeScratchpadBtn").addEventListener("click", () => setScratchpadOpen(false));
    $("scratchpadTextarea").addEventListener("input", () => {
      if (state.session) {
        state.session.scratchpad = $("scratchpadTextarea").value;
        saveSession();
      }
    });
    $("clearScratchpadBtn").addEventListener("click", () => {
      $("scratchpadTextarea").value = "";
      if (state.session) {
        state.session.scratchpad = "";
        saveSession();
      }
    });

    // Integrity Monitor
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Report actions
    $("sendWhatsAppBtn").addEventListener("click", handleSendWhatsApp);
    $("sendEmailBtn").addEventListener("click", handleSendEmail);
    $("printReportBtn").addEventListener("click", () => window.print());
    $("downloadJsonBtn").addEventListener("click", handleDownloadJson);
    $("copyReportBtn").addEventListener("click", handleCopyText);
    $("retakeExamBtn").addEventListener("click", () => {
      checkSavedSession();
      showView("landing");
    });

    document.querySelectorAll("#reviewStatusFilters .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#reviewStatusFilters .pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        state.reviewFilterStatus = pill.getAttribute("data-filter");
        if (state.currentReport) renderReviewQuestions(state.currentReport);
      });
    });

    $("reviewChapterFilter").addEventListener("change", (e) => {
      state.reviewFilterChapter = e.target.value;
      if (state.currentReport) renderReviewQuestions(state.currentReport);
    });

    // Instructor Portal
    $("openInstructorBtn").addEventListener("click", openInstructorPortal);
    $("closeInstructorBtn").addEventListener("click", () => {
      checkSavedSession();
      updateAccessGateUI();
      showView("landing");
    });
    $("unlockInstructorBtn").addEventListener("click", unlockInstructor);
    $("instructorPinInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") unlockInstructor();
    });
    $("importJsonInput").addEventListener("change", handleImportJsonFiles);
    $("exportCsvBtn").addEventListener("click", exportAllToCsv);
    $("searchSubmissionsInput").addEventListener("input", renderInstructorDashboard);
    $("resetDeviceLockBtn").addEventListener("click", () => {
      if (confirm("Reset the single-attempt lock on THIS browser so you can test the exam again?")) {
        clearAttemptLock();
        updateAccessGateUI();
        showToast("Device single-attempt lock cleared for instructor testing.", "success");
      }
    });
    $("clearRecordsBtn").addEventListener("click", () => {
      if (confirm("Clear all locally stored submissions from this browser?")) {
        localStorage.removeItem(STORAGE_RECORDS_KEY);
        renderInstructorDashboard();
      }
    });

    // Rich Keyboard Shortcuts during Exam
    document.addEventListener("keydown", (e) => {
      if (state.view !== "exam" || !state.session) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Escape") {
        if (state.mobileNavOpen) { setMobileNavOpen(false); return; }
        if (state.scratchpadOpen) { setScratchpadOpen(false); return; }
        closeSubmitModal();
        return;
      }

      const key = e.key.toLowerCase();
      const q = getSessionQuestions()[state.session.currentIndex];

      if (e.key === "ArrowRight") { $("nextBtn").click(); return; }
      if (e.key === "ArrowLeft")  { $("prevBtn").click(); return; }
      if (key === "f")            { toggleCurrentFlag(); return; }
      if (key === "s")            { e.preventDefault(); setScratchpadOpen(!state.scratchpadOpen); return; }

      if (q && q.type === "mcq") {
        const idxMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
        if (idxMap[key] !== undefined && idxMap[key] < q.options.length) {
          recordAnswer(q.id, idxMap[key]);
          renderAnswerControl(q);
        }
      } else if (q && q.type === "tf") {
        if (key === "t") { recordAnswer(q.id, true); renderAnswerControl(q); }
        if (key === "f") { /* handled above for flag */ }
      }
    });
  }

  function formatDurationHuman(seconds) {
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, "&quot;");
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
