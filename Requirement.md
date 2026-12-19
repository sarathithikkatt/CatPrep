# CatPrep — Requirements Specification

**Version**: 4.0  
**Last Updated**: December 19, 2026  
**Repository**: `d:\Dev\CatPrep`  
**Related Roadmap**: See [`ROADMAP.md`](ROADMAP.md) for verified Phase A–D implementation summary and benchmarks.

---

## 1. Problem Statement

An MBA entrance aspirant's daily workflow spans three distinct activities:

1. **Learning** — watching concept lectures, reading theory, memorizing formulas via active recall.
2. **Practicing** — solving previous year questions, multi-question RC/DILR sets, timed drills, and mock exams.
3. **Analysing** — diagnosing root causes, reviewing mistakes at spaced intervals, and monitoring pacing & Panic Delta.

Today these activities are fractured across 5–10 disconnected tools: YouTube playlists, spreadsheets, coaching app screenshots, WhatsApp notes, paper error logs, and OS calculators. CatPrep closes that loop inside one local-first, offline-installable Progressive Web App.

---

## 2. User Profile

**Primary User**: Self-preparing CAT / XAT / GMAT Focus aspirant (working professional or final-year student), aiming for 95–99+ percentile, studying 2–6 hours daily across 1-week, 1-month, 3-month, or 4–6 month horizons.

**Key Constraints**:
- Limited time — every minute spent switching tools or typing questions is a minute lost from solving.
- Multi-device / offline access — studies on laptop at home/office and revises on mobile during commutes.
- Budget-conscious — zero paywalls; BYOK optional integrations (`Google Gemini` free tier & `Firebase Spark` free tier).
- Needs structure & accountability — daily targets, phase plans, SRS reminders, and pacing guardrails prevent burnout and procrastination.

---

## 3. Functional Requirements

### 3.1 Syllabus, Curriculum & Active Recall

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-1.1 | Display syllabus organized as `Section → Module → Topic → Subtopics` | P0 | ✅ Done (`10` sections, `31` modules, `78` topics across CAT/XAT/GMAT) |
| FR-1.2 | Show historical weightage and difficulty per topic | P0 | ✅ Done |
| FR-1.3 | Allow users to mark topic status (`Not Started` / `In Progress` / `Mastered` / `Revision Due`) | P0 | ✅ Done |
| FR-1.4 | Confidence rating (`1–5` stars) per topic | P1 | ✅ Done |
| FR-1.5 | Show formula cheatsheet / key concepts per topic (expandable drawer) | P0 | ✅ Done |
| FR-1.6 | Estimated study hours per topic with manual `+1h` / `+2h` effort logging | P1 | ✅ Done |
| FR-1.7 | Link curated free YouTube video lectures per topic | P1 | ✅ Done (`119` links across `78/78` topics: CAT `40/40`, XAT `21/21`, GMAT `17/17`) |
| FR-1.8 | Search and filter topics by title, cheatsheet concepts, subtopics, status, or section | P1 | ✅ Done |
| FR-1.9 | Switch between exam targets (`CAT`, `XAT`, `GMAT Focus`) with full syllabi and scoring schemas | P2 | ✅ Done |
| FR-1.10 | 5-Min Formula & Cheatsheet Flashcard deck (`FlashcardModal`) with section, `Revision / In-Progress Only`, `Custom Only` filters, personal card creation & self-grading | P1 | ✅ Done |
| FR-1.11 | Topic Accuracy & Pacing Matrix (`TopicAccuracyCard`) surfacing weakest-accuracy high-ROI topics with 1-click drill links | P1 | ✅ Done |

