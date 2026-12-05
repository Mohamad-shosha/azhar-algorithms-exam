<div align="center">

# 🎓 Al-Azhar Algorithms Examination Portal

**Official Interactive Assessment & Diagnostic Platform for _Design and Analysis of Algorithms_**  
Al-Azhar University — Faculty of Computers & Artificial Intelligence (CS / CE · Level 2)

[![Institution](https://img.shields.io/badge/Al--Azhar%20University-FCAI-0f3d3e?style=for-the-badge)](https://github.com/Mohamad-shosha/azhar-algorithms-exam)
[![Syllabus](https://img.shields.io/badge/Syllabus-Chapters%201%E2%80%935%20(30%20Qs%20%C2%B7%2060%20Marks)-c9a227?style=for-the-badge)](#syllabus-blueprint)
[![Stack](https://img.shields.io/badge/Zero--Build-HTML5%20%C2%B7%20CSS3%20%C2%B7%20Vanilla%20JS-0284c7?style=for-the-badge)](#project-structure)
[![Theme](https://img.shields.io/badge/Theme-Light%20%26%20Dark%20Mode-10b981?style=for-the-badge)](#key-features)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel%20Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)](#deployment)

</div>

---

## ✨ Overview

**Algorithms Exam Portal** is a production-ready, zero-dependency examination web platform engineered for **Al-Azhar University (FCAI)** students taking **Design and Analysis of Algorithms**.  
It integrates the **Doctor's Official Assignment (Parts A–G, Q1–Q15)**, **Student Practical Tasks (Sections 1–3, Lectures 1–5)**, and **Chapter 5: Greedy Algorithms** into an executive, timed examination arena with automated grading, chapter-level analytics, vector graph visualizations, and step-by-step model solutions.

> **Prepared & Supervised by:** **Eng. Mohamed Shosha** — Algorithms Instructor & Practical Coordinator

---

## 🚀 Key Features

| Category | Capabilities |
| :--- | :--- |
| **🎨 Executive Responsive UI** | Wide `1480px` desktop layout, zero-overflow mobile responsiveness, seamless **Light & Dark Mode** with instant pre-paint theme restoration, and Safari/iOS compatibility. |
| **⏱️ Tamper-Resistant Exam Engine** | Real **wall-clock countdown timer** (`expiresAtMs`) that cannot be paused by reloading or closing tabs, continuous browser auto-save, and automatic submission upon expiry. |
| **🔒 Access Control & Scheduling** | **Strict Single-Attempt Lock** (`localStorage` + `Cookie` + Student ID/Email tracking) preventing retakes after submission, plus a configurable **Scheduled Exam Window** with live `DD:HH:MM:SS` countdown. |
| **📊 Interactive Visual Questions** | Custom theme-aware **Vector SVG Graphs** (Prim's MST Graph 1 & 2, Dijkstra Figure 5.1), formatted code blocks, Fractional Knapsack & Activity Selection tables, and structured multi-line options. |
| **🛡️ Integrity & Productivity Tools** | Built-in **Academic Integrity Monitor** (logs tab switches onto the verified report) and a slide-over **Algorithm Trace Scratchpad** (`S` shortcut) for working out recurrences, GCD, and graph traces. |
| **📑 Instant Verified Report** | Unique verification code (`ALZ-MS-XXXXXX`), animated SVG score ring, chapter mastery bars, personalized **Smart Revision Roadmap**, step-by-step model solutions, printable A4 PDF, `.JSON` export, and one-click **WhatsApp / Email** submission. |
| **🔐 Instructor Control Center** | Password-protected dashboard (salted hash verification) featuring class KPIs, chapter mastery averages, batch `.JSON` report import, Excel-ready `.CSV` export, search filtering, and instructor device-lock reset. |

---

## 📚 Syllabus Blueprint

The comprehensive bank contains **30 curated questions (60 Marks)** across **5 Chapters** (`17` Multiple Choice · `2` True/False · `11` Trace & Numerical Input):

| Chapter | Core Topics Covered | Questions | Marks | Curriculum Sources |
| :---: | :--- | :---: | :---: | :--- |
| **Ch 1** | Growth Rates, RAM Foundations, Primality Scaling & Euclid's GCD | 5 | 10 | Doctor's Assignment Part A (`Q1–Q2`) · Student Task Part 1 & `Q16` |
| **Ch 2** | Asymptotic Bounds (`O, Ω, Θ`), Frequency Counting & Loop Analysis | 6 | 12 | Doctor's Assignment Parts B & D (`Q3–Q4, Q7–Q8`) · Student Task Part 2 |
| **Ch 3** | Basic & Nested Summations, Recursion Trees & Master Theorem | 6 | 12 | Doctor's Assignment Parts C & E (`Q5–Q6, Q9–Q10`) · Student Task Part 3 |
| **Ch 4** | Merge Sort, Binary Search, Selection Sort & Lomuto Partitioning | 5 | 10 | Doctor's Assignment Part F (`Q11–Q12`) · Student Task Part 4 (`Q17–Q19`) |
| **Ch 5** | Greedy Algorithms — Fractional Knapsack, Prim's MST, Activity Selection & Dijkstra | 8 | 16 | Doctor's Assignment Part G (`Q13–Q15`) · Textbook Ch 5 (`pp. 41–54`) |
| **Total** | **All 5 Chapters (Pass Mark: 60%)** | **30** | **60** | **18 Doctor's Assignment + 12 Practical Tasks & Textbook** |

### Examination Modes
- **Official Comprehensive Exam** — All 5 Chapters (`30 Qs · 60 Marks · 60 Min`)
- **Doctor's Official Assignment Exam** — Parts A–G (`18 Qs · 36 Marks · 40 Min`)
- **Single-Chapter Drills** — Focused practice for `Ch 1` through `Ch 5`

---

## ⌨️ Exam Arena Keyboard Shortcuts

| Key | Action |
| :---: | :--- |
| `A` `B` `C` `D` *(or `1`–`4`)* | Select MCQ option |
| `←` / `→` | Navigate to Previous / Next question |
| `F` | Flag / Unflag current question for review |
| `S` | Toggle the Algorithm Trace Scratchpad drawer |

---

## 🗂️ Project Structure

```text
azhar-algorithms-exam/
├── index.html                   # Single-page portal markup (Landing, Exam Arena, Report, Instructor Portal)
├── css/
│   └── styles.css               # Theme-aware Light/Dark design system, responsive grids & print PDF styles
├── js/
│   ├── config.js                # Exam duration, schedule window, single-attempt lock & delivery settings
│   ├── questions.js             # Curated 30-question bank, SVG graph diagrams & step-by-step solutions
│   └── app.js                   # Examination engine, wall-clock timer, grading, analytics & instructor dashboard
├── INSTRUCTOR_SETUP_GUIDE.md    # Optional Google Sheets webhook & deployment guide
└── README.md                    # Project documentation
```

---

## ⚙️ Instructor Configuration (`js/config.js`)

All exam behavior is controlled centrally in [`js/config.js`](./js/config.js) with zero build steps:

- `examDurationMinutes`: Default `60` minutes.
- `singleAttemptMode`: Enforces strict one-attempt lock after submission or timer expiry.
- `examSchedule`: Enable scheduled open/close windows (`openAt` / `closeAt` in ISO-8601 Cairo `+02:00` time) with automatic live countdown and mode locking.
- `instructorWhatsApp` / `instructorEmail` / `webhookUrl`: Direct student report delivery channels.
- `instructorPinHash`: Salted hash for unlocking the Instructor Portal without exposing raw credentials.

---

## 🛠️ Local Development & Deployment

### Run Locally
No installation, bundler, or Node dependencies required. Open `index.html` directly or serve via any static server:

```bash
# Option 1: Python built-in server
python -m http.server 8080

# Option 2: VS Code Live Server / npx serve
npx serve .
```

### Deploy on Vercel
1. Connect the GitHub repository [`Mohamad-shosha/azhar-algorithms-exam`](https://github.com/Mohamad-shosha/azhar-algorithms-exam) to **Vercel**.
2. Set Framework Preset to **Other** (zero build command, output directory `.`).
3. Every merge to `main` automatically deploys to production.

---

## 🌿 Development Branch History

| Branch | Milestone |
| :--- | :--- |
| `feat/initial-exam-platform` | Core examination portal, Light/Dark UI, Integrity Monitor & Instructor Portal |
| `feat/practical-tasks-ch1-ch4` | Aligned Ch 1–4 with Official Student Practical Tasks (`Q1–Q19`) + Ch 5 Greedy |
| `feat/answer-readability-ui` | Structured multi-line answer cards and step-by-step model solution blocks |
| `feat/doctor-assignment-integration` | Full integration of Doctor's Official Assignment (`Parts A–G, Q1–Q15`) + dedicated mode |
| `feat/responsive-ui-and-exam-lock` | Wide `1480px` responsive redesign, wall-clock 60-min timer & single-attempt/scheduled lock |
| `feat/optional-student-id-section` | Made Student ID & Section optional with graceful report fallbacks |
| `fix/safari-backdrop-filter` | Added Safari/iOS `-webkit-backdrop-filter` compatibility prefixes |
| `docs/professional-readme` | Comprehensive project documentation |

---

<div align="center">

**Prepared & Supervised by Eng. Mohamed Shosha**  
Al-Azhar University — Faculty of Computers & Artificial Intelligence

</div>
