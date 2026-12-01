# Instructor Setup & Deployment Guide — Algorithms Examination Platform
**Instructor:** Eng. Mohamed Shosha  
**Institution:** Al-Azhar University — Faculty of Computers & Artificial Intelligence  
**Syllabus Coverage:** Chapters 1–5 (30 Curated Auto-Graded Questions · 60 Marks · 60 Minutes · Including Chapter 5: Greedy Algorithms)

---

## 1. Quick Start (Test Locally Right Now)
Simply double-click **`index.html`** in this folder to open the full examination platform directly in Chrome or Edge — no installation or build step required.

---

## 2. Configure Your WhatsApp Number, Email & PIN (`js/config.js`)
Open [`js/config.js`](js/config.js) and edit these fields:

```js
instructorWhatsApp: "2010XXXXXXXX",        // Your Egyptian WhatsApp number WITHOUT '+' or spaces
instructorEmail: "your.email@domain.com",  // Your email for the Email Report button
webhookUrl: "",                            // Optional Google Sheets auto-sync URL (see Section 3)
instructorPin: "2026"                      // PIN for the Instructor Portal dashboard
```

- Once **`instructorWhatsApp`** is filled in, every student who completes the exam clicks **"Send Report via WhatsApp"** and a clean, structured report (with Student Name, Email, ID, Section, Score, Chapter Breakdown, Missed Questions, and a tamper-evident **Verification Code**) opens ready to send directly to your WhatsApp!

---

## 3. (Recommended) Automatic Real-Time Logging to Google Sheets (100% Free)
If you want every student's score and chapter breakdown to **automatically appear in a Google Sheet** the instant they click **Submit Exam** (even without clicking WhatsApp):

1. Open [sheets.google.com](https://sheets.google.com) and create a new spreadsheet named **`Al-Azhar Algorithms Exam Results`**.
2. Click **Extensions → Apps Script**.
3. Delete any starter code and paste the script below:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp", "Verification Code", "Full Name", "Email", "Student ID", "Section",
      "Exam Mode", "Score", "Total", "Percent", "Grade", "Status",
      "Correct", "Wrong", "Unanswered",
      "Ch1 %", "Ch2 %", "Ch3 %", "Ch4 %", "Ch5 Greedy %", "Missed Questions"
    ]);
  }

  function chPct(id) {
    var list = data.chapterStats || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].chapterId === id && list[i].total > 0) {
        return Math.round((list[i].earned / list[i].total) * 100) + "%";
      }
    }
    return "";
  }

  var missed = [];
  (data.items || []).forEach(function(it, idx) {
    if (it.status !== "correct") missed.push("Q" + (idx + 1));
  });

  sheet.appendRow([
    new Date(),
    data.verificationCode,
    data.student.name,
    data.student.email,
    data.student.studentId,
    data.student.section,
    data.modeLabel,
    data.earnedMarks,
    data.totalMarks,
    data.percent + "%",
    data.grade,
    data.passed ? "PASS" : "FAIL",
    data.correctCount,
    data.wrongCount,
    data.unansweredCount,
    chPct(1), chPct(2), chPct(3), chPct(4), chPct(5),
    missed.join(", ")
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Click **Deploy → New deployment → Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Copy the generated **Web App URL** and paste it into `webhookUrl` in `js/config.js`.
6. Every student submission will now automatically log into your Google Sheet in real time!

---

## 4. Publishing the Website Live for Students (Free — 30 Seconds)
- **Option A — Netlify Drop (Fastest):** Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop the entire `Algorithms_Exam_Platform` folder. You instantly get a live `https://...netlify.app` link to share with your students!
- **Option B — GitHub Pages:** Push the `Algorithms_Exam_Platform` folder to a GitHub repository and enable **Settings → Pages → Main branch**.

---

## 5. Using the Built-in Instructor Portal
- Click **Instructor Portal** in the top navigation bar and enter your PIN (default: `2026`).
- View all stored submissions, **import multiple student `.json` reports** at once, inspect **class mastery averages across all 5 chapters**, open any student's full visual report, and export the entire roster to **CSV (Excel)**.
