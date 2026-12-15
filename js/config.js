/**
 * ============================================================================
 *  INSTRUCTOR CONFIGURATION — AL-AZHAR ALGORITHMS EXAM PLATFORM
 *  Supervised by: Eng. Mohamed Shosha
 * ============================================================================
 *  Edit the settings below to connect WhatsApp, Email, or Google Sheets
 *  automatic report delivery before uploading the platform online.
 */

window.EXAM_CONFIG = {
  // Unique Exam Session Namespace (Bump this whenever launching a new exam so previous exam locks NEVER block students!)
  examId: "ds_2026_up_to_set_v1",

  // Branding & Academic Metadata
  platformTitle: "Data Structures Exam Portal",
  courseName: "Data Structures (Java)",
  courseCode: "CS / CE — Level 2",
  institution: "Al-Azhar University — Faculty of Computers & Artificial Intelligence",
  instructorName: "Eng. Mohamed Shosha",
  instructorTitle: "Data Structures & Algorithms Instructor",
  syllabusLabel: "Modules 1–6 (Up to Set) · Official 30-Question Assessment",

  // Exam Rules (Official 30-Question Exam · 90 Minutes = 1.5 Hours)
  examDurationMinutes: 90,       // 90 Minutes (1.5 Hours — 3 min per question)
  passingScorePercent: 60,       // Minimum percentage to pass
  totalMarks: 60,                // 30 Questions × 2 Marks = 60 Marks
  allowPracticeByChapter: true,  // Allow Official Full Exam or Single-Module Practice (overridden if schedule locks mode)
  enableIntegrityMonitor: true,  // Track tab-switches during exam & include in instructor report

  // ==========================================================================
  //  SCHEDULED EXAM WINDOW & SINGLE-ATTEMPT LOCK
  // ==========================================================================
  singleAttemptMode: true,       // Strict 1 attempt per student per examId: locks exam after submission or 90-min expiry
  examSchedule: {
    enabled: false,              // Set to true when activating a fixed start/end exam window
    timezoneLabel: "Cairo Time (GMT+2)",
    // ISO-8601 Cairo timestamps (+02:00), e.g. "2026-12-18T20:00:00+02:00"
    openAt: "",
    closeAt: "",
    hardCloseExamAtEnd: true,    // Auto-submit active exam when closeAt is reached OR 90 min elapses (whichever first)
    lockToOfficialExamOnly: true // During scheduled window, lock examinees strictly to Official 30-Q Exam (90 Min)
  },

  // ==========================================================================
  //  INSTRUCTOR REPORT DELIVERY CHANNELS
  // ==========================================================================

  // 1. WhatsApp Delivery (International format WITHOUT '+' or spaces, e.g. "201012345678")
  instructorWhatsApp: "201070658742",

  // 2. Instructor Email (Used for the "Send via Email" button)
  instructorEmail: "mohamedshisha267@gmail.com",

  // 3. Automatic Cloud Submission Webhook (Google Apps Script Web App URL or Formspree)
  //    See INSTRUCTOR_SETUP_GUIDE.md for the 2-minute free Google Sheets setup.
  webhookUrl: "",

  // 4. Instructor Portal Password Hash (stored hashed so your raw password is not exposed in public JS)
  instructorPinHash: "23C6AD737AB1D91D",
  instructorPin: ""
};
