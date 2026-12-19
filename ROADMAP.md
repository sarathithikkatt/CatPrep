# CatPrep (AptiPrep Elite Hub) — Product & Engineering Roadmap

**Document Version**: 2.0  
**Last Verified**: December 19, 2026 (Phases A–D Completed)  
**Repository**: `d:\Dev\CatPrep`  
**Audience**: Engineering & product planning reference documenting implemented architecture and verified quality checks.

---

## 1. Executive Summary & Current Baseline

**CatPrep** (UI brand: **AptiPrep 99%ile / AptiPrep Elite Hub**) is a local-first, offline-installable Progressive Web App (PWA) for **CAT**, **XAT**, and **GMAT Focus Edition** preparation. It ships **8 primary navigation views** with route-level `React.lazy` code-splitting, a consolidated `src/components/<domain>/` architecture, a hybrid `localStorage` + Dexie IndexedDB (`CatPrepDB`) persistence layer, Workbox offline caching, optional Google Gemini `2.5-flash` multimodal AI workflows (OCR, Mistake Coach, Socratic Hints, Adaptive Weekly Schedule), `.ics` calendar exports, and optional Firebase Spark Auth + domain-safe Cloud Firestore sync (including multi-track `studyPlans` and opt-in `mediaBlobs`).

### Verified Build, Lint & Test Baseline
| Check | Command | Current Result | Notes |
| :--- | :--- | :--- | :--- |
| **Unit & Integration Tests** | `npm test` (`vitest run`) | **Pass** (`10` files, `37` tests) | Covers core logic, Phase A polish, Phase B full-length simulator/autopsy/analytics, and Phase C/D curriculum parity, SVG diagrams, `.ics` export, Socratic hints & AI adaptive scheduler |
| **Production Build & PWA** | `npm run build` | **Pass** (`0` chunk warnings) | Entry chunk `<60 kB` (`React.lazy` + Vite 8 Rolldown `codeSplitting`); all chunks `<500 kB`; emits `dist/sw.js` & `dist/manifest.webmanifest` |
| **Linter** | `npm run lint` (`oxlint`) | **0 errors, 0 warnings** | Clean across all source and test files |
| **Formatter** | `npm run format:check` | **Pass (0 issues)** | Prettier verified across `src/**/*.{js,jsx,css,json}` |
| **CI Pipeline** | `.github/workflows/deploy.yml` | **Configured (`verify` + `deploy`)** | Runs `lint`, `format:check`, `test`, and `build` on pushes/PRs to `main`, deploying `./dist` on non-PR runs |
| **Headless E2E Suite** | `node scripts/e2e-full-suite.js` | **48 / 48 assertions passed** (verified Dec 19, 2026 in `screenshots/e2e_results.json`) | `0` page/console/network errors, `0` overflows across `19` desktop/mobile layout checks, offline SW active |

---

## 2. Shipped Capabilities Inventory (What Exists Today)

### 2.1 Eight Core Views (`src/App.jsx` + `src/components/header/NavigationTabs.jsx`)

1. **Daily Tracker (`dashboard` — `src/components/DashboardTracker.jsx`)**
   - `ExamHeroBanner.jsx`: Active exam metadata, streak readout, live `Days & Hrs` countdown with inline date editor persisted per exam in `userData.examTargetDates` (`cat`: `2027-11-28`, `xat`: `2027-01-03`, `gmat`: `2027-06-15`).
   - **SRS Due Alert**: Renders whenever `getDueMistakeIds(userData, today)` returns `> 0` items; deep-links into Mistake Notebook with `Due Today` filter active.
   - `DailyMetricsGrid.jsx` + `DailyTargetEditor.jsx`: Daily questions vs target (default `25`), study minutes vs target (default `120`) with `+15m`, `+30m`, `+1h` quick-log buttons, and daily accuracy %.
   - `ActivePlanWidget.jsx`: Live progress of active Multi-Track plan (`Day X of Y`, `%` complete) and next uncompleted task with cross-tab deep-link CTA.
   - `SectionTimingCard.jsx`: Per-section average `timeSpentSec` split into Correct vs Incorrect with ABC triage color indicators (`<90s` A-List, `90–150s` B-List, `>150s` Skip Alert).
   - `SyllabusBurndownCard.jsx` & `VelocityForecastCard.jsx`: Overall & per-section topic mastery progress bars, remaining estimated hours, and days-to-complete forecast.