### 3.2 Question Bank, Split-Pane Arena & Exam Tools

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-2.1 | Pre-loaded previous year questions (MCQ, 5-option, TITA) with metadata (year, slot, topic, difficulty) across CAT, XAT, and GMAT | P0 | ✅ Done (`98` built-in Qs covering `78/78` topics: `52` CAT, `25` XAT, `21` GMAT Focus) |
| FR-2.2 | Active practice mode: answer hidden until user submits | P0 | ✅ Done |
| FR-2.3 | Instant evaluation with visual feedback (confetti on correct, highlight on wrong) | P1 | ✅ Done |
| FR-2.4 | Authentic CAT scoring feedback (`+3` MCQ/TITA correct, `-1` MCQ wrong, `0` TITA wrong) | P0 | ✅ Done |
| FR-2.5 | Filter questions by section, topic, difficulty, year (`2020–2026` + custom), and attempt status | P0 | ✅ Done |
| FR-2.6 | Bookmark questions to Mistake Notebook (`B` shortcut or icon) | P0 | ✅ Done |
| FR-2.7 | Add custom questions via manual form (text, MCQ/TITA, dynamic options, 4-tier solution) | P1 | ✅ Done |
| FR-2.8 | Paste screenshot (`Ctrl+V`), drag & drop, and file upload for image-based questions | P2 | ✅ Done |
| FR-2.9 | AI-generated transcription, classification & 4-tier solutions via Gemini `gemini-2.5-flash` (BYOK) | P3 | ✅ Done |
| FR-2.10 | KaTeX math rendering (`$...$` inline & `$$...$$` display) across questions, options, sets, and solutions | P0 | ✅ Done |
| FR-2.11 | Split-Pane Set Workspace (`SetSplitView`) for multi-question RC/DILR/DM/MSR sets (`6` built-in sets) + built-in SVG Geometry/DILR visuals (`QuestionDiagram`) | P0 | ✅ Done |
| FR-2.12 | Per-question live ABC Triage Stopwatch (`useQuestionTimer`) with tab-visibility auto-pause and `<90s` / `90–150s` / `>150s` badges | P1 | ✅ Done |
| FR-2.13 | Mouse-only draggable TCS iON CAT On-Screen Calculator (`CatCalculatorModal`) blocking keyboard digit entry | P1 | ✅ Done |
| FR-2.14 | Full Exam & Timed Drill Simulator (`TimedDrillMode`): mini-sprints, `40m Sectional` (with topic filter), and locked full-length mocks (**120m CAT 3×40m**, **210m XAT 4-sec w/ skip penalty**, **135m GMAT Focus 3×45m w/ 205–805 estimate**), sequential/unattempted/shuffled pools & TCS iON palette | P1 | ✅ Done |
| FR-2.15 | Keyboard-first navigation shortcuts (`1–5` pick, `Enter` submit, `B` bookmark, `S` solution, `←/→` navigate) | P2 | ✅ Done |
| FR-2.16 | Interactive HTML5 Canvas Diagram Cropper compressing Geometry/DILR figures to `<100KB` WebP `Blob`s in IndexedDB | P2 | ✅ Done |
| FR-2.17 | Pre-submission Socratic Hint Mode (`getSocraticHint` in `gemini.js` + offline fallback) offering 3 progressive nudges without spoiling final answers | P2 | ✅ Done |

### 3.3 Solution Quality

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-3.1 | Each solution provides 4 tiers: Core Concept, Step-by-Step, Exam Shortcut, Trap Alerts | P0 | ✅ Done |
| FR-3.2 | Tabbed navigation between solution tiers | P0 | ✅ Done |
| FR-3.3 | Solutions render KaTeX math cleanly in light & dark themes | P0 | ✅ Done |

