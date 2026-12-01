/**
 * ============================================================================
 *  INSTRUCTOR CONFIGURATION — AL-AZHAR ALGORITHMS EXAM PLATFORM
 *  Supervised by: Eng. Mohamed Shosha
 * ============================================================================
 *  Edit the settings below to connect WhatsApp, Email, or Google Sheets
 *  automatic report delivery before uploading the platform online.
 */

window.EXAM_CONFIG = {
  // Branding & Academic Metadata
  platformTitle: "Algorithms Exam Portal",
  courseName: "Design and Analysis of Algorithms",
  courseCode: "CS / CE — Level 2",
  institution: "Al-Azhar University — Faculty of Computers & Artificial Intelligence",
  instructorName: "Eng. Mohamed Shosha",
  instructorTitle: "Algorithms Instructor & Practical Exam Coordinator",
  syllabusLabel: "Chapters 1–5 · Official 30-Question Assessment",

  // Exam Rules (Official 30-Question Exam)
  examDurationMinutes: 60,       // 60 Minutes (2 min per question)
  passingScorePercent: 60,       // Minimum percentage to pass
  totalMarks: 60,                // 30 Questions × 2 Marks = 60 Marks
  allowPracticeByChapter: true,  // Allow Official Full Exam or Single-Chapter Practice
  enableIntegrityMonitor: true,  // Track tab-switches during exam & include in instructor report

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