2. **Study Planner (`planner` — `src/components/StudyPlanner.jsx` + `src/components/planner/*`)**
   - **Mode 1 — Multi-Track Horizons** (`src/data/studyPlansData.js`, `src/hooks/useStudyPlans.js`, `src/services/planCalculator.js`):
     - Three tracks (`3-month`: 90d / 3 phases / 18 tasks; `1-month`: 30d / 3 phases / 12 tasks; `1-week`: 7d / 3 phases / 8 tasks; total **38 tasks**) synced live on v2 JSON backup imports (`STUDY_PLANS_UPDATED_EVENT`) and via Firestore (`domainUpdatedAt.plans`).
     - Editable track start date, dynamic `Day X of Y` & active phase badge, phase bulk-complete/uncheck, track reset confirmation, and task `targetAction` deep-links (`tab` + optional `filter`).
   - **Mode 2 — 7-Day R-E-S-T Weekly Engine** (`src/components/planner/RestWeeklyView.jsx`, `src/components/planner/plannerConstants.js`):
     - Pre-loaded 7-day cyclical template (**26 default tasks** across Monday–Sunday) tagged by R-E-S-T pillars (`Revise`, `Enhance`, `Strategize`, `Test`) and sections (`QA`, `DILR`, `VARC`, `Mock`, `Strategy`).
     - Includes **AI Adaptive Plan** (`generateAdaptiveScheduleAdvice` in `gemini.js` with offline telemetry fallback), **`.ics` Calendar Export** (`src/utils/icsExport.js`), custom `AddTaskModal.jsx`, mark-day-complete, clear completed, and reset to default.

3. **Sprint Plans (`roadmaps` — `src/components/roadmaps/SprintPlansView.jsx`)**
   - Four sub-views: **3-Month Sprint**, **1-Month Lockdown**, **1-Week Countdown (D-7 to D-Day)**, and **Internet Resources** (`InternetResourcesView.jsx`).
   - Interactive milestone checklists (`SprintMilestoneChecklist.jsx`) persisted to `userData.sprintChecklist`, plus `Mark All Done`, `Reset`, and live `%` progress bar.

4. **Syllabus & Weightage (`syllabus` — `src/components/SyllabusManager.jsx`)**
   - Hierarchical `Section → Module → Topic → Subtopics` browser across **3 exams / 10 sections / 31 modules / 78 topics**.
   - Search by topic title, `keyConcepts`, or subtopics; filter by section and 4 topic statuses (`Not Started`, `In Progress`, `Mastered`, `Revision Due`); 1–5★ confidence rating; live PYQ count badge + `Practice →` deep-link.
   - `TopicDetailsDrawer.jsx`: Monospace cheatsheet, sub-modules checklist, `+1 Hour`/`+2 Hours` effort logger, and curated free YouTube masterclass links (**115 total links**).
   - `FlashcardModal.jsx`: **5-Min Formula & Cheatsheet Flashcards** active-recall deck built from `keyConcepts` & `subtopics`, filterable by section and `Revision / In-Progress Only`, with self-grading (`Needs Revision` / `Got It`).

