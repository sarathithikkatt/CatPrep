# 🎯 CatPrep (AptiPrep Elite Hub)

> **A local-first, offline-capable preparation workstation, multimodal AI question digitizer, and multi-exam study hub built for CAT, XAT, and GMAT Focus Edition aspirants.**

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![KaTeX](https://img.shields.io/badge/KaTeX-LaTeX_Math-005E5D?style=flat&logo=latex&logoColor=white)](https://katex.org/)
[![Firebase](https://img.shields.io/badge/Firebase-v13.4_Spark-FFCA28?style=flat&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Gemini](https://img.shields.io/badge/Gemini_AI-2.5_Flash-4285F4?style=flat&logo=google&logoColor=white)](https://ai.google.dev/)
[![Storage](https://img.shields.io/badge/Storage-LocalFirst_Offline-22c55e?style=flat)](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

---

## 📌 Table of Contents

- [What Is CatPrep?](#-what-is-catprep)
- [Core Philosophy: Why This App Exists](#-core-philosophy-why-this-app-exists)
- [Feature-to-Purpose Matrix](#-feature-to-purpose-matrix)
- [Features & Why Each Feature Is There](#-features--why-each-feature-is-there)
  - [1. Daily Tracker & Velocity Dashboard](#1-daily-tracker--velocity-dashboard)
  - [2. Unified Multi-Track Study Planner & R-E-S-T Weekly Engine](#2-unified-multi-track-study-planner--r-e-s-t-weekly-engine)
  - [3. Countdown Sprint Roadmaps & D-Day Protocols (3M • 1M • 1W)](#3-countdown-sprint-roadmaps--d-day-protocols-3m--1m--1w)
  - [4. Interactive Multi-Exam Syllabus, Cheatsheets & Curated Lectures](#4-interactive-multi-exam-syllabus-cheatsheets--curated-lectures)
  - [5. Question Practice Arena & 4-Tier Solutions](#5-question-practice-arena--4-tier-solutions)
  - [6. Multimodal AI Question Importer & Solver (Gemini 2.5 Flash)](#6-multimodal-ai-question-importer--solver-gemini-25-flash)
  - [7. Mistake & Revision Notebook with Blind Re-Test Engine](#7-mistake--revision-notebook-with-blind-re-test-engine)
  - [8. Mock Test Scorecards & "Panic Delta" Diagnostics](#8-mock-test-scorecards--panic-delta-diagnostics)
  - [9. Benchmark Cutoffs, Past Paper Repositories & Multi-Exam Switching](#9-benchmark-cutoffs-past-paper-repositories--multi-exam-switching)
  - [10. Local-First Sovereignty, JSON Portability & Optional Cloud Sync](#10-local-first-sovereignty-json-portability--optional-cloud-sync)
  - [11. Automated Visual Audit & Responsive Verification](#11-automated-visual-audit--responsive-verification)
- [Exam Blueprints & Built-In Curriculum Coverage](#-exam-blueprints--built-in-curriculum-coverage)
- [Tech Stack & Architecture](#-tech-stack--architecture)
- [Project Directory Structure](#-project-directory-structure)
- [Getting Started](#-getting-started)
- [Available Scripts & Deployment](#-available-scripts--deployment)
- [Further Strategy Guides](#-further-strategy-guides)

---

## 🌟 What Is CatPrep?

**CatPrep** (branded in the UI as **AptiPrep 99%ile / AptiPrep Elite Hub**) is a unified web workspace for competitive MBA entrance preparation—centered on India's **Common Admission Test (CAT)** and extensible across **XAT** and the **GMAT Focus Edition**.

Normally, a self-preparing aspirant's daily workflow fractures across 5–10 disconnected tools: YouTube playlists for lectures, spreadsheets for topic tracking, coaching portals for mocks, PDF archives for previous year questions (PYQs), WhatsApp/desktop folders for tricky mock screenshots, and paper notebooks for errors.

CatPrep consolidates all **8 core workflows** into one closed-loop browser application:

1. **Daily Tracker** — Daily question/time quotas, streak tracking, syllabus burndown, and exam countdown.
2. **Study Planner** — Structured 3-Month, 1-Month, and 1-Week execution tracks with deep-links plus a 7-day cyclical **R-E-S-T** schedule.
3. **Sprint Plans** — Tactical countdown blueprints (`3M • 1M • 1W`), interactive milestone checklists, and curated free portals.
4. **Syllabus & Weightage** — Hierarchical `Section → Module → Topic` progress tracker with cheatsheets, video masterclasses, and PYQ launchers.
5. **PYQs & Solutions** — Active practice workspace with authentic `+3 / -1 / 0` scoring, KaTeX math, 4-tier explanations, and Gemini screenshot OCR.
6. **Mistake Notebook** — Automatic error capture with root-cause tags, reflection notes, shortcut reminders, and hidden-answer re-testing.
7. **Mock Scorecards** — Multi-platform mock logger (`IMS SimCAT`, `TIME AIMCAT`, `CL PRIME`, `Cracku`) measuring **Capability Score** and **Panic Delta**.
8. **Resources** — Historical CAT score-vs-percentile reality checks, official past paper archives, educator guides, and exam schemas.

Everything runs **100% locally in your browser out of the box** (zero sign-up required, zero ads, zero paywalls). Optional integrations let you bring your own **Google Gemini API key** for screenshot OCR/solving and your own **Firebase Spark (free tier)** credentials for Google Sign-In and multi-device Cloud Firestore sync.

---

## 🧠 Core Philosophy: Why This App Exists

> **"CAT is an examination of question selection and accuracy, not syllabus completion."**

Every design decision in CatPrep is grounded in three realities of aptitude exams that conventional study trackers ignore:

1. **The 43–50% Raw Score Reality**: Unlike university exams where scoring well requires attempting 90%+ of the paper, a **99th percentile in CAT** historically requires roughly **82–95 net marks out of 198** (~28–34 net correct out of 66 questions). Over-attempting causes negative marking cascades.
2. **The Pareto 70/30 Distribution**: Roughly **70% of CAT Quantitative Aptitude questions** consistently come from **Arithmetic (~40%)** and **Algebra (~30%)**. Spending equal time on low-yield edge topics destroys return on study time.
3. **The Closed-Loop Feedback Cycle**: Watching a lecture is passive; solving a question without analyzing why you missed it repeats the same mistake on D-Day; taking timed mocks without separating *concept gaps* from *time pressure* leads to studying the wrong things.

```mermaid
flowchart LR
    A["1. Learn with ROI Priority\n(Syllabus Weightage, Cheatsheets & Lectures)"] --> B["2. Execute Daily Plan\n(Multi-Track / R-E-S-T Deep-Links)"]
    B --> C["3. Active Practice\n(PYQs, +3/-1/0 Scoring & 4-Tier Solutions)"]
    C --> D["4. Capture & Diagnose\n(Screenshot OCR & Root-Cause Tagging)"]
    D --> E["5. Prove Mastery\n(Blind Re-Test Mode in Mistake Notebook)"]
    E --> F["6. Audit Exam Temperament\n(Timed Mock vs. Capability Panic Delta)"]
    F --> A
```

---

## 🗺️ Feature-to-Purpose Matrix

| Feature | What It Does | Why It Exists (Problem Solved) |
| :--- | :--- | :--- |
| **Daily Tracker & Velocity** | Tracks daily Qs, study minutes (`+15m/+30m/+1h`), accuracy, streak, countdown & burndown forecast | Prevents false confidence from passive study and breaks intimidating months into daily habits |
| **Multi-Track & R-E-S-T Planner** | Switches between 90d / 30d / 7d horizon tracks (with task deep-links) and a 7-day R-E-S-T weekly schedule | Aligns daily effort with remaining runway and eliminates "where do I practice this?" friction |
| **Sprint Roadmaps (`3M/1M/1W`)** | Codifies exam strategies (ABC triage, 5-min DILR rule, mock freeze, D-1 rest) + milestone checklists | Stops late-stage panic, cramming new theory in the final month, and exam-hall ego traps |
| **Syllabus & Weightage Manager** | Organizes topics with weightage, difficulty, 1–5★ confidence, cheatsheets, YouTube links & PYQ badges | Forces Pareto prioritization and separates "watched video" from genuine topic mastery |
| **Practice & 4-Tier Solutions** | Interactive MCQ/TITA drills with KaTeX math and 4 solution tabs (Step, Shortcut, Concept, Traps) | Trains both conceptual derivation and sub-90-second exam shortcuts while exposing distractor lures |
| **Gemini 2.5 Flash Screenshot OCR** | Turns pasted mock screenshots (`Ctrl+V`) into structured KaTeX questions + 4-tier solutions | Saves hours of manual typing so tricky coaching mock questions don't rot in screenshot folders |
| **Mistake Notebook & Blind Re-Test** | Auto-collects wrong/bookmarked Qs, tags 5 root causes, saves notes & runs hidden-answer re-tests | Exposes systemic error patterns and replaces passive reading with active recall re-verification |
| **Mock Scorecards & Panic Delta** | Logs sectional marks across test series and computes `Capability Score − Timed Score` | Separates lack of knowledge from exam-hall time pressure and poor question selection |
| **Resources & Exam Switcher** | Displays score-vs-percentile cutoffs, past paper links, and switches CAT / XAT / GMAT Focus | Grounds attempt targets in real cutoffs and lets multi-exam candidates share one habit system |
| **Local-First + JSON + Firebase Sync** | Saves offline in `localStorage`, exports/imports JSON backups, and optionally syncs via Firebase | Guarantees zero vendor lock-in and offline reliability while supporting multi-device continuity |

---

## 🚀 Features & Why Each Feature Is There

### 1. Daily Tracker & Velocity Dashboard

**What it is:**
- **Exam Hero Banner & Live Countdown**: Displays active exam metadata (duration, total questions, 99%ile target score), consecutive-day study streak, and a live countdown to CAT 2026 (`Sun, Nov 29, 2026`).
- **Daily Metrics Grid**: Tracks **Questions Solved** against a customizable daily goal, **Study Time Invested** with 1-click quick-log buttons (`+15m`, `+30m`, `+1h`), and **Today's Accuracy %**, alongside an inline **Daily Target Editor**.
- **Active Plan Priority Widget**: Surfaces your current track (`Day X of Y`, completion %) and the **next uncompleted priority task** with a 1-click deep-link button directly on the dashboard.
- **Syllabus Burndown & Completion Forecast**: Shows overall and section-wise topic mastery progress bars alongside estimated remaining curriculum hours and days to completion at your current daily study pace.

**Why it is there:**
Working professionals and final-year students often abandon CAT prep mid-way because a 150+ hour syllabus feels amorphous and overwhelming. Converting long-term prep into concrete daily quotas, frictionless `+15m/+30m/+1h` time logging, and an explicit "next priority task" creates immediate daily accountability—while pairing **Questions Solved** with **Accuracy %** exposes mindless speed-solving early.

---

### 2. Unified Multi-Track Study Planner & R-E-S-T Weekly Engine

**What it is:**
- **Two Integrated Modes** inside the `Study Planner` tab:
  1. **Multi-Track Horizons** (`useStudyPlans` + `planCalculator`):
     - **3-Month Master Sprint (90 Days | 3.5–4 hrs/day weekdays, 7–8 hrs weekends)**: `40% Concept / 40% Practice / 20% Revision` across *Phase 1: Foundation & High-ROI Dominance*, *Phase 2: Authentic PYQ Sweep & Sectionals*, and *Phase 3: Strategy Convergence & Slot Lock*.
     - **1-Month Lockdown Sprint (30 Days | 5–6 hrs/day)**: `15% Concept / 50% Practice / 35% Revision` across *High-Weightage Sprint & Slot Simulation*, *Strategy Locking & Selection Discipline*, and *Taper Phase & Mock Freeze*.
     - **1-Week Countdown Protocol (7 Days | 3–4 hrs/day tapering to 0)**: `0% Concept / 30% Practice / 70% Revision` covering *D-7 Final Baseline Mock*, *Formulas & Logistics*, and *D-1 Absolute Study Shutdown + D-Day Execution*.
     - Includes an **editable start date** that dynamically computes `Day X of Y` and highlights the current phase, phase-level bulk completion toggles, track reset confirmation, and **cross-module deep-link actions** (`Practice QA →`, `Solve DILR →`, `View Cheatsheet →`, `Log Mock →`, `Open Notebook →`, `Reading Hub →`) that switch tabs and pre-apply topic filters automatically.
  2. **7-Day Cyclical R-E-S-T Weekly Planner** (`RestWeeklyView`):
     - A Monday–Sunday tactical template structured around four pillars—**R**evise (formulas, theory, mistakes), **E**nhance (topic drills & PYQs), **S**trategize (timed sprints, set selection, elimination), and **T**est & Analyze (full mocks, capability sessions, Panic Delta logging).
     - Supports filtering by Day, Pillar, or Section (`QA`, `DILR`, `VARC`, `Mock Test`, `Strategy / Review`), adding custom tasks with estimated minutes (`AddTaskModal`), marking entire days complete, clearing completed flags, or resetting to the default R-E-S-T blueprint.

**Why it is there:**
Preparation strategy must change dramatically depending on how much runway remains. Starting untouched syllabus chapters 25 days before CAT creates panic and displaces revision; taking full mocks 2 days before the exam risks shaking confidence right before D-Day. Meanwhile, static PDF timetables fail because learners spend mental energy deciding *where* to execute each item. Deep-linked tasks remove the gap between planning a drill and starting it.

---

### 3. Countdown Sprint Roadmaps & D-Day Protocols (`3M • 1M • 1W`)

**What it is:**
- Dedicated interactive strategy views (`ThreeMonthPlanView`, `OneMonthPlanView`, `OneWeekPlanView`) synthesizing execution playbooks into trackable milestone checklists persisted in `userData.sprintChecklist` (with `Mark All Done`, `Reset`, and live `%` progress bar).
- Codifies concrete operational rules:
  - **1:2 Mock Autopsy Protocol**: Dedicate 4 hours of untimed forensic review for every 2-hour mock.
  - **5-Minute DILR Set Selection Rule**: Spend minutes `0–5` scanning all DILR sets without writing formulas, rank difficulty 1–4, and lock the 2 cleanest sets.
  - **ABC Question Triage**: Round 1 (`<90s` sitters), Round 2 (`2–2.5m` solvable multi-step), Round 3 (boundary checks, zero-penalty TITA, or deliberate skip—no ego fights).
  - **D-7 to D-Day Countdown Protocol**: Official CAT on-screen calculator rehearsal, admit card & photo ID verification (`D-3`), clear exam pouch packing & social media blackout (`D-2`), complete cognitive switch-off (`D-1`), and the **Zero-Baggage Rule** between 40-minute sectional blocks on D-Day.
- Includes an **Internet Resources** sub-tab (`InternetResourcesView`) linking directly to curated free portals (`Rodha`, `Cracku`, `2IIM`, `Elites Grid`, `Takshzila`, `Bodhee Prep / Gejo Speaks`, `IIM Official Portal`, `Aeon Essays`).

**Why it is there:**
Most score collapses happen not because an aspirant lacked formulas, but because of **operational mistakes**: getting stuck for 7 minutes on one stubborn Quant problem ("ego trap"), picking the hardest DILR set first, burning out from late-night cramming on `D-1`, or letting a tough VARC block ruin focus during DILR. Turning these battle-tested exam heuristics into explicit, checkable protocols keeps execution disciplined under pressure.

---

### 4. Interactive Multi-Exam Syllabus, Cheatsheets & Curated Lectures

**What it is:**
- Structured 4-level hierarchy (`Section → Module → Topic → Subtopics`) searchable by topic title, formula concept, or subtopic, and filterable by section and completion status (`All`, `Mastered`, `In Progress`, `Not Started`).
- Every topic row displays:
  - **Historical Weightage** (e.g., `High (2-3 Qs)`) and **Difficulty** tags.
  - **1–5 Star Confidence Rating** and **4-State Status Selector** (`Not Started`, `In Progress`, `Mastered`, `Revision Due`).
  - **Live PYQ Count Badge** and 1-click **`Practice →`** button that jumps straight to `PYQs & Solutions` pre-filtered to that topic.
  - **Expandable Topic Details Drawer** containing a monospace **High-Yield Cheatsheet**, **Sub-modules checklist**, **Study Effort Hour Logger** (`+1 Hour` / `+2 Hours` vs. estimated hours), and **Curated Free YouTube Masterclasses** (with direct links to lectures by Ravi Prakash / Rodha, Raman Tiwari, Anastasis Shankar, Elites Grid, Gejo Speaks, and domain specialists).

**Why it is there:**
Generic syllabi list every topic equally, tempting learners to spend weeks on low-frequency topics while under-practicing core Arithmetic or Algebra. Embedding historical weightage and estimated hours enforces ROI discipline; pairing **1–5★ confidence** with **Revision Due** prevents the illusion of mastery after watching a single video; and co-locating formulas, lectures, and PYQ launchers inside one card stops endless browser-tab switching.

---

### 5. Question Practice Arena & 4-Tier Solutions

**What it is:**
- Built-in bank of **61 authentic-style questions** (40 CAT spanning 100% of CAT's 40 syllabus topics, 11 XAT, and 10 GMAT Focus) plus any custom or AI-transcribed questions you add.
- **5-Way Filtering**: Filter by Section, Difficulty (`Easy`, `Moderate`, `Challenging`), Attempt Status (`All`, `Unattempted`, `Solved Correct`, `Solved Incorrect`, `Bookmarked`), Year (`2020–2024`), and Topic (via Syllabus/Planner links).
- **Blind Active Mode & Authentic Scoring**: Answers stay hidden until submission. Supports both **MCQ** (4 options for CAT / 5 options for XAT) and **TITA (Type In The Answer)** inputs, grading with authentic CAT scoring indicators:
  - Correct: **`+3 Marks`** (triggers `canvas-confetti` celebration and updates daily accuracy/count)
  - Incorrect MCQ: **`-1 Mark Penalty`**
  - Incorrect TITA: **`0 Penalty — TITA Exempt`**
- **KaTeX Mathematical Typesetting** (`MathText`): Renders inline (`$...$`) and block (`$$...$$`) equations cleanly across prompts, options, and explanations.
- **4-Tier Solution Drawer** (`SolutionDrawer`): Every question unpacks into four structured tabs:
  1. **Step-by-Step Solution** — Full algebraic or logical derivation.
  2. **Exam Pro Shortcut** — Option elimination, boundary-value substitution (`x=0, 1`), parity/divisibility checks, or symmetry tricks.
  3. **Core Concept** — Fundamental theorem, identity, or axiom behind the problem.
  4. **Trap Alerts** — Exact reasons why common distractor options lure test-takers (unit switches, misread constraints, sign flips).
- Includes 1-click **Re-attempt Question** and **Bookmark to Mistake Notebook**.

**Why it is there:**
Passive solution reading teaches you how an author solved a problem in 4 minutes, not how to crack it yourself in 90 seconds—or when to spot a trap option and skip. Forcing blind submission before revealing the solution prevents hindsight bias ("I would have gotten that"), `+3 / -1 / 0` feedback trains risk calibration (aggressive attempts on penalty-free TITA, selective discipline on MCQs), and the 4-tier drawer systematically converts textbook knowledge into exam speed.

---

### 6. Multimodal AI Question Importer & Solver (Gemini 2.5 Flash)

**What it is:**
- Accessible via **`Add Custom / Screenshot`** inside `PYQs & Solutions`, `AddQuestionModal` lets you enter questions manually or import any question screenshot via **clipboard paste (`Ctrl+V`)**, **drag-and-drop**, or **file picker** (`PNG`, `JPEG`, `WebP`).
- Powered by Google's **`gemini-2.5-flash`** API (`src/utils/gemini.js`) using a **Bring-Your-Own-Key (BYOK)** model configured in **AI & Gemini OCR Settings** (Sparkles icon in header, stored strictly in `localStorage` under `CATPREP_GEMINI_API_KEY`, with built-in connection testing).
- Automatically transcribes image text and math symbols into KaTeX LaTeX, classifies `sectionId`, `topicId`, `topicName`, `difficulty`, and `type` (`MCQ` / `TITA`), extracts options and the answer key, and generates a complete **4-Tier Solution** (`coreConcept`, `stepByStep`, `shortcut`, `pitfalls`).

**Why it is there:**
Every serious aspirant takes dozens of coaching mocks (`IMS`, `TIME`, `CL`, `Cracku`) and captures screenshots of tough questions—which promptly disappear into `Downloads/` or messaging chats and are never re-tested. Re-typing geometry problems or complex algebraic fractions into LaTeX by hand creates too much friction. One-paste Vision OCR turns any external mock screenshot into a fully formatted, searchable, re-testable CatPrep card in seconds—with zero backend proxy or subscription cost.

---

### 7. Mistake & Revision Notebook with Blind Re-Test Engine

**What it is:**
- Automatically indexes the union of **incorrectly answered questions** and **bookmarked questions** into a dedicated revision workspace (`MistakeNotebook`).
- **5-Category Root-Cause Tagging** (`MISTAKE_REASONS`) plus `General Review`:
  - `Missing / Weak Concept`
  - `Calculation Slip`
  - `Misread Question Statement`
  - `Formula Forgotten`
  - `Time Pressure / Guess`
- Filter mistakes by root cause, write persistent **Personal Reflection Notes**, inspect **Pro Shortcut Reminders**, and launch **Active Inline Re-Test Mode** (which hides answers and solutions again, grades MCQ/TITA fresh, celebrates mastery with confetti, tracks `retestAttempts` count/status, and offers `Mark Mastered & Remove` or `Try Again`), or open the question directly in the Practice workspace.

**Why it is there:**
Most students keep an error log they never open again, or merely re-read old solutions. Simply knowing you got a question wrong doesn't tell you *what intervention* fixes it: losing marks to `Calculation Slip` or `Misread Question Statement` cannot be fixed by watching another 2-hour theory lecture. Root-cause tagging surfaces behavioral leaks, while **blind re-testing** forces genuine recall so you verify a mistake is truly eliminated before exam day.

---

### 8. Mock Test Scorecards & "Panic Delta" Diagnostics

**What it is:**
- Log full-length or sectional mocks across major coaching platforms (`IMS SimCAT`, `TIME AIMCAT`, `CL PRIME`, `Cracku Daily/Mock`, `Sectional Test`, `Other`).
- Section-wise entry for **VARC**, **DILR**, and **QA** capturing Attempted, Correct (`+3`), MCQ Wrong (`-1`), TITA Wrong (`0`), and **Untimed Capability Marks**, with live preview of net sectional scores, overall score (`/198`), overall accuracy %, and estimated CAT percentile tier (`99.5+ %ile` down to `< 80.0 %ile`).
- Computes **Panic Delta**:

$$\text{Panic Delta} = \max(0,\ \text{Total Untimed Capability Score} - \text{Total Timed Score})$$

**Why it is there:**
A raw mock score alone is dangerously misleading. Scoring `54/198` under a 120-minute clock feels like a knowledge crisis—until you re-solve skipped questions untimed and discover your **Capability Score** is `88/198`. That `34`-mark **Panic Delta** proves you already possess ~99th-percentile conceptual ability, and that your score is being eaten by time panic, poor set selection, or stubbornly fighting trap questions. Separating capability from composure prevents wasted panic-studying and targets the true bottleneck.

---

### 9. Benchmark Cutoffs, Past Paper Repositories & Multi-Exam Switching

**What it is:**
- **Exam Selector (`Header`)**: Switch target exams in one click (`CAT`, `XAT`, `GMAT Focus Edition`), immediately updating dashboard targets, syllabus schemas, and practice filters.
- **Resources Hub (`Resources`)**:
  - **Historical Score vs Percentile Reality Check (CAT 2020–2024)**: Exact raw score bands, net correct question targets, and section benchmarks for `99.5%`, `99.0%`, `95.0%`, and `90.0%` percentiles.
  - **Official Past Papers & Mentor Directory**: Direct links to `2IIM Question Bank`, `IIM Official CAT Portal`, `Cracku CAT Past Papers`, and curated guidance on `Elites Grid`, `Rodha`, `Bodhee Prep & Gejo Speaks`, and `Aeon Essays`.
  - **Multi-Exam Extensibility Blueprint**: Documents how `src/data/examsData.js` reuses shared Quant/Verbal foundations while plugging in exam-specific modules like XAT **Decision Making** and GMAT **Data Insights**.

**Why it is there:**
Because school and college exams condition students to chase 85–95% attempt rates, newcomers frequently blow up CAT mocks by guessing recklessly to "finish the paper." Seeing hard cutoff numbers (`~82–88 / 198` for 99%ile) calibrates realistic section targets. Meanwhile, most CAT aspirants also take XAT and GMAT in the same admission cycle; sharing one unified preparation system prevents splitting focus across separate apps.

---

### 10. Local-First Sovereignty, JSON Portability & Optional Cloud Sync

**What it is:**
- **Zero-Auth Guest Mode**: Persists all study logs, syllabus progress, question attempts, bookmarks, re-test history, custom/OCR questions, mock scorecards, sprint checklists, and study plans in browser `localStorage` (`CATPREP_USER_DATA_V1`, `catprep_study_plans_v1`, `CATPREP_GEMINI_API_KEY`).
- **1-Click JSON Export & Restore**: Download your entire profile as `catprep_backup_YYYY-MM-DD.json` or restore from a backup file on any browser.
- **Optional Firebase Spark Cloud Sync**: When `VITE_FIREBASE_*` environment variables are configured, enables **Google Sign-In** (`signInWithPopup`) and debounced (`1500ms`) bi-directional **Cloud Firestore** sync (`users/{uid}`)—automatically migrating local guest progress to Firestore on first login and displaying live sync status (`guest`, `saving`, `synced`, `error`) in the header. If Firebase isn't configured, clicking Sign In opens an interactive **Firebase Setup Guide Modal** with a copyable `.env.local` template.

**Why it is there:**
Cloud-only prep platforms lock your personal error logs behind logins or subscriptions and fail on flaky commutes; purely local apps risk losing months of progress if a browser cache is cleared or when switching between an office laptop and a home PC. Local-first storage + JSON portability + optional free-tier Firebase sync gives both instant offline privacy and seamless multi-device continuity.

---

### 11. Automated Visual Audit & Responsive Verification

**What it is:**
- Built-in headless browser visual audit script (`scripts/capture-audit-screenshots.js`) using `puppeteer-core` against local Edge/Chrome to capture all 8 views and planner tracks across **Desktop (`1440 × 900`)** and **Mobile (`390 × 844`)** into `./audit/pass-1/` and `./audit/pass-2/`, paired with a documented UX audit (`audit/ux-improvements.md`).

**Why it is there:**
Aspirants switch constantly between laptop study sessions and mobile revision during commutes. Automated dual-viewport screenshot verification ensures mobile tab bars, KaTeX math blocks, deep-link buttons, and dark-mode contrast badges remain clean and usable without horizontal overflow after every refactor.

---

## 📊 Exam Blueprints & Built-In Curriculum Coverage

Verified directly from `src/data/examsData.js` and `src/data/questionsData.js`:

| Exam | Sections | Modules | Syllabus Topics | Curated Lectures | Built-in Question Bank | Target / Duration |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **CAT** (Common Admission Test) | 3 (`QA`, `DILR`, `VARC`) | 10 | 40 | 80 (40/40 topics covered) | 40 (`30 MCQ`, `10 TITA`: 21 QA, 11 DILR, 8 VARC) | 66 Qs • 120 mins • ~88+ target (99%ile) |
| **XAT** (Xavier Aptitude Test) | 4 (`DM`, `VAL`, `QADI`, `GK`) | 12 | 21 | 18 (17/21 topics covered) | 11 (`11 MCQ`: 3 DM, 2 VAL, 3 QADI, 3 GK) | 95 Qs • 210 mins • ~45+ target (99%ile) |
| **GMAT** (Focus Edition) | 3 (`QR`, `VR`, `DI`) | 9 | 17 | 17 (17/17 topics covered) | 10 (`10 MCQ`: 2 QR, 3 VR, 5 DI) | 64 Qs • 135 mins • ~705+ target (99%ile) |
| **Total Built-In** | **10** | **31** | **78** | **115** | **61** (+ unlimited custom/AI OCR Qs) | — |

> [!NOTE]
> The **Mock Scorecards** calculator (`src/components/mocks/LogMockModal.jsx` and `mocksHelper.js`) is specifically modeled on the CAT marking scheme (`+3` correct, `-1` MCQ wrong, `0` TITA wrong, `/198` total) and CAT raw score-to-percentile bands.

---

## 🛠️ Tech Stack & Architecture

- **Frontend Framework**: React `19.3` + Vite `8.3` (`base: './'` for root or subpath static hosting)
- **Styling**: Tailwind CSS `v4.3` (`@tailwindcss/vite`, light/dark mode styling)
- **Mathematical Typography**: KaTeX `0.19` (`katex/dist/katex.min.css` + custom `MathText` tokenizer for `$...$` and `$$...$$`)
- **Icons & Feedback**: Lucide React `1.75` + `canvas-confetti` `1.9`
- **Optional Cloud Auth & Sync**: Firebase `13.4` (Google Auth + Cloud Firestore)
- **Optional Multimodal AI**: Google Gemini REST API (`gemini-2.5-flash`)
- **Tooling & QA**: Oxlint `1.90` (`oxlint`), Prettier `3.10`, Puppeteer-Core `25.18`

---

## 📁 Project Directory Structure

```text
CatPrep/
├── .github/workflows/
│   └── deploy.yml                  # Automated GitHub Pages CI/CD build & deploy
├── audit/
│   ├── ux-improvements.md          # Pass 1 visual/UX audit findings & fixes
│   ├── pass-1/                     # 18 baseline screenshots (Desktop 1440×900 & Mobile 390×844)
│   └── pass-2/                     # 18 post-fix verified screenshots
├── public/                         # Favicon & static SVG icons
├── scripts/
│   └── capture-audit-screenshots.js# Puppeteer-Core dual-viewport audit script
├── src/
│   ├── assets/                     # Static template assets
│   ├── components/
│   │   ├── common/                 # Reusable UI primitives (Badge, Button, Card, EmptyState, Modal, ProgressBar)
│   │   ├── dashboard/              # Daily metrics cards, target editor, hero countdown, burndown & velocity
│   │   ├── features/
│   │   │   ├── dashboard/          # ActivePlanWidget (live plan summary & next priority task)
│   │   │   └── planner/            # Unified StudyPlanner, TrackSelector, ProgressBanner, PhaseCard, TaskRow, RestWeeklyView
│   │   ├── firebase/               # EnvTemplateBlock & SetupStepItem for Firebase onboarding
│   │   ├── header/                 # BrandLogo, ExamSelector, QuickStatsBar, DataActions, GoogleSignInButton, UserProfileDropdown, NavigationTabs
│   │   ├── mocks/                  # MockScorecardHeader, PanicDeltaInsightCard, SectionScoreCard, MockReportCard, LogMockModal, mocksHelper
│   │   ├── notebook/               # NotebookHeader, NotebookQuestionCard/Header, InlineRetestArea, MistakeReflectionNotes, NotebookSolutionViewer, notebookConstants
│   │   ├── planner/                # R-E-S-T weekly subcomponents (DayScheduleCard, PillarFilterCards, PlannerControls, PlannerHeaderBanner, PlannerTaskItem, AddTaskModal, plannerConstants)
│   │   ├── practice/               # PracticeFiltersHeader, QuestionCard, QuestionOptions, QuestionTitaInput, QuestionActionFooter, SolutionDrawer, AddQuestionModal, ScreenshotDropzone, GeminiAutoSolveSection
│   │   ├── resources/              # ResourcesHeader, ScorePercentileTable, PastPapersRepository, VideoMasterclassesList, ExamExtensibilityCards
│   │   ├── roadmaps/               # SprintPlansView, ThreeMonthPlanView, OneMonthPlanView, OneWeekPlanView, InternetResourcesView, SprintMilestoneChecklist, sprintPlansData
│   │   ├── settings/               # ApiKeyForm & FeatureExplainer for Gemini BYOK settings
│   │   ├── syllabus/               # SyllabusHeader, SectionTabs, StatusFilterPills, ModuleCard, TopicRow, TopicDetailsDrawer, CuratedVideoItem, syllabusHelpers
│   │   ├── DashboardTracker.jsx    # Daily Tracker coordinator view
│   │   ├── FirebaseSetupModal.jsx  # Firebase Spark setup walkthrough modal
│   │   ├── Header.jsx              # Sticky navigation shell coordinator
│   │   ├── MathText.jsx            # KaTeX inline & block LaTeX parser
│   │   ├── MistakeNotebook.jsx     # Mistake Notebook & Re-Test coordinator view
│   │   ├── MockScorecard.jsx       # Mock Scorecards coordinator view
│   │   ├── QuestionPractice.jsx    # Practice & Solutions coordinator view
│   │   ├── ResourcesGuide.jsx      # Resources coordinator view
│   │   ├── SettingsModal.jsx       # Gemini AI settings modal
│   │   ├── StudyPlanner.jsx        # Compatibility wrapper re-exporting features/planner/StudyPlanner
│   │   └── SyllabusManager.jsx     # Syllabus & Weightage coordinator view
│   ├── context/
│   │   └── AuthContext.jsx         # Firebase Google OAuth state & sync status
│   ├── data/
│   │   ├── examsData.js            # CAT, XAT & GMAT Focus syllabi, cheatsheets & lecture links
│   │   ├── questionsData.js        # 61 built-in questions with 4-tier KaTeX solutions
│   │   └── studyPlansData.js       # 3-Month, 1-Month & 1-Week track schemas with deep-links
│   ├── hooks/
│   │   └── useStudyPlans.js        # Study plan state hook (catprep_study_plans_v1)
│   ├── services/
│   │   ├── planCalculator.js       # Pure day-index, phase & completion % calculations
│   │   └── storageService.js       # LocalStorage persistence & JSON backup/restore engine
│   ├── utils/
│   │   ├── cloudSync.js            # Immediate & debounced Cloud Firestore sync
│   │   ├── firebase.js             # Conditional Firebase app, Auth & Firestore setup
│   │   ├── gemini.js               # Gemini 2.5 Flash Vision OCR & 4-tier solution generator
│   │   └── storage.js              # Re-export of services/storageService.js
│   ├── App.jsx                     # Root state, 8-tab routing, deep-link & sync orchestration
│   ├── index.css                   # Tailwind CSS v4 entry & scrollbar styling
│   └── main.jsx                    # React root with KaTeX CSS & AuthProvider
├── .env.example                    # Optional Firebase environment template
├── CAT_PREP_GUIDE.md               # Strategic CAT framework & syllabus weightage blueprint
├── CAT_SPRINT_PLANS.md             # 3M / 1M / 1W countdown sprint guide
├── Plan.md                         # Refactoring, multi-track planner & visual audit plan
├── Requirement.md                  # Product requirements specification
├── netlify.toml                    # Netlify SPA build & redirect config
├── vercel.json                     # Vercel build config
├── vite.config.js                  # Vite + React + Tailwind v4 config
└── package.json                    # Dependencies and scripts
```

---

## 💻 Getting Started

### Prerequisites

- **Node.js** `20.19+` or `22.12+` recommended (verified with Node `v20.x`)
- `npm` (included with Node.js)

### Installation & Local Development

```bash
git clone https://github.com/sarathithikkatt/CatPrep.git
cd CatPrep
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. CatPrep works immediately in **Local / Guest mode** with zero environment configuration.

### Optional Configuration

#### 1. Google Gemini AI (Screenshot OCR & 4-Tier Auto-Solver)
1. Generate a free API key in [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Click the **Sparkles (`✨`)** icon in CatPrep's top header.
3. Paste your key, click **Test Key** to verify connectivity against `gemini-2.5-flash`, and click **Save Settings**. Your key stays strictly in your browser's `localStorage`.

#### 2. Firebase Spark (Optional Google Sign-In & Multi-Device Sync)
1. Copy the template file:
   ```bash
   cp .env.example .env.local
   ```
2. Create a free Firebase project in [Firebase Console](https://console.firebase.google.com/), enable **Authentication → Google** and **Cloud Firestore**, register a Web App, and populate `.env.local`:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id_here
   ```
   *(If you click **Sign In** before configuring `.env.local`, CatPrep opens an in-app setup guide with a 1-click copyable template.)*

---

## 📜 Available Scripts & Deployment

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR. |
| `npm run build` | Bundle production assets into `dist/`. |
| `npm run preview` | Serve the `dist/` production build locally (port `4173` by default). |
| `npm run lint` | Run Oxlint across the codebase. |
| `npm run format` | Format `src/**/*.{js,jsx,css,json}` with Prettier. |
| `npm run format:check` | Check Prettier formatting without modifying files. |
| `npm run audit:screenshots` | Run `scripts/capture-audit-screenshots.js` (requires built `dist/` and local Chrome or Edge on Windows paths configured in the script). |

### Deployment Targets

Deployment configurations are already included for static hosting:
- **GitHub Pages**: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds with Node 22 and deploys `./dist` on pushes to `main`.
- **Vercel**: [`vercel.json`](vercel.json) runs `npm run build` and serves `dist`.
- **Netlify**: [`netlify.toml`](netlify.toml) runs `npm run build`, publishes `dist`, and rewrites `/*` to `/index.html`.

---

## 📚 Further Strategy Guides

- **[CAT Master Preparation Blueprint (`CAT_PREP_GUIDE.md`)](CAT_PREP_GUIDE.md)** — Exam structure, QA Pareto breakdown, DILR/VARC taxonomy, 3-tier problem-solving model, and multi-exam schema design.
- **[CAT Sprint Plans (`CAT_SPRINT_PLANS.md`)](CAT_SPRINT_PLANS.md)** — Full 3-Month (400h), 1-Month Lockdown, and D-7 to D-Day operational playbooks.
- **[Requirements Specification (`Requirement.md`)](Requirement.md)** — Functional and non-functional requirements matrix.
- **[Master Execution Plan (`Plan.md`)](Plan.md)** — Multi-track planner spec, refactoring blueprint, and visual audit workflow.

---

<p align="center">
  <b>Built for CAT, XAT, and GMAT Focus aspirants. Selection & Accuracy &gt; Blind Completion.</b>
</p>