### 3.4 Daily Tracker, Pacing & Telemetry

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-4.1 | Customizable daily target (questions/day, minutes/day) | P0 | ✅ Done |
| FR-4.2 | Real-time progress bar: questions solved today vs target | P0 | ✅ Done |
| FR-4.3 | Time investment tracker with quick-log buttons (`+15m`, `+30m`, `+1h`) | P0 | ✅ Done |
| FR-4.4 | Daily accuracy percentage | P0 | ✅ Done |
| FR-4.5 | Dynamic daily study streak engine (increments on consecutive active days, resets on gaps) | P1 | ✅ Done |
| FR-4.6 | Syllabus burndown: topics mastered vs total, section-wise progress bars | P0 | ✅ Done |
| FR-4.7 | Velocity forecast: estimated days to complete syllabus from rolling 14-day study pace | P1 | ✅ Done |
| FR-4.8 | Configurable per-exam countdown timer (`ExamHeroBanner` inline date editor) | P2 | ✅ Done |
| FR-4.9 | Section Pacing & ABC Triage Telemetry (`SectionTimingCard`) splitting Correct vs Incorrect average `timeSpentSec` | P1 | ✅ Done |
| FR-4.10 | SRS Due Mistakes quick-launch alert, Active Study Plan widget & 16-week `ActivityHeatmapCard` on Dashboard | P1 | ✅ Done |

### 3.5 Mistake Notebook, SRS & AI Diagnostics

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-5.1 | Auto-collect incorrectly answered and bookmarked questions | P0 | ✅ Done |
| FR-5.2 | Tag errors by root cause (`Concept Gap`, `Calculation Slip`, `Misread Question`, `Formula Forgotten`, `Time Pressure / Guess`, `General Review`) | P0 | ✅ Done |
| FR-5.3 | Personal reflection notes per mistake + 1-click `To Flashcard` conversion | P1 | ✅ Done |
| FR-5.4 | Filter notebook by root cause tag, exam scope (`Active` / `All Exams`), or `Due Today` SRS queue + downloadable `.ics` reminder export | P1 | ✅ Done |
| FR-5.5 | Display shortcut reminder for each mistake | P1 | ✅ Done |
| FR-5.6 | Inline blind re-test mode with answer & solution hidden | P2 | ✅ Done |
| FR-5.7 | 4-Stage Spaced Repetition Scheduler (`3d → 7d → 21d → Mastered`, reset to `Stage 0 +1d` on miss) across Notebook & Practice re-tests | P1 | ✅ Done |
| FR-5.8 | Interactive Root-Cause Distribution stacked bar & filter chips (`RootCauseChart`) | P1 | ✅ Done |
| FR-5.9 | AI Mistake Pattern Coach (`diagnoseMistakePatterns` via Gemini `2.5-flash`) generating Executive Diagnosis, Blind Spots, and 3-Point Weekly Plan | P2 | ✅ Done |

### 3.6 Mock Test Scorecards & Analytics

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-6.1 | Log mock scores (attempted, correct, incorrect MCQ/TITA, or scaled sectional inputs) | P1 | ✅ Done |
| FR-6.2 | Schema-driven multi-exam scoring: CAT (`+3/-1/0`, `/198`), XAT (`+1/-0.25` + `-0.1` penalty >8 skips, `/75`), GMAT Focus (`60–90` sections → `205–805` composite) | P1 | ✅ Done |
| FR-6.3 | Capability score & Panic Delta (`max(0, Capability - Timed)`) calculation | P2 | ✅ Done |
| FR-6.4 | Interactive SVG dual-line Timed vs. Untimed Capability trendline with shaded Panic Delta gap (`MockTrendChart`) & edit/autopsy workflow (`editingMock`) | P2 | ✅ Done |
| FR-6.5 | Multi-exam Resources Hub (`ResourcesGuide`) with interactive CAT, XAT & GMAT Focus cutoff/repository tabs | P2 | ✅ Done |