5. **PYQs & Solutions (`practice` — `src/components/QuestionPractice.jsx`)**
   - Built-in bank of **98 questions** (`52` CAT, `25` XAT, `21` GMAT Focus) covering **78 / 78 (100%)** of syllabus topics, plus `6` SVG diagrams (`QuestionDiagram.jsx`) and unlimited custom/OCR questions.
   - **Split-Pane Set Workspace** (`SetSplitView.jsx`): Groups multi-question RC/DILR/DM/MSR sets (`6` built-in sets: `4` CAT 4-Q sets, `1` XAT 4-Q DM case, `1` GMAT Focus 3-Q MSR set) into a sticky left pane and right stepper + `QuestionCard`.
   - **Socratic Hint Mode** (`QuestionActionFooter.jsx` + `QuestionCard.jsx` + `getSocraticHint` in `gemini.js`): Pre-submission progressive 3-step nudges (with offline deterministic concept/pitfall/setup fallback when no API key is configured) without spoiling final options/answers.
   - **Per-Question ABC Triage Stopwatch** (`useQuestionTimer.js`): Auto-starts on active unsubmitted card, pauses on `visibilitychange`, stops on submit, saves `timeSpentSec`, and displays `<90s` / `90–150s` / `>150s` triage badges.
   - **Mouse-Only CAT Calculator** (`CatCalculatorModal.jsx`): Draggable modal (`MC/MR/MS/M+/M-`, `←`, `CE`, `C`, `+/-`, `√`, `%`, `1/x`) that suppresses keyboard digit/operator input (`Escape` closes).
   - **Full-Length & Timed Mock Simulator** (`TimedDrillMode.jsx` + `simulatorHelpers.js`): Full-screen lazy-loaded simulator supporting mini-drills (`10 Qs/20m`, `2 Sets/20m`), `40-min Sectional` (with topic targeting), and **Locked Full-Length Exam Mocks** (**120m CAT 3×40m**, **210m XAT 4-section w/ skip penalty**, **135m GMAT Focus 3×45m w/ 205–805 estimate**), sequential/unattempted-first/shuffled ordering preserving atomic `groupId` sets, TCS iON 5-state palette, and 1-click **`Bookmark N Mistakes to Notebook`**.
   - **5-Way Filtering, Keyboard Shortcuts & 4-Tier Solutions**: Filters (`Section`, `Difficulty`, `Attempt Status`, `Year 2020–2024`, plus deep-linked `topicFilterForPractice`); shortcuts (`1–5`, `Enter`, `B`, `S`, `←/→`); KaTeX rendering (`MathText.jsx`); confetti on correct; 4-tier `SolutionDrawer` (`Step-by-Step`, `Exam Pro Shortcut`, `Core Concept`, `Trap Alerts`).
   - **Multimodal AI Importer & Canvas Diagram Cropper** (`AddQuestionModal.jsx`, `ScreenshotDropzone.jsx`, `src/utils/gemini.js`): Clipboard paste (`Ctrl+V`), drag-and-drop, file picker; interactive HTML5 Canvas cropper compressing diagrams to `<100KB` WebP `Blob`s in IndexedDB (`mediaBlobs`); Gemini `2.5-flash` Vision OCR -> KaTeX transcription, auto-tagging, answer key, and 4-tier solution.

6. **Mistake Notebook (`notebook` — `src/components/MistakeNotebook.jsx`)**
   - Automatically indexes union of incorrect attempts and bookmarked questions (`getNotebookQuestionIds`).
   - **4-Stage SRS Scheduler** (`src/services/srsScheduler.js`): `Stage 0 → +3d → Stage 1 → +7d → Stage 2 → +21d → Stage 3 → Mastered (Stage 4)`; any incorrect blind re-test resets to `Stage 0 (+1 day)`.
   - `RootCauseChart.jsx`: Interactive horizontal stacked bar + clickable legend chips for 5 root causes + `General Review`.
   - **AI Mistake Pattern Coach** (`diagnoseMistakePatterns` in `gemini.js`): Batches up to 20 logged mistakes (topic, section, difficulty, root cause, `timeSpentSec`, notes) to `gemini-2.5-flash` for Executive Diagnosis, Blind Spots, and a 3-Point Weekly Corrective Plan.
   - Inline blind re-test mode (`InlineRetestArea.jsx`), reflection notes (`MistakeReflectionNotes.jsx`), shortcut reminders, and 1-click jump to Practice.

7. **Mock Scorecards (`mocks` — `src/components/MockScorecard.jsx`)**
   - **Schema-Driven Multi-Exam Logger** (`LogMockModal.jsx` + `mocksHelper.js`):
     - **CAT (`/198`)**: `+3 / -1 / 0 TITA` across `VARC`, `DILR`, `QA`.
     - **XAT (`/75`)**: `+1 / -0.25` across `VALR`, `DM`, `QADI` + `-0.1` skip penalty beyond `8` free unattempted Qs.
     - **GMAT Focus (`205–805`)**: `60–90` sectional scaled inputs across `QR`, `VR`, `DI` mapped to `205–805` in steps of 10.
   - `MockTrendChart.jsx`: Responsive SVG dual-line chart plotting chronological Timed Score vs Untimed Capability Score with shaded Panic Delta gap and hover readout.

