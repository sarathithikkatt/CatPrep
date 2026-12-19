# 🎯 CatPrep (AptiPrep Elite Hub)

> **A local-first, offline-installable PWA preparation workstation, multimodal AI question digitizer, timed exam simulator, and multi-exam study hub built for CAT, XAT, and GMAT Focus Edition aspirants.**

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Dexie IndexedDB](https://img.shields.io/badge/IndexedDB-Dexie_4.4-00897B?style=flat)](https://dexie.org/)
[![Offline PWA](https://img.shields.io/badge/PWA-Offline_Workbox-5A0FC8?style=flat&logo=pwa&logoColor=white)](https://vite-pwa-org.netlify.app/)
[![KaTeX](https://img.shields.io/badge/KaTeX-LaTeX_Math-005E5D?style=flat&logo=latex&logoColor=white)](https://katex.org/)
[![Firebase](https://img.shields.io/badge/Firebase-v13.4_Spark-FFCA28?style=flat&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Gemini](https://img.shields.io/badge/Gemini_AI-2.5_Flash-4285F4?style=flat&logo=google&logoColor=white)](https://ai.google.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-4.1_Tested-6E9F18?style=flat&logo=vitest&logoColor=white)](https://vitest.dev/)

---

## 📌 Table of Contents

- [What Is CatPrep?](#-what-is-catprep)
- [Core Philosophy: Why This App Exists](#-core-philosophy-why-this-app-exists)
- [Feature-to-Purpose Matrix](#-feature-to-purpose-matrix)
- [Features & Why Each Feature Is There](#-features--why-each-feature-is-there)
  - [1. Daily Tracker, Configurable Countdowns & Pacing Telemetry](#1-daily-tracker-configurable-countdowns--pacing-telemetry)
  - [2. Unified Multi-Track Study Planner & R-E-S-T Weekly Engine](#2-unified-multi-track-study-planner--r-e-s-t-weekly-engine)
  - [3. Countdown Sprint Roadmaps & D-Day Protocols (3M • 1M • 1W)](#3-countdown-sprint-roadmaps--d-day-protocols-3m--1m--1w)
  - [4. Interactive Multi-Exam Syllabus, Cheatsheets, Lectures & 5-Min Flashcards](#4-interactive-multi-exam-syllabus-cheatsheets-lectures--5-min-flashcards)
  - [5. Question Practice Arena, Split-Pane Sets, Timed Simulator & CAT Calculator](#5-question-practice-arena-split-pane-sets-timed-simulator--cat-calculator)
  - [6. Multimodal AI Question Importer & Canvas Diagram Cropper (Gemini 2.5 Flash)](#6-multimodal-ai-question-importer--canvas-diagram-cropper-gemini-25-flash)
  - [7. Mistake & Revision Notebook with SRS Scheduler, Root-Cause Chart & AI Coach](#7-mistake--revision-notebook-with-srs-scheduler-root-cause-chart--ai-coach)
  - [8. Schema-Driven Multi-Exam Mock Scorecards, Trendlines & Panic Delta](#8-schema-driven-multi-exam-mock-scorecards-trendlines--panic-delta)
  - [9. Benchmark Cutoffs, Past Paper Repositories & Multi-Exam Switching](#9-benchmark-cutoffs-past-paper-repositories--multi-exam-switching)
  - [10. Hybrid IndexedDB Sovereignty, v2 Backups, Offline PWA & Domain Cloud Sync](#10-hybrid-indexeddb-sovereignty-v2-backups-offline-pwa--domain-cloud-sync)
  - [11. Automated Testing, Full E2E Suite & Visual Audit Passes](#11-automated-testing-full-e2e-suite--visual-audit-passes)
- [Exam Blueprints & Built-In Curriculum Coverage](#-exam-blueprints--built-in-curriculum-coverage)
- [Tech Stack & Architecture](#-tech-stack--architecture)
- [Project Directory Structure](#-project-directory-structure)
- [Current Limitations & Next-Phase Planning](#-current-limitations--next-phase-planning)
- [Getting Started](#-getting-started)
- [Available Scripts & Deployment](#-available-scripts--deployment)
- [Documentation & Strategy Guides](#-documentation--strategy-guides)

---

## 🌟 What Is CatPrep?

**CatPrep** (branded in the UI as **AptiPrep 99%ile / AptiPrep Elite Hub**) is a unified, offline-installable Progressive Web App for competitive MBA entrance preparation—centered on India's **Common Admission Test (CAT)** and extensible across **XAT** and the **GMAT Focus Edition**.

Normally, a self-preparing aspirant's daily workflow fractures across 5–10 disconnected tools: YouTube playlists for lectures, spreadsheets for topic tracking, coaching portals for mocks, PDF archives for previous year questions (PYQs), WhatsApp/desktop folders for tricky mock screenshots, and paper notebooks for errors.

CatPrep consolidates all **8 core workflows** into one closed-loop browser application:

1. **Daily Tracker** — Daily question/time quotas, streak tracking, configurable per-exam countdowns, SRS due mistake alerts, section-wise ABC pacing telemetry, and syllabus burndown.
2. **Study Planner** — Structured 3-Month, 1-Month, and 1-Week execution tracks with deep-links plus a 7-day cyclical **R-E-S-T** schedule.
3. **Sprint Plans** — Tactical countdown blueprints (`3M • 1M • 1W`), interactive milestone checklists, and curated free portals.
4. **Syllabus & Weightage** — Hierarchical `Section → Module → Topic` progress tracker with cheatsheets, video masterclasses, PYQ launchers, and **5-Min Formula Flashcards**.
5. **PYQs & Solutions** — Active practice workspace featuring **split-pane RC/DILR/DM/MSR sets**, built-in **SVG Geometry & DI diagrams**, **3-step Socratic Hint Mode**, per-question **ABC triage stopwatch**, **mouse-only CAT calculator**, **Full-Length & Timed Mock Simulator** (120m CAT / 210m XAT / 135m GMAT Focus + TCS iON palette), keyboard shortcuts, KaTeX math, 4-tier explanations, and Gemini screenshot OCR with **WebP diagram cropping**.
6. **Mistake Notebook** — Automatic error capture with root-cause distribution chart, **3d → 7d → 21d Spaced Repetition (SRS)** blind re-tests, reflection notes, **1-click `To Flashcard`**, **`.ics` reminder export**, and **AI Mistake Pattern Coach**.
7. **Mock Scorecards** — Schema-driven multi-exam mock logger (**CAT** `/198`, **XAT** `/75` with skip penalty, **GMAT Focus** `205–805`) with **Capability Score**, **Panic Delta**, editable post-mock autopsies, and SVG trendline charts.
8. **Resources** — Multi-exam benchmarks (**CAT**, **XAT**, **GMAT Focus**) with historical score-vs-percentile cutoffs, official past paper archives, educator guides, and exam schemas.

Everything runs **100% locally in your browser out of the box** via hybrid `localStorage` + **IndexedDB (`CatPrepDB` via Dexie)** and an offline **Workbox PWA service worker** (zero sign-up required, zero ads, zero paywalls). Optional integrations let you bring your own **Google Gemini API key** for screenshot OCR/solving and mistake coaching, and your own **Firebase Spark (free tier)** credentials for Google Sign-In and domain-safe multi-device Cloud Firestore sync.

---

## 🧠 Core Philosophy: Why This App Exists

> **"CAT is an examination of question selection and accuracy, not syllabus completion."**

Every design decision in CatPrep is grounded in three realities of aptitude exams that conventional study trackers ignore:

1. **The 43–50% Raw Score Reality**: Unlike university exams where scoring well requires attempting 90%+ of the paper, a **99th percentile in CAT** historically requires roughly **82–95 net marks out of 198** (~28–34 net correct out of 66 questions). Over-attempting causes negative marking cascades.
2. **The Pareto 70/30 Distribution**: Roughly **70% of CAT Quantitative Aptitude questions** consistently come from **Arithmetic (~40%)** and **Algebra (~30%)**. Spending equal time on low-yield edge topics destroys return on study time.
3. **The Closed-Loop Feedback Cycle**: Watching a lecture is passive; solving a question without tracking time-per-question misses ABC triage discipline; analyzing mistakes once without spaced re-testing lets traps return on D-Day; and taking timed mocks without separating *concept gaps* from *time pressure* leads to studying the wrong things.

```mermaid
flowchart LR
    A["1. Learn with ROI Priority\n(Syllabus Weightage, Flashcards & Lectures)"] --> B["2. Execute Daily Plan\n(Multi-Track / R-E-S-T Deep-Links)"]
    B --> C["3. Active & Timed Practice\n(Split-Pane Sets, ABC Timer & TCS iON Simulator)"]
    C --> D["4. Capture & Diagnose\n(OCR + WebP Diagram Crop, Root-Cause Chart & AI Coach)"]
    D --> E["5. Prove Mastery via SRS\n(3d → 7d → 21d Blind Re-Tests in Mistake Notebook)"]
    E --> F["6. Audit Exam Temperament\n(Multi-Exam Mocks, Trendlines & Panic Delta)"]
    F --> A
```

---

## 🗺️ Feature-to-Purpose Matrix

| Feature | What It Does | Why It Exists (Problem Solved) |
| :--- | :--- | :--- |
| **Daily Tracker & Pacing Telemetry** | Tracks daily Qs, study minutes (`+15m/+30m/+1h`), accuracy, streak, custom exam countdowns, SRS due alerts & section ABC timing | Prevents false confidence from passive study and flags sections where slow guesses burn clock time |
| **Multi-Track & R-E-S-T Planner** | Switches between 90d / 30d / 7d horizon tracks (with task deep-links) and a 7-day R-E-S-T weekly schedule | Aligns daily effort with remaining runway and eliminates "where do I practice this?" friction |
| **Sprint Roadmaps (`3M/1M/1W`)** | Codifies exam strategies (ABC triage, 5-min DILR rule, mock freeze, D-1 rest) + milestone checklists | Stops late-stage panic, cramming new theory in the final month, and exam-hall ego traps |
| **Syllabus & 5-Min Flashcards** | Organizes topics with weightage, difficulty, 1–5★ confidence, cheatsheets, lectures & flip-card recall deck | Forces Pareto prioritization and enables rapid 5-minute formula recall before drills |
| **Split-Pane Practice, Calc & Simulator** | Interactive MCQ/TITA drills, sticky RC/DILR set panes, ABC stopwatch, mouse-only CAT calc & TCS iON mini-mocks | Replicates real exam-day split layouts, on-screen calculator friction, and timed set selection |
| **Gemini OCR & Diagram Cropper** | Pastes screenshots (`Ctrl+V`), crops Geometry/DILR figures to `<100KB` WebP in IndexedDB & auto-solves in KaTeX | Saves hours of typing and preserves crisp figures so mock errors don't rot in download folders |
| **Mistake Notebook, SRS & AI Coach** | Schedules `3d → 7d → 21d` blind re-tests, plots root-cause breakdown & generates a 3-point AI weekly plan | Surfaces systemic error habits and verifies long-term retention under blind active recall |
| **Multi-Exam Scorecards & Trendlines** | Schema-driven CAT/XAT/GMAT Focus scorer + SVG Timed vs. Capability trendline chart | Separates knowledge deficits from time panic across all target management tests |
| **Hybrid IndexedDB + PWA + Cloud Sync** | Migrates heavy records/diagrams to Dexie IndexedDB, exports v2 JSON, installs as offline PWA & syncs per domain | Guarantees offline resilience without `localStorage` 5MB limits or cross-device sync conflicts |

---

## 🚀 Features & Why Each Feature Is There

### 1. Daily Tracker, Configurable Countdowns & Pacing Telemetry

**What it is:**
- **Exam Hero Banner & Configurable Countdown (`ExamHeroBanner.jsx`)**: Displays active exam metadata (duration, total questions, 99%ile target score), consecutive-day study streak, and a live countdown (`Days` & `Hrs`) with an inline pencil editor to customize your target exam date per exam (`CAT` default `2027-11-28`, `XAT` default `2027-01-03`, `GMAT` default `2027-06-15`).
- **SRS Blind Re-Test Quick-Launch Alert**: Whenever mistakes are due under the `3d → 7d → 21d` spaced repetition scheduler, surfaces an amber alert banner (`N Mistakes Due for Blind Re-Test`) with a 1-click **`Review Due Mistakes →`** button deep-linking straight to the `Due Today` filter in `Mistake Notebook`.
- **Daily Metrics Grid**: Tracks **Questions Solved** against a customizable daily goal, **Study Time Invested** with 1-click quick-log buttons (`+15m`, `+30m`, `+1h`), **Today's Accuracy %**, and the trailing 16-week **Study Consistency Heatmap (`ActivityHeatmapCard.jsx`)**, alongside an inline **Daily Target Editor**.
- **Active Plan Priority Widget**: Surfaces your current track (`Day X of Y`, completion %) and the **next uncompleted priority task** with a 1-click deep-link button directly on the dashboard.
- **Section Pacing & ABC Triage Telemetry (`SectionTimingCard.jsx`)**: Computes average time spent per question per section—split into **Correct** vs. **Incorrect** averages—and badges them with **ABC Triage** indicators (`<90s` A-List Pace, `90–150s` B-List Caution, `>150s` Skip Alert).
- **Syllabus Burndown & Completion Forecast**: Shows overall and section-wise topic mastery progress bars alongside estimated remaining curriculum hours and days to completion at your current daily study pace.

**Why it is there:**
Working professionals and final-year students often abandon CAT prep mid-way because a 150+ hour syllabus feels amorphous and overwhelming. Pairing daily quotas and an explicit next priority task with **Section Pacing Telemetry** ensures you catch behavioral leaks early—such as spending 3+ minutes on incorrect QA problems instead of triaging and skipping.

---

### 2. Unified Multi-Track Study Planner & R-E-S-T Weekly Engine

**What it is:**
- **Two Integrated Modes** inside the `Study Planner` tab:
  1. **Multi-Track Horizons** (`useStudyPlans` + `planCalculator`, `38` interactive tasks across `9` phases):
     - **3-Month Master Sprint (90 Days | 3.5–4 hrs/day weekdays, 7–8 hrs weekends, 18 tasks)**: `40% Concept / 40% Practice / 20% Revision` across *Phase 1: Foundation & High-ROI Dominance*, *Phase 2: Authentic PYQ Sweep & Sectionals*, and *Phase 3: Strategy Convergence & Slot Lock*.
     - **1-Month Lockdown Sprint (30 Days | 5–6 hrs/day, 12 tasks)**: `15% Concept / 50% Practice / 35% Revision` across *High-Weightage Sprint & Slot Simulation*, *Strategy Locking & Selection Discipline*, and *Taper Phase & Mock Freeze*.
     - **1-Week Countdown Protocol (7 Days | 3–4 hrs/day tapering to 0, 8 tasks)**: `0% Concept / 30% Practice / 70% Revision` covering *D-7 Final Baseline Mock*, *Formulas & Logistics*, and *D-1 Absolute Study Shutdown + D-Day Execution*.
     - Includes an **editable start date** that dynamically computes `Day X of Y` and highlights the current phase, phase-level bulk completion toggles, track reset confirmation, and **cross-module deep-link actions** (`Practice QA →`, `Solve DILR →`, `View Cheatsheet →`, `Log Mock →`, `Open Notebook →`, `Reading Hub →`) that switch tabs and pre-apply topic filters automatically.
  2. **7-Day Cyclical R-E-S-T Weekly Planner** (`RestWeeklyView`, `26` pre-loaded weekly tasks):
     - A Monday–Sunday tactical template structured around four pillars—**R**evise (formulas, theory, mistakes), **E**nhance (topic drills & PYQs), **S**trategize (timed sprints, set selection, elimination), and **T**est & Analyze (full mocks, capability sessions, Panic Delta logging).
     - Supports filtering by Day, Pillar, or Section (`QA`, `DILR`, `VARC`, `Mock Test`, `Strategy / Review`), adding custom tasks with estimated minutes (`AddTaskModal`), **AI Adaptive Plan** telemetry coaching (`generateAdaptiveScheduleAdvice`), **`.ics` Calendar Export**, marking entire days complete, clearing completed flags, or resetting to the default R-E-S-T blueprint.

**Why it is there:**
Preparation strategy must change dramatically depending on how much runway remains. Starting untouched syllabus chapters 25 days before CAT creates panic and displaces revision; taking full mocks 2 days before the exam risks shaking confidence right before D-Day. Deep-linked tasks remove the friction between planning a drill and starting it.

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
Most score collapses happen not because an aspirant lacked formulas, but because of **operational mistakes**: getting stuck for 7 minutes on one stubborn Quant problem ("ego trap"), picking the hardest DILR set first, burning out from late-night cramming on `D-1`, or letting a tough VARC block ruin focus during DILR.

---

### 4. Interactive Multi-Exam Syllabus, Cheatsheets, Lectures & 5-Min Flashcards

**What it is:**
- Structured 4-level hierarchy (`Section → Module → Topic → Subtopics`) searchable by topic title, formula concept, or subtopic, and filterable by section and completion status (`All`, `Mastered`, `In Progress`, `Not Started`).
- Every topic row displays:
  - **Historical Weightage** (e.g., `High (2-3 Qs)`) and **Difficulty** tags.
  - **1–5 Star Confidence Rating** and **4-State Status Selector** (`Not Started`, `In Progress`, `Mastered`, `Revision Due`).
  - **Live PYQ Count Badge** and 1-click **`Practice →`** button that jumps straight to `PYQs & Solutions` pre-filtered to that topic.
  - **Expandable Topic Details Drawer** containing a monospace **High-Yield Cheatsheet**, **Sub-modules checklist**, **Study Effort Hour Logger** (`+1 Hour` / `+2 Hours` vs. estimated hours), and **Curated Free YouTube Masterclasses** (with direct links to lectures by Ravi Prakash / Rodha, Raman Tiwari, Anastasis Shankar, Elites Grid, Gejo Speaks, and domain specialists).
- **5-Min Formula & Cheatsheet Flashcards (`FlashcardModal.jsx`)**:
  - Launched directly from the Syllabus header (`5-Min Flashcards`).
  - Builds an active-recall deck from topic `keyConcepts`, `subtopics`, and **personal custom / mistake-converted flashcards** (`userData.customFlashcards`), filterable by exam section, **`Revision / In-Progress Only`**, and **`Custom Only`**, with an inline `Add Card` creator.
  - Tap cards to flip between the topic prompt and the formula/shortcut cheatsheet, then self-grade with **`Needs Revision`** (tags topic as `revision`) or **`Got It`** (marks topic `completed`).
- **Topic Accuracy & Pacing Matrix (`TopicAccuracyCard.jsx`)**:
  - Ranks practiced topics weakest-accuracy first with Solved count, accuracy badge, average solve time, and 1-click **`Practice →`** launch links.

**Why it is there:**
Generic syllabi list every topic equally, tempting learners to spend weeks on low-frequency topics while under-practicing core Arithmetic or Algebra. Embedding historical weightage enforces ROI discipline; pairing **1–5★ confidence** with **Revision Due** and **5-Min Flashcards** turns passive formula reading into active recall during 5-minute study breaks.

---

### 5. Question Practice Arena, Split-Pane Sets, Timed Simulator & CAT Calculator

**What it is:**
- **Expanded Built-In Bank of 98 Questions (`100%` Topic Parity)**: `52` CAT (`40/40` topics), `25` XAT (`21/21` topics), and `21` GMAT Focus (`17/17` topics)—plus built-in **SVG Geometry & DI visuals (`QuestionDiagram.jsx`)** and unlimited custom or AI-transcribed questions.
- **Split-Pane Set Workspace (`SetSplitView.jsx`)**:
  - Groups multi-question RC, DILR, XAT Decision Making, and GMAT Multi-Source Reasoning sets (`6` built-in sets: `4` CAT 4-Q sets, `1` XAT 4-Q DM case, `1` GMAT 3-Q MSR case) into a side-by-side workspace on desktop: a sticky scrollable left pane (passage markdown, formatted data tables, or WebP diagrams) paired with a `Q1..QN` status stepper and active `QuestionCard` on the right.
  - On mobile (`< md`), collapses cleanly into an expandable **`View Passage / Data`** drawer at the top of the set.
- **Progressive 3-Step Socratic Hint Mode (`getSocraticHint`)**:
  - Available pre-submission on every question (`Socratic Hint (1/3)`) to surface conceptual framing, trap warnings, and opening setups without revealing answers—powered by Gemini `2.5-flash` when configured or deterministic offline hints otherwise.
- **Per-Question Live ABC Triage Stopwatch (`useQuestionTimer.js`)**:
  - Auto-starts on the active unsubmitted question, pauses automatically when the browser tab becomes hidden (`visibilitychange`), stops upon submission, and persists `timeSpentSec` into attempt telemetry.
  - Displays live color-coded triage pills (`<90s` Green A-List, `90–150s` Amber B-List, `>150s` Red Skip Alert).
- **Mouse-Only TCS iON CAT On-Screen Calculator (`CatCalculatorModal.jsx`)**:
  - Draggable floating calculator toggled from Practice or inside the Simulator.
  - Intentionally blocks keyboard digit/operator entry (`onKeyDown` suppresses keys except `Escape` to close) so you build real exam-day mouse-click speed across `MC/MR/MS/M+/M-`, `←`, `CE`, `C`, `+/-`, `√`, `%`, and `1/x`.
- **Full-Length & Timed Exam Simulator (`TimedDrillMode.jsx`)**:
  - Full-screen simulator with mini-drills (`10 Qs / 20 mins`, `2 Sets / 20 mins`), **`40-min Sectional Simulator`** (with section and topic selectors), and **Locked Full-Length Exam Simulations** (**120m CAT** `3×40m`, **210m XAT** 4 sections w/ skip penalty, **135m GMAT Focus** `3×45m` w/ `205–805` scaled estimate), plus `Sequential`, `Unattempted First`, and `Shuffled` pool builders preserving atomic `groupId` sets.
  - Features a live countdown header, split-pane set passages, integrated CAT Calculator, and a **TCS iON 5-State Question Palette** (`Answered`, `Not Answered`, `Marked`, `Ans & Marked`, `Not Visited`) with `Mark for Review & Next`, `Clear Response`, and `Save & Next`.
  - Computes net score, accuracy, and per-question time in the post-drill scorecard, syncs results directly into `dailyLogs` and `questionAttempts`, and provides 1-click **`Bookmark N Mistakes to Notebook`**.
- **5-Way Filtering, Keyboard Shortcuts & 4-Tier Solutions**:
  - Filter by Section, Difficulty (`Easy`, `Moderate`, `Challenging`), Attempt Status (`All`, `Unattempted`, `Solved Correct`, `Solved Incorrect`, `Bookmarked`), Year (`2020–2024`), and Topic.
  - Keyboard shortcuts: `1–5` (pick MCQ option), `Enter` (submit), `B` (bookmark), `S` (show/hide 4-tier solution drawer), and `← / →` (navigate questions).
  - Blind submission grades with authentic `+3 Marks` (with `canvas-confetti`), `-1 Mark Penalty` (MCQ), or `0 Penalty — TITA Exempt`, and unpacks KaTeX-formatted **Step-by-Step**, **Exam Pro Shortcut**, **Core Concept**, and **Trap Alerts**.

**Why it is there:**
Real CAT DILR and RC questions require reading a passage or data table continuously while stepping across 4 linked questions—scrolling up and down on a single card breaks concentration. Similarly, standard OS calculators let you type with a numpad, giving false speed confidence for CAT's mouse-only TCS iON interface. Bringing split-pane layouts, the mouse-only calculator, ABC triage stopwatches, and the TCS iON palette into daily drills closes the gap between practice and D-Day execution.

---

### 6. Multimodal AI Question Importer & Canvas Diagram Cropper (Gemini 2.5 Flash)

**What it is:**
- Accessible via **`Add Custom / Screenshot`** inside `PYQs & Solutions`, `AddQuestionModal` lets you enter questions manually or import any question screenshot via **clipboard paste (`Ctrl+V`)**, **drag-and-drop**, or **file picker** (`PNG`, `JPEG`, `WebP`).
- **Interactive HTML5 Canvas Diagram Cropper (`ScreenshotDropzone.jsx`)**:
  - Click **`Crop Diagram`** on any pasted screenshot to drag a selection box over Geometry figures, Venn diagrams, or DILR charts.
  - Automatically crops and compresses the figure to a **`<100KB` WebP `Blob`** (`exportCroppedWebP`) stored in IndexedDB (`mediaBlobs`) and rendered lazily via Object URLs (`useMediaBlobUrl`) across Practice, Split-Pane sets, and Mistake Notebook cards.
- Powered by Google's **`gemini-2.5-flash`** API (`src/utils/gemini.js`) using a **Bring-Your-Own-Key (BYOK)** model configured in **AI & Gemini OCR Settings** (Sparkles icon in header, stored strictly in `localStorage` under `CATPREP_GEMINI_API_KEY`, with built-in connection testing).
- Automatically transcribes image text and math symbols into KaTeX LaTeX, classifies `sectionId`, `topicId`, `topicName`, `difficulty`, and `type` (`MCQ` / `TITA`), extracts options and the answer key, and generates a complete **4-Tier Solution** (`coreConcept`, `stepByStep`, `shortcut`, `pitfalls`).

**Why it is there:**
Every serious aspirant takes dozens of coaching mocks (`IMS`, `TIME`, `CL`, `Cracku`) and captures screenshots of tough Geometry or DILR questions. Plain OCR loses visual Geometry diagrams, while storing raw multi-megabyte PNG data URLs blows past `localStorage`'s 5MB quota. Cropping diagrams to `<100KB` WebP blobs inside IndexedDB alongside Gemini KaTeX transcription preserves both crisp figures and snappy performance.

---

### 7. Mistake & Revision Notebook with SRS Scheduler, Root-Cause Chart & AI Coach

**What it is:**
- Automatically indexes the union of **incorrectly answered questions** and **bookmarked questions** into a dedicated revision workspace (`MistakeNotebook`).
- **4-Stage Spaced Repetition Scheduler (`srsScheduler.js`)**:
  - Blind re-tests advance mistakes along a structured **`3d → 7d → 21d → Mastered`** ladder:
    - `Stage 0` → Correct → `Stage 1` (`+3 days`)
    - `Stage 1` → Correct → `Stage 2` (`+7 days`)
    - `Stage 2` → Correct → `Stage 3` (`+21 days`)
    - `Stage 3` → Correct → **`Mastered`** (`Stage 4`, removed from due queue)
    - **Any Incorrect Re-Test** → Resets to `Stage 0` (`+1 day`)
  - Displays live SRS status badges (`Due Today • Stage X/3`, `Reset Stage 0 • Due Today`, `Stage X/3 • Next YYYY-MM-DD`, `Mastered (Nx)`) and adds a **`Due Today (N)`** filter chip.
- **Interactive Root-Cause Distribution Chart (`RootCauseChart.jsx`)**:
  - Horizontal stacked bar + clickable legend chips visualizing errors across the 5 root causes (`Missing / Weak Concept`, `Calculation Slip`, `Misread Question Statement`, `Formula Forgotten`, `Time Pressure / Guess`) plus `General Review`. Clicking any bar segment or chip toggles the mistake filter.
- **AI Mistake Pattern Coach (`diagnoseMistakePatterns` in `gemini.js`)**:
  - Click **`Diagnose My Weaknesses`** to batch up to 20 recent mistakes (topic, section, difficulty, root cause, `timeSpentSec`, reflection notes) to `gemini-2.5-flash` and generate an **Executive Diagnosis**, recurring **Blind Spots**, and a **3-Point Weekly Corrective Plan** with measurable target benchmarks.
- Also includes persistent **Personal Reflection Notes**, **Pro Shortcut Reminders**, **Active Inline Blind Re-Test Mode**, and 1-click **Open in Practice Workspace**.

**Why it is there:**
Most students keep an error log they never revisit at the right forgetting curve interval, or merely re-read old solutions. Combining **root-cause visualization**, **3d → 7d → 21d spaced blind re-testing**, and an **AI pattern coach** turns isolated mock errors into a closed-loop behavioral remediation engine.

---

### 8. Schema-Driven Multi-Exam Mock Scorecards, Trendlines & Panic Delta

**What it is:**
- **Schema-Driven Multi-Exam Mock Logger (`LogMockModal.jsx` + `mocksHelper.js`)**: Adapts automatically to the active exam's `scoringModel` in `src/data/examsData.js`:
  - **CAT (`/198`)**: `+3` correct, `-1` MCQ wrong, `0` TITA wrong across `VARC`, `DILR`, `QA` (`IMS SimCAT`, `TIME AIMCAT`, `CL PRIME`, `Cracku Mocks`, `Sectional Test`).
  - **XAT (`/75`)**: `+1` correct, `-0.25` wrong across `VALR`, `DM`, `QADI`, plus automatic **`-0.1` unattempted penalty for every skipped question beyond the 8 free skips** (`calcUnattemptedPenalty`).
  - **GMAT Focus (`205–805`)**: Sectional scaled score entry (`60–90`) across `QR`, `VR`, `DI`, mapped to the official **`205–805` composite scale** in steps of 10 (`calcGmatCompositeScore`).
- **Responsive SVG Trendline Chart (`MockTrendChart.jsx`)**:
  - Plots chronological **Timed Score** (solid indigo line) vs. **Untimed Capability Score** (dashed emerald line) with a **shaded Panic Delta gap** and interactive hover readout across mocks.
- Computes **Panic Delta**:

$$\text{Panic Delta} = \max(0,\ \text{Total Untimed Capability Score} - \text{Total Timed Score})$$

**Why it is there:**
A raw mock score alone is dangerously misleading. Scoring `54/198` under a 120-minute clock feels like a knowledge crisis—until you re-solve skipped questions untimed and discover your **Capability Score** is `88/198`. Visualizing that **Panic Delta** shrinking over time across CAT, XAT, and GMAT Focus mocks proves whether your bottleneck is knowledge or exam-hall composure.

---

### 9. Benchmark Cutoffs, Past Paper Repositories & Multi-Exam Switching

**What it is:**
- **Exam Selector (`Header`)**: Switch target exams in one click (`CAT`, `XAT`, `GMAT Focus Edition`), immediately updating dashboard targets, countdowns, syllabus schemas, practice filters, and mock scorecard scoring models.
- **Resources Hub (`Resources`)**:
  - **Historical Score vs Percentile Reality Check (CAT 2020–2024)**: Exact raw score bands, net correct question targets, and section benchmarks for `99.5%`, `99.0%`, `95.0%`, and `90.0%` percentiles.
  - **Official Past Papers & Mentor Directory**: Direct links to `2IIM Question Bank`, `IIM Official CAT Portal`, `Cracku CAT Past Papers`, and curated guidance on `Elites Grid`, `Rodha`, `Bodhee Prep & Gejo Speaks`, and `Aeon Essays`.
  - **Multi-Exam Extensibility Blueprint**: Documents how `src/data/examsData.js` reuses shared Quant/Verbal foundations while plugging in exam-specific modules like XAT **Decision Making** and GMAT **Data Insights**.

**Why it is there:**
Because school and college exams condition students to chase 85–95% attempt rates, newcomers frequently blow up CAT mocks by guessing recklessly to "finish the paper." Seeing hard cutoff numbers (`~82–88 / 198` for 99%ile) calibrates realistic section targets, while multi-exam switching lets CAT/XAT/GMAT aspirants share one preparation system.

---

### 10. Hybrid IndexedDB Sovereignty, v2 Backups, Offline PWA & Domain Cloud Sync

**What it is:**
- **Hybrid `localStorage` + Dexie IndexedDB Storage (`db.js` + `storageService.js`)**:
  - Lightweight preferences, daily logs, topic progress, bookmarks, and sprint checklists stay in `localStorage` (`CATPREP_USER_DATA_V1`, `catprep_study_plans_v1`, `CATPREP_GEMINI_API_KEY`, `CATPREP_MIGRATED_IDB_V1`).
  - Automatically runs an idempotent boot migration (`migrateLocalStorageToIndexedDB`) moving heavy collections (`customQuestions`, `attempts`, `mocks`) and cropped WebP `mediaBlobs` into **IndexedDB (`CatPrepDB`)** so `localStorage`'s 5MB limit never overflows.
- **v2 Full JSON Backup & Restore (`buildFullBackupPayload` / `importUserDataJSON`)**:
  - Downloads `catprep_backup_YYYY-MM-DD.json` containing `userData`, `studyPlans`, and all IndexedDB tables (`customQuestions`, `attempts`, `mocks`, and base64-serialized `mediaBlobs`), while staying backwards-compatible with legacy v1 flat backups.
- **Installable Offline-First PWA (`vite.config.js`)**:
  - Powered by `vite-plugin-pwa` (`registerType: 'autoUpdate'`) with Workbox precaching across JS, CSS, HTML, icons (`pwa-192x192.png`, `pwa-512x512.png`), and KaTeX `woff2` fonts (32 precache entries) for full offline study and home-screen/desktop installation.
- **Domain-Safe Optional Firebase Cloud Sync (`cloudSync.js`)**:
  - When `VITE_FIREBASE_*` variables are configured, enables **Google Sign-In** (`signInWithPopup`) and debounced (`1500ms`) bi-directional **Cloud Firestore** sync (`users/{uid}`).
  - Tracks per-domain `domainUpdatedAt` epoch timestamps independently across 6 domains (`syllabus`, `mocks`, `mistakes`, `plans`, `daily`, `settings`), merging offline local edits and newer cloud updates per domain (`mergeCloudAndLocalData`) without clobbering either side.

**Why it is there:**
Cloud-only prep platforms lock your personal error logs behind logins or fail on commutes; purely `localStorage`-based apps risk hitting 5MB limits as soon as you attach diagrams or log dozens of mocks. Hybrid IndexedDB + Workbox PWA + v2 JSON export + domain-guarded Firestore sync delivers instant offline reliability without data loss or sync conflicts.

---

### 11. Automated Testing, Full E2E Suite & Visual Audit Passes

**What it is:**
- **Unit & Integration Test Suite (`src/__tests__/`)**: 10 Vitest suites (**37 passing tests**) verifying `planCalculator`, `srsScheduler`, `mocksHelper` (CAT/XAT/GMAT scoring & Panic Delta), `cloudSync` (`studyPlans` & `customFlashcards` conflict guardrails), `activityMetrics`, `MathText`, `practiceArena`, `phaseAFeatures`, `phaseBSimulatorAndAnalytics` (locked 120m mock simulator, mock autopsy editor, heatmap, topic accuracy matrix, multi-exam resources), and `phaseCDWorkflows` (`100%` curriculum parity, live v2 backup hydration, `QuestionDiagram` SVGs, `To Flashcard` & custom cards, RFC 5545 `.ics` export, Socratic hints & AI adaptive planner).
- **Full End-to-End Headless Suite (`scripts/e2e-full-suite.js`)**: Uses `puppeteer-core` against local Edge/Chrome to verify **48 functional & layout assertions** across all 10 screens on Desktop (`1440 × 900`) and Mobile (`390 × 844`), dark mode, zero horizontal overflow/header clipping, zero console/page errors, and **offline PWA Service Worker reload**—writing `screenshots/e2e_results.json` and 44 screenshots under `screenshots/`.
- **Multi-Pass Visual Audit (`scripts/capture-audit-screenshots.js`)**: Captures baseline Pass 1 (`18` screenshots), post-fix Pass 2 (`18` screenshots), and feature-complete Pass 3 (`21` screenshots in `./audit/pass-3/` including Flashcards, Split-Pane + Calculator, Timed Mini-Mock, and offline PWA verification).

**Why it is there:**
Aspirants switch constantly between laptop study sessions and mobile revision during commutes. Automated unit, E2E, and multi-viewport visual regression checks catch layout clipping, scoring bugs, or broken offline caching before every push and deploy.

---

## 📊 Exam Blueprints & Built-In Curriculum Coverage

Verified directly from `src/data/examsData.js` and `src/data/questionsData.js`:

| Exam | Sections | Modules | Syllabus Topics | Curated Lectures | Built-in Question Bank | Target / Duration |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **CAT** (Common Admission Test) | 3 (`QA`, `DILR`, `VARC`) | 10 | 40 | 80 (`40/40` topics covered) | 52 (`41 MCQ`, `11 TITA`: 21 QA, 17 DILR, 14 VARC; `2020–2023`; `40/40` topics; `4` × 4-Q sets + `6` SVG diagrams) | 66 Qs • 120 mins • ~88+ target (99%ile) |
| **XAT** (Xavier Aptitude Test) | 4 (`DM`, `VAL`, `QADI`, `GK`) | 12 | 21 | 22 (`21/21` topics covered) | 25 (`25 MCQ`: `21/21` topics covered; includes 4-Q DM Ethics split-pane case) | 95 Qs • 210 mins • ~45+ target (99%ile) |
| **GMAT** (Focus Edition) | 3 (`QR`, `VR`, `DI`) | 9 | 17 | 17 (`17/17` topics covered) | 21 (`21 MCQ`: `17/17` topics covered; includes 3-Q MSR EV Data Insights set) | 64 Qs • 135 mins • ~705+ target (99%ile) |
| **Total Built-In** | **10** | **31** | **78** | **119** (`78/78` topics) | **98** (`78/78` topics • `6` sets • `6` SVG diagrams + unlimited custom/OCR Qs) | — |

> [!NOTE]
> The **Mock Scorecards** engine (`src/components/mocks/LogMockModal.jsx` and `mocksHelper.js`) dynamically adapts to the active exam's `scoringModel`: **CAT** (`+3 / -1 / 0 TITA`, `/198`), **XAT** (`+1 / -0.25` across `VALR`/`DM`/`QADI` `/75` with `-0.1` skip penalty beyond 8 free unattempted Qs), and **GMAT Focus** (`60–90` sectional scaled scores mapped to `205–805`).

---

## 🛠️ Tech Stack & Architecture

- **Frontend Framework**: React `19.3` + Vite `8.4` (`base: './'` for root or subpath static hosting)
- **Styling**: Tailwind CSS `v4.3` (`@tailwindcss/vite`, Light / Dark / System theme switcher + automatic `prefers-color-scheme`)
- **Local-First Database**: Dexie `4.4` + `dexie-react-hooks` `4.4` (IndexedDB `CatPrepDB` with `customQuestions`, `mediaBlobs`, `attempts`, `mocks`)
- **Offline PWA**: `vite-plugin-pwa` `2.0` (Workbox service worker precache & installable manifest)
- **Mathematical Typography**: KaTeX `0.19` (`katex/dist/katex.min.css` + custom `MathText` tokenizer for `$...$` and `$$...$$`)
- **Icons & Feedback**: Lucide React `1.75` + `canvas-confetti` `1.9`
- **Optional Cloud Auth & Sync**: Firebase `13.4` (Google Auth + Cloud Firestore with per-domain `domainUpdatedAt` merge guardrails)
- **Optional Multimodal AI**: Google Gemini REST API (`gemini-2.5-flash`) for Vision OCR, 4-tier solutions, and Mistake Pattern Coaching
- **Testing & QA Tooling**: Vitest `4.1`, `@testing-library/react` `16.3`, `jsdom` `25.0`, Oxlint `1.90`, Prettier `3.10`, Puppeteer-Core `25.18`

---

## 📁 Project Directory Structure

```text
CatPrep/
├── .github/workflows/
│   └── deploy.yml                  # GitHub Actions CI/CD (verify: lint, format:check, test, build; deploy: ./dist)
├── audit/
│   ├── ux-improvements.md          # Pass 1 visual/UX audit findings & fixes
│   ├── pass-1/                     # 18 baseline screenshots (Desktop 1440×900 & Mobile 390×844)
│   ├── pass-2/                     # 18 post-fix verified screenshots
│   └── pass-3/                     # 21 feature-complete Pass 3 screenshots (Flashcards, Split-Pane, Timed Drill)
├── public/                         # Favicon, SVG icons & PWA icons (pwa-192x192.png, pwa-512x512.png)
├── screenshots/                    # Full E2E verification suite outputs (44 PNGs across 10 folders + e2e_results.json)
├── scripts/
│   ├── capture-audit-screenshots.js# Puppeteer-Core multi-viewport audit & offline PWA check
│   └── e2e-full-suite.js           # 48-assertion full E2E functional, layout & offline PWA suite
├── src/
│   ├── __tests__/                  # Vitest unit & integration tests (10 files, 37 passing tests)
│   ├── components/
│   │   ├── common/                 # Reusable UI primitives (Badge, Button, Card, ConfirmModal, EmptyState, Modal, ProgressBar)
│   │   ├── dashboard/              # Daily metrics cards, ActivityHeatmapCard, ActivePlanWidget, ExamHeroBanner, SectionTimingCard, burndown & velocity
│   │   ├── firebase/               # EnvTemplateBlock & SetupStepItem for Firebase onboarding
│   │   ├── header/                 # BrandLogo, ExamSelector, QuickStatsBar, ThemeToggle, DataActions, GoogleSignInButton, UserProfileDropdown, NavigationTabs
│   │   ├── mocks/                  # MockScorecardHeader, PanicDeltaInsightCard, MockTrendChart, SectionScoreCard, MockReportCard, LogMockModal, mocksHelper
│   │   ├── notebook/               # NotebookHeader, RootCauseChart, NotebookQuestionCard/Header, InlineRetestArea, MistakeReflectionNotes, NotebookSolutionViewer, notebookConstants
│   │   ├── planner/                # TrackSelector, ProgressBanner, PhaseCard, TaskRow, RestWeeklyView, DayScheduleCard, PillarFilterCards, PlannerControls, PlannerHeaderBanner, PlannerTaskItem, AddTaskModal, plannerConstants
│   │   ├── practice/               # PracticeFiltersHeader, SetSplitView, QuestionCard, QuestionDiagram, QuestionOptions, QuestionTitaInput, QuestionActionFooter, SolutionDrawer, CatCalculatorModal, TimedDrillMode, simulatorHelpers, AddQuestionModal, ScreenshotDropzone, GeminiAutoSolveSection
│   │   ├── resources/              # ResourcesHeader, ScorePercentileTable, PastPapersRepository, VideoMasterclassesList, ExamExtensibilityCards, resourcesData
│   │   ├── roadmaps/               # SprintPlansView, ThreeMonthPlanView, OneMonthPlanView, OneWeekPlanView, InternetResourcesView, SprintMilestoneChecklist, sprintPlansData
│   │   ├── settings/               # ApiKeyForm & FeatureExplainer for Gemini BYOK & cloud media sync settings
│   │   ├── syllabus/               # SyllabusHeader, FlashcardModal, TopicAccuracyCard, SectionTabs, StatusFilterPills, ModuleCard, TopicRow, TopicDetailsDrawer, CuratedVideoItem, syllabusHelpers
│   │   ├── DashboardTracker.jsx    # Daily Tracker coordinator view
│   │   ├── FirebaseSetupModal.jsx  # Firebase Spark setup walkthrough modal
│   │   ├── Header.jsx              # Sticky navigation shell coordinator
│   │   ├── MathText.jsx            # KaTeX inline & block LaTeX parser
│   │   ├── MistakeNotebook.jsx     # Mistake Notebook, SRS Re-Test, .ics Export & AI Coach coordinator view
│   │   ├── MockScorecard.jsx       # Mock Scorecards, Autopsy Editor & Trendlines coordinator view
│   │   ├── QuestionPractice.jsx    # Practice, Split-Pane Sets, Socratic Hints, Calculator & Simulator coordinator view
│   │   ├── ResourcesGuide.jsx      # Multi-Exam Resources coordinator view
│   │   ├── SettingsModal.jsx       # Appearance theme, Gemini AI & Cloud Media sync settings modal
│   │   ├── StudyPlanner.jsx        # Multi-Track Horizons, AI Adaptive Planner, .ics Export & R-E-S-T coordinator
│   │   └── SyllabusManager.jsx     # Syllabus, Weightage, Topic Accuracy & Custom Flashcards coordinator view
│   ├── context/
│   │   ├── AuthContext.jsx         # Firebase Google OAuth state & sync status
│   │   ├── FeedbackContext.jsx     # Non-blocking toast & ConfirmModal provider
│   │   └── ThemeContext.jsx        # Manual Light / Dark / System theme provider
│   ├── data/
│   │   ├── examsData.js            # CAT, XAT & GMAT Focus schemas, scoringModel, syllabi, cheatsheets & 119 lectures
│   │   ├── questionsData.js        # 98 built-in questions + 6 linked RC/DILR/DM/MSR questionGroups with 4-tier KaTeX solutions
│   │   └── studyPlansData.js       # 3-Month, 1-Month & 1-Week track schemas with deep-links
│   ├── hooks/
│   │   ├── useMediaBlobUrl.js      # Object URL resolver & cleanup for IndexedDB WebP diagrams
│   │   ├── useQuestionTimer.js     # Per-question ABC triage stopwatch with tab-visibility auto-pause
│   │   └── useStudyPlans.js        # Live-hydrated multi-track study plan hook (catprep_study_plans_v1)
│   ├── services/
│   │   ├── activityMetrics.js      # Dynamic daily streak, countdowns, heatmap & rolling 14-day velocity calculations
│   │   ├── db.js                   # Dexie IndexedDB schema (CatPrepDB) & WebP Blob helpers
│   │   ├── planCalculator.js       # Pure day-index, phase & completion % calculations
│   │   ├── srsScheduler.js         # 4-stage spaced repetition scheduler (3d → 7d → 21d → Mastered)
│   │   └── storageService.js       # Hybrid localStorage + IndexedDB persistence & v2 JSON backup/restore
│   ├── utils/
│   │   ├── cloudSync.js            # Per-domain updatedAt conflict guardrails, Cloud Firestore & optional mediaBlob sync
│   │   ├── firebase.js             # Conditional Firebase app, Auth & Firestore setup
│   │   ├── gemini.js               # Gemini 2.5 Flash Vision OCR, Mistake Coach, Socratic Hints & Adaptive Weekly Scheduler
│   │   ├── icsExport.js            # RFC 5545 .ics calendar generator for SRS reminders & weekly study/mock slots
│   │   └── storage.js              # Re-export of services/storageService.js
│   ├── App.jsx                     # Root state, IDB hydration, React.lazy 8-tab routing, deep-link & sync orchestration
│   ├── index.css                   # Tailwind CSS v4 entry & scrollbar styling
│   └── main.jsx                    # React root with KaTeX CSS & AuthProvider
├── .env.example                    # Optional Firebase environment template
├── CAT_PREP_GUIDE.md               # Strategic CAT framework & syllabus weightage blueprint
├── CAT_SPRINT_PLANS.md             # 3M / 1M / 1W countdown sprint guide
├── Plan.md                         # Completed v2.0 refactor, multi-track planner & visual audit record
├── README.md                       # Repository overview & feature guide
├── Requirement.md                  # Product requirements specification (v3.0)
├── ROADMAP.md                      # Current baseline, verified gaps & next-phase planning backlog
├── netlify.toml                    # Netlify SPA build & redirect config
├── vercel.json                     # Vercel build config
├── vite.config.js                  # Vite + React + Tailwind v4 + VitePWA + Vitest config
└── package.json                    # Dependencies and scripts
```

---

## 🧭 Architecture & Roadmap Status

For full technical handoff details and verified implementation milestones across Phases A–D, see **[`ROADMAP.md`](ROADMAP.md)**. Summary of shipped architecture benchmarks:

- **Exam Simulators & Question Parity**: `TimedDrillMode` runs locked full-length mocks (**120m CAT**, **210m XAT w/ skip penalty**, **135m GMAT Focus w/ 205–805 estimate**) plus topic-filtered/shuffled/unattempted drills across **98 built-in Qs (`78/78` topics, 100% covered)**, `6` multi-Q sets, and `6` built-in SVG diagrams.
- **Sync & Media Completeness**: Cloud Firestore syncs all 6 `userData` domains plus multi-track `studyPlans`, `customFlashcards`, and opt-in `<200KB` IndexedDB WebP `mediaBlobs`; v2 JSON imports hydrate mounted `useStudyPlans` live via `STUDY_PLANS_UPDATED_EVENT`.
- **Performance & Tooling**: `React.lazy` route/modal splitting and Vite 8 Rolldown `codeSplitting` keep every production chunk `<500 kB` (entry chunk `<60 kB`), backed by `10` Vitest suites (`37` tests), `0` Oxlint issues, Prettier checks, and CI gates in `.github/workflows/deploy.yml`.

---

## 💻 Getting Started

### Prerequisites

- **Node.js** `20.19+` or `22.12+` recommended (verified with Node `v20.x` / `v22`)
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

#### 1. Google Gemini AI (Screenshot OCR, 4-Tier Auto-Solver & Mistake Coach)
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
| `npm test` | Run all Vitest unit & component tests (`vitest run`). |
| `npm run test:watch` | Run Vitest in interactive watch mode. |
| `npm run build` | Bundle production assets & generate PWA Service Worker into `dist/`. |
| `npm run preview` | Serve the `dist/` production build locally (port `4173` by default). |
| `npm run lint` | Run Oxlint across the codebase. |
| `npm run format` | Format `src/**/*.{js,jsx,css,json}` with Prettier. |
| `npm run format:check` | Check Prettier formatting without modifying files. |
| `npm run audit:screenshots` | Run `scripts/capture-audit-screenshots.js` (requires built `dist/` and local Chrome or Edge on Windows paths configured in the script). |
| `node scripts/e2e-full-suite.js` | Run the 48-assertion headless E2E & PWA offline verification suite into `screenshots/`. |

### Deployment Targets

Deployment configurations are already included for static hosting:
- **GitHub Pages**: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs `npm ci`, `npm run lint`, `npm run format:check`, `npm test`, and `npm run build` on Node 22 for pushes/PRs to `main`, and deploys `./dist` on non-PR runs.
- **Vercel**: [`vercel.json`](vercel.json) runs `npm run build` and serves `dist`.
- **Netlify**: [`netlify.toml`](netlify.toml) runs `npm run build`, publishes `dist`, and rewrites `/*` to `/index.html`.

---

## 📚 Documentation & Strategy Guides

- **[Product & Engineering Roadmap (`ROADMAP.md`)](ROADMAP.md)** — Verified baseline snapshot, persistence/sync boundaries, known bugs & gaps, and prioritized Phase A–D backlog for planning agents.
- **[Requirements Specification (`Requirement.md`)](Requirement.md)** — Complete v3.0 functional & non-functional requirements matrix (`FR-1.x` to `FR-9.x`).
- **[Master Execution Plan (`Plan.md`)](Plan.md)** — Completed v2.0 architecture refactor, multi-track planner, and Pass 1–3 audit reconciliation.
- **[CAT Master Preparation Blueprint (`CAT_PREP_GUIDE.md`)](CAT_PREP_GUIDE.md)** — Exam structure, QA Pareto breakdown, DILR/VARC taxonomy, 3-tier problem-solving model, and multi-exam schema design.
- **[CAT Sprint Plans (`CAT_SPRINT_PLANS.md`)](CAT_SPRINT_PLANS.md)** — Full 3-Month (400h), 1-Month Lockdown, and D-7 to D-Day operational playbooks.

---

<p align="center">
  <b>Built for CAT, XAT, and GMAT Focus aspirants. Selection & Accuracy &gt; Blind Completion.</b>
</p>