### 3.7 Study Planners & Sprint Roadmaps

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-7.1 | 7-day cyclical R-E-S-T weekly planner (`26` default tasks across Revise, Enhance, Strategize, Test), AI Adaptive Schedule Coach & `.ics` calendar export | P2 | ✅ Done |
| FR-7.2 | Multi-Track Horizons (`3-Month` 90d / 18 tasks, `1-Month` 30d / 12 tasks, `1-Week` 7d / 8 tasks) with dynamic `Day X of Y`, editable start date, and cross-tab deep-links | P1 | ✅ Done |
| FR-7.3 | Countdown Sprint Roadmaps (`3M`, `1M`, `1W`) with dynamic active-exam countdowns, interactive milestone checklists (`userData.sprintChecklist`), and Internet Resources directory | P1 | ✅ Done |

### 3.8 Data Sovereignty, Offline PWA & Cloud Sync

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-8.1 | Hybrid `localStorage` + Dexie IndexedDB (`CatPrepDB`: `customQuestions`, `mediaBlobs`, `attempts`, `mocks`) with automatic boot migration | P0 | ✅ Done |
| FR-8.2 | One-click v2 JSON export (`catprep_backup_YYYY-MM-DD.json`) bundling `userData`, `studyPlans`, and IndexedDB tables + base64 `mediaBlobs` | P0 | ✅ Done |
| FR-8.3 | One-click JSON import supporting v2 full backups and legacy v1 flat backups with live `STUDY_PLANS_UPDATED_EVENT` hydration of mounted `useStudyPlans` | P0 | ✅ Done |
| FR-8.4 | Installable offline-first PWA (`vite-plugin-pwa` + Workbox precaching JS, CSS, HTML, icons & KaTeX `woff2` fonts) | P1 | ✅ Done |
| FR-8.5 | Optional Google Sign-In via Firebase Auth (Spark free tier) & guided setup modal (`FirebaseSetupModal`) | P2 | ✅ Done |
| FR-8.6 | Debounced (`1500ms`) Cloud Firestore sync across 6 domains (including `studyPlans` & `customFlashcards`) plus opt-in `<200KB` `mediaBlobs` sync (`syncMediaBlobsWithCloud`) | P2 | ✅ Done |

### 3.9 Quality Verification & Visual Regression

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| FR-9.1 | Automated unit & integration test suite (`vitest run`) covering core algorithms, Phase A polish, Phase B simulator/autopsy/analytics, and Phase C/D sync/diagrams/ICS/AI workflows | P0 | ✅ Done (`10` files, `37` tests passing) |
| FR-9.2 | Headless E2E & layout verification (`scripts/e2e-full-suite.js`) validating Desktop (`1440×900`), Mobile (`390×844`), dark mode, zero horizontal overflow/console errors, and offline SW reload | P1 | ✅ Done (`48/48` baseline assertions) |

---

## 4. Non-Functional Requirements

| ID | Requirement | Priority | Status |
| :--- | :--- | :--- | :--- |
| NFR-1 | Fast client bundle with route-level `React.lazy` splitting & Rolldown chunking keeping every chunk `<500 kB` | P0 | ✅ Done (`0` bundle warnings) |
| NFR-2 | Works 100% offline in local/guest mode including KaTeX math fonts & IndexedDB media | P0 | ✅ Done (Workbox precache + Dexie IDB) |
| NFR-3 | Responsive layout across desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow | P0 | ✅ Done (E2E layout-checked across 19 states) |
| NFR-4 | Supports modern Chromium, Edge, Firefox, and Safari | P0 | ✅ Done |
| NFR-5 | Consolidated modular `src/components/<domain>/` + `hooks/` + `services/` architecture | P0 | ✅ Done |
| NFR-6 | Zero paid dependencies or mandatory API keys for core preparation workflows | P0 | ✅ Done |
| NFR-7 | Light / Dark / System theme support (`prefers-color-scheme` + manual toggle in Header & Settings) with WCAG-compliant contrast | P1 | ✅ Done |

---

## 5. Out-of-Scope Boundaries

Intentionally out of scope for the local-first web application:
- Native mobile app binaries (iOS / Android), paid coaching packs, payment gateways, or public social leaderboards.
- Mandatory account sign-in or server-hosted proprietary mock test engines.