8. **Resources (`resources` — `src/components/ResourcesGuide.jsx`)**
   - Historical CAT 2020–2024 score-vs-percentile benchmarks, authentic past paper links (`2IIM`, `IIM Official`, `Cracku`), recommended educator channels, and multi-exam schema overview.

### 2.2 Persistence, Sync & Platform Layer
- **Storage Keys (`src/services/storageService.js`)**:
  - `localStorage`: `CATPREP_USER_DATA_V1` (lightweight prefs, `dailyLogs`, `topicProgress`, `bookmarkedQuestions`, `streak`, `weeklyPlanner`, `sprintChecklist`, `domainUpdatedAt`), `catprep_study_plans_v1` (multi-track plans state), `CATPREP_GEMINI_API_KEY` (BYOK Gemini key), `CATPREP_MIGRATED_IDB_V1` (one-time migration flag).
  - **IndexedDB (`CatPrepDB` v1 via Dexie in `src/services/db.js`)**: Tables `customQuestions`, `mediaBlobs`, `attempts`, `mocks`.
  - **Backup/Restore**: v2 JSON export (`catprep_backup_YYYY-MM-DD.json`) embeds `userData`, `studyPlans`, and all 4 IndexedDB tables (with `mediaBlobs` base64-encoded); importer handles both v2 and legacy v1 flat backups.
- **Cloud Sync (`src/utils/cloudSync.js` + `src/context/AuthContext.jsx`)**:
  - Optional Firebase Spark Google OAuth + Cloud Firestore `users/{uid}` with `1500ms` debounced saves.
  - Per-domain `domainUpdatedAt` conflict guardrails across 6 domains: `syllabus`, `mocks`, `mistakes`, `plans`, `daily`, `settings`.
- **PWA (`vite.config.js` + `index.html`)**: Workbox `generateSW` (`autoUpdate`), `32` precached assets (including KaTeX `woff2` fonts), installable manifest (`AptiPrep`).

---

## 3. Built-In Curriculum & Question Bank Coverage Audit

Measured directly from `src/data/examsData.js` and `src/data/questionsData.js`:

| Exam | Sections | Modules | Topics | Lectures Coverage | Built-In Qs | Topics With Built-In Qs | Highlights & Visuals |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **CAT** | 3 (`qa`, `dilr`, `varc`) | 10 | 40 | **80 links** (`40/40` topics) | **52** (`41 MCQ`, `11 TITA`; `4` × 4-Q sets) | **40 / 40** (`100%`) | `6` SVG visual diagrams (`QuestionDiagram.jsx`) across Geometry & DILR |
| **XAT** | 4 (`xat-dm`, `xat-val`, `xat-qadi`, `xat-gk`) | 12 | 21 | **22 links** (`21/21` topics) | **25** (`25 MCQ`) | **21 / 21** (`100%`) | Includes `group-xat-dm-factory-ethics` 4-Q split-pane Decision Making case |
| **GMAT Focus** | 3 (`gmat-qr`, `gmat-vr`, `gmat-di`) | 9 | 17 | **17 links** (`17/17` topics) | **21** (`21 MCQ`) | **17 / 17** (`100%`) | Includes `group-gmat-di-msr-ev` 3-Q split-pane Multi-Source Reasoning set |
| **Total** | **10** | **31** | **78** | **119 links** (`78/78`) | **98** | **78 / 78** (`100%`) | **6 linked question groups, 6 SVG diagrams** |

---

## 4. Resolved Gaps & Architecture Milestones

All persistence, feature, UX, bundle-splitting, curriculum, and CI/CD gaps from the v1.1 roadmap have been resolved:

- **Live Import & Cloud Sync (`studyPlans`, `customFlashcards`, Opt-In `mediaBlobs`)**: `importUserDataJSON` and `syncOnLogin` emit `STUDY_PLANS_UPDATED_EVENT` to hydrate `useStudyPlans` live; `DOMAIN_FIELD_GROUPS.plans` includes `studyPlans`, `DOMAIN_FIELD_GROUPS.syllabus` includes `customFlashcards`, and `syncMediaBlobsWithCloud` supports size-capped Firestore diagram sync (`SettingsModal` opt-in).
- **Simulator, Mock Autopsy & Analytics Completeness**: `TimedDrillMode` supports 120m CAT / 210m XAT / 135m GMAT Focus locked full-length mocks plus topic/shuffled/unattempted ordering; `LogMockModal` supports editing past mock autopsies (`editingMock`); `DashboardTracker` includes `ActivityHeatmapCard` and `SyllabusManager` includes `TopicAccuracyCard`.
- **Bundle Splitting, Domain Consolidation & Test Coverage**: Feature views and heavy modals load lazily via `React.lazy`, Vite 8 Rolldown `codeSplitting` keeps every bundle chunk `<500 kB`, `src/components/features/` was consolidated cleanly into `src/components/<domain>/` + `src/components/StudyPlanner.jsx`, and Vitest covers `10` suites (`37` tests) alongside `.github/workflows/deploy.yml` verification gates.

---

## 5. Phased Execution History (All Phases Complete ✅)

### Phase A — Quick Fixes, Data Hygiene & Core Polish (P0) ✅ Completed
- [x] **Fix `SprintPlansView` Countdown & Multi-Exam Awareness**: Bound countdown to `userData.examTargetDates?.[activeExamId]` via shared `computeCountdownParts`, and added XAT/GMAT sprint adaptation banners.
- [x] **Dynamic Daily Streak & Rolling Velocity Engine**: Added `src/services/activityMetrics.js` (`updateStreakOnActivity`, `getDisplayStreak`, `syncDailyActivityStreak`, `calculateRollingVelocity`, `buildActivityHeatmapData`) wired across `App.jsx`, `Header.jsx`, `DashboardTracker.jsx`, and `VelocityForecastCard.jsx`.
- [x] **Unify Practice & Notebook SRS Engine**: Updated `QuestionPractice.jsx` and `QuestionCard.jsx` to invoke `calculateNextSrsState` during re-tests (with `Sync Re-tests to SRS` toggle and inline SRS stage badges).
- [x] **Add Exam Scoping & Topic Filtering**: Scoped `MistakeNotebook` & Dashboard SRS alerts (`CAT/XAT/GMAT Only` vs `All Exams` via `srsScheduler.js`), added dynamic Topic & `2020–2026`+custom Year filters in `PracticeFiltersHeader.jsx`, and added Year input in `AddQuestionModal.jsx`.
- [x] **Add Manual Light / Dark / System Theme Switcher**: Added `ThemeContext`, `@custom-variant dark` in `src/index.css`, pre-hydration FOUC guard in `index.html`, header `ThemeToggle`, and `SettingsModal` selector.
- [x] **Replace `alert()`/`confirm()` with Toast & Confirm Modal Primitives**: Added `FeedbackContext` + `ConfirmModal` across all 10 component files with zero remaining native browser dialogs.
- [x] **Repo Hygiene**: Normalized Prettier formatting (`0` issues), fixed all `230` `oxlint` warnings (`0` errors, `0` warnings—including LaTeX escapes in `questionsData.js`), and removed unused Vite template files (`src/App.css`, `src/assets/hero.png`, `react.svg`, `vite.svg`).

### Phase B — Full Exam Simulator, Mock Autopsy & Rich Analytics (P1) ✅ Completed
- [x] **Full-Length Multi-Section Exam Simulator**: Extended `TimedDrillMode` + `simulatorHelpers.js` for 120-min CAT (`40m VARC → 40m DILR → 40m QA` locked), 210-min XAT (`VALR + DM + QADI + GK` with skip penalty), and 135-min GMAT Focus (`QR + VR + DI` scaled `205–805`), plus Sequential / Unattempted-First / Shuffled set-preserving builders & topic targeting.
- [x] **Post-Mock Autopsy Editor (`editingMock`)**: Enabled editing logged mock reports via `MockReportCard.jsx` + `LogMockModal.jsx` so untimed capability scores and section breakdowns can be refined after a 1:2 autopsy.
- [x] **Historical Activity Heatmap & Topic Accuracy Matrix**: Added `ActivityHeatmapCard.jsx` (16-week daily study heatmap) and `TopicAccuracyCard.jsx` (weakest-first accuracy & average time matrix with 1-click practice drill links).
- [x] **Multi-Exam Resources Hub**: Extended `ScorePercentileTable`, `PastPapersRepository`, `VideoMasterclassesList`, and `resourcesData.js` in `ResourcesGuide` with interactive CAT / XAT / GMAT Focus tabs.
- [x] **Live v2 Backup Hydration for Study Plans**: Added `STUDY_PLANS_UPDATED_EVENT` so `useStudyPlans` refreshes immediately after v2 backup imports and cloud sync merges.

### Phase C — Curriculum Depth, Media Sync & Cloud Completeness (P1/P2) ✅ Completed
- [x] **Cloud Sync for Multi-Track Study Plans (`studyPlans`) & `customFlashcards`**: Added `studyPlans` under `domainUpdatedAt.plans` and `customFlashcards` under `domainUpdatedAt.syllabus` in `cloudSync.js` + live hydration in `App.jsx`.
- [x] **Optional Cross-Device Diagram Sync (`mediaBlobs`)**: Added `syncMediaBlobsWithCloud(uid)` storing `<200KB` WebP base64 records in Firestore `users/{uid}/media/{blobId}` with opt-in toggle in `SettingsModal.jsx`.
- [x] **Complete XAT & GMAT Focus Curriculum Content (`100%` Topic & Lecture Coverage)**:
  - Added curated lectures to all `4` XAT GK topics (`21/21` XAT topics covered).
  - Expanded XAT question bank to `25` Qs covering `21/21` topics (including `group-xat-dm-factory-ethics` 4-Q Decision Making case).
  - Expanded GMAT Focus question bank to `21` Qs covering `17/17` topics (including `group-gmat-di-msr-ev` 3-Q Multi-Source Reasoning set).
- [x] **Built-In SVG Geometry & DI Visuals**: Added `QuestionDiagram.jsx` (`cone-spheres`, `bar-chart`, `pie-chart`, `venn-3`, `network-graph`, `cube-grid`) across `6` built-in CAT Geometry & DILR questions.
- [x] **Custom Flashcards & Formula Notes**: Extended `FlashcardModal.jsx`, `SyllabusManager.jsx`, and `NotebookQuestionHeader.jsx` so users can create personal flashcards inline or convert Mistake Notebook takeaways via 1-click `To Flashcard`.

### Phase D — Performance, Architecture Consolidation & Advanced AI (P2) ✅ Completed
- [x] **Bundle Splitting & Performance Optimization**: Lazy-loaded heavy routes (`App.jsx`) and modals (`TimedDrillMode`, `FlashcardModal`, `SettingsModal`, `FirebaseSetupModal`), and configured Vite 8 Rolldown `codeSplitting` in `vite.config.js` so all chunks remain `<500 kB`.
- [x] **Architecture Consolidation**: Migrated `ActivePlanWidget.jsx` into `src/components/dashboard/` and `features/planner/*` into `src/components/planner/` + `src/components/StudyPlanner.jsx`, removing `src/components/features/`.
- [x] **Expanded Automated Test Pyramid & CI**: Grew Vitest coverage to `10` suites (`37` tests) and configured `.github/workflows/deploy.yml` with `verify` (`lint`, `format:check`, `test`, `build`) and `deploy` jobs.
- [x] **Next-Gen AI Study Workflows & Calendar Export**:
  - **Socratic Hint Mode**: Added progressive 3-step `getSocraticHint` (Gemini 2.5 Flash + deterministic offline fallback) in `QuestionActionFooter.jsx` & `QuestionCard.jsx`.
  - **AI Adaptive Weekly Schedule**: Added `generateAdaptiveScheduleAdvice` in `gemini.js` & interactive coach recommendations inside `RestWeeklyView.jsx`.
  - **`.ics` Calendar Export**: Added `src/utils/icsExport.js` generating RFC 5545 `.ics` downloads for SRS mistake reviews (`NotebookHeader.jsx`) and weekly study/mock slots (`PlannerHeaderBanner.jsx`).
