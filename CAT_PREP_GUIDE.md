# CAT Master Preparation Blueprint & Resource Architecture

A strategic, multi-phase framework designed for **CAT (Common Admission Test)** and architected for seamless extension to other competitive aptitude examinations (**XAT, GMAT, GRE, GATE**).

---

## 1. CAT Examination Structure & Scoring Blueprint

| Section | Questions | Time Limit | Question Types | Marking Scheme | 99th Percentile Target Score (Approx) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **VARC** (Verbal Ability & Reading Comprehension) | 24 | 40 mins | 16 RC, 8 VA | +3 for correct, -1 for wrong MCQ, 0 for TITA | ~38 - 42 marks (~14 net correct) |
| **DILR** (Data Interpretation & Logical Reasoning) | 20-22 | 40 mins | 4-5 Sets (4-5 Qs/set) | +3 for correct, -1 for wrong MCQ, 0 for TITA | ~28 - 32 marks (2 to 2.5 full sets) |
| **QA** (Quantitative Aptitude) | 22 | 40 mins | Arithmetic, Algebra, Geom, Numbers, Modern | +3 for correct, -1 for wrong MCQ, 0 for TITA | ~32 - 36 marks (~11-12 net correct) |
| **Total** | **66** | **120 mins** | **~48 MCQ, ~18 TITA** | **Max Marks: 198** | **Overall 99%ile: ~85 - 95 marks (~45-50% raw score)** |

> [!IMPORTANT]
> **Key CAT Insight**: CAT is an exam of **selection**, not completion. Achieving a 99th percentile does **not** require attempting 100% of the paper; it requires scoring ~45% to 50% net marks with high accuracy (85%+).

---

## 2. Exhaustive Syllabus & High-Yield Weightage Matrix

### Section A: Quantitative Aptitude (QA)
QA questions follow a Pareto distribution: ~70% of the questions consistently emerge from **Arithmetic** and **Algebra**.

```mermaid
flowchart TD
    QA["Quantitative Aptitude (22 Qs)"]
    QA --> AR["Arithmetic (8-9 Qs, ~40%)\n*HIGH ROI - Master First*"]
    QA --> AL["Algebra (6-8 Qs, ~30%)\n*CRITICAL for 95+ %ile*"]
    QA --> GE["Geometry & Mensuration (3-4 Qs, ~15%)\n*Formula & Visualization*"]
    QA --> NS["Number Systems (1-2 Qs, ~8%)\n*Concept-Heavy*"]
    QA --> MM["Modern Math (1-2 Qs, ~7%)\n*Combinatorics & Prob*"]

    AR --> AR1["Percentages & Profit/Loss"]
    AR --> AR2["Ratio, Proportion, Variation"]
    AR --> AR3["Averages, Mixtures & Alligations"]
    AR --> AR4["Time & Work (Pipes, Wages)"]
    AR --> AR5["Time, Speed & Distance (Races, Circular, Relative)"]

    AL --> AL1["Linear Equations & Integral Roots"]
    AL --> AL2["Quadratic Equations & Polynomials"]
    AL --> AL3["Inequalities & Modulus"]
    AL --> AL4["Logarithms, Surds & Indices"]
    AL --> AL5["Progressions (AP, GP, HP, AGP)"]
    AL --> AL6["Functions, Graphs, Maxima/Minima"]
```

### Section B: Data Interpretation & Logical Reasoning (DILR)
Since 2020, CAT DILR has shifted from traditional standard bar charts to **unconventional, puzzle-based reasoning and hybrid quant-reasoning sets**.

1. **Logical Reasoning (Core)**:
   - Complex Seating Arrangements (Linear, Circular, Bi-directional)
   - Matrix Matchings (Multi-variable assignments)
   - Games & Tournaments (Round-Robin, Knockout, Seeding, Margin of Victory)
   - Truth-Liar Binary Logic (Alternators, Knights & Knaves)
   - Routes, Networks & Bottlenecks
   - Cubes, Cuts & Colored Faces
2. **Data Interpretation & Hybrid Quant-DI**:
   - Missing Value Tables & Constraints
   - Venn Diagrams (3-Set and 4-Set Maxima-Minima optimization)
   - Caselets with algebraic constraints
   - Scatter plots, Cumulative Frequency, Bubble charts

### Section C: Verbal Ability & Reading Comprehension (VARC)
1. **Reading Comprehension (16 Questions, 4 Passages $\times$ 4 Qs)**:
   - Passages sourced from Aeon Essays, The Guardian, The Atlantic, Smithsonian, Project Syndicate.
   - Domains: Philosophy & Ethics, Sociology & Anthropology, Science & Technology, Economics & History.
   - Question Types: Primary Purpose, Inference, Central Argument, Author's Tone, Paradox/Flaw Identification.
2. **Verbal Ability (8 Questions)**:
   - Para Jumbles (4 sentences, TITA/MCQ)
   - Para Summary (Extracting the core argument without distortion)
   - Para Completion (Selecting the logically succeeding closing sentence)
   - Odd Sentence Out (Pinpointing the contextual outlier)

---

## 3. High-Quality Previous Year Question (PYQ) Sources

| Resource Name | Coverage | Access Model | Best Used For |
| :--- | :--- | :--- | :--- |
| **IIM Official CAT Past Papers** | 2017 – 2024 (Slots 1, 2, 3) | Free / Public Domain | Authentic exam interface feel and official answer keys |
| **2IIM Question Bank** | 2017 – 2024 slot-wise | Free (No login required) | Detailed video solutions + alternative algebraic shortcuts |
| **Cracku Daily Target & Past Papers** | CAT 2000 – 2024 | Free past papers with solutions | Section-wise & topic-wise filtered practice |
| **Bodhee Prep** | VARC special focus | Free articles & solved RCs | Passage breakdown and tone analysis |
| **Takshzila / Elites Grid** | DILR & Quant playlists | Free YouTube archives | Unconventional DILR sets and algebraic shortcut techniques |

---

## 4. Problem-Solving Methodology: "How to Solve" Framework

To maximize score per minute, solutions must adhere to the **3-Tier Analysis Model**:

```mermaid
flowchart LR
    A["Raw Question"] --> B["Tier 1: Core Concept\n(Formulas & First Principles)"]
    B --> C["Tier 2: Standard Step-by-Step\n(Rigorous Algebraic Derivation)"]
    C --> D["Tier 3: Exam Pro-Shortcuts\n(Option Elimination, Extreme Values, Bounds, Symmetry)"]
    D --> E["Trap Alerts\n(Common Pitfalls & Why Options B/C are Distractors)"]
```

1. **Option Elimination**: Test options against boundary conditions (e.g., $n=1$, $x=0$, parity, divisibility checks).
2. **Scale / Extreme Values**: Substitute simple whole numbers that satisfy constraints.
3. **Geometric Visualization**: Draw accurately scaled diagrams; often symmetry reveals angles and lengths without cumbersome trigonometric expansion.
4. **DILR Anchor Method**: Identify the one fixed constraint in a puzzle (e.g., "Person X never sits next to Y") and branch into at most 2 candidate cases.

---

## 5. Daily Tracker: Metrics That Drive a 99th Percentile

A high-yield daily tracker balances **Volume**, **Accuracy**, and **Syllabus Velocity**:

$$\text{Daily Velocity} = \text{Questions Solved} \times \text{Accuracy Rate (\%)} - \text{Penalty for Unanalyzed Errors}$$

### Recommended Daily Target:
- **Questions**: 25 – 35 questions/day (or 1 full DILR set + 2 RCs + 15 Quant questions).
- **Time Commitment**: 2.5 to 3.5 hours on weekdays; 5 hours on weekends.
- **Accuracy Benchmark**: $> 80\%$ on untimed practice; $> 65\%$ on timed mocks.
- **Error Notebook Rule**: Every wrong or bookmarked question is logged in the Mistake Notebook with a root cause (*Missing / Weak Concept*, *Calculation Slip*, *Misread Question Statement*, *Formula Forgotten*, *Time Pressure / Guess*), reflection notes, and a **3d → 7d → 21d Spaced Repetition (SRS)** blind re-test schedule.

---

## 6. Multi-Exam Architecture (Implemented & Future Extensibility)

The data model (`src/data/examsData.js`, `src/data/questionsData.js`, and `src/components/mocks/mocksHelper.js`) is schema-driven via `scoringModel` and hierarchical `sections → modules → topics`:

```mermaid
classDiagram
    class Exam {
        +string id
        +string name
        +string tagline
        +int durationMinutes
        +int totalQuestions
        +int targetScore99ile
        +string defaultTargetDate
        +ScoringModel scoringModel
        +Section[] sections
    }
    class Section {
        +string id
        +string shortName
        +string name
        +int questionsCount
        +int durationMinutes
        +Module[] modules
    }
    class Module {
        +string id
        +string title
        +int estimatedHours
        +Topic[] topics
    }
    class Topic {
        +string id
        +string title
        +string weightage
        +string difficulty
        +int hoursNeeded
        +string keyConcepts
        +string[] subtopics
        +Lecture[] lectures
    }
    class Question {
        +string id
        +string examId
        +string sectionId
        +string topicId
        +string groupId
        +int year
        +string slot
        +string type
        +string difficulty
        +Solution solution
    }
    Exam --> Section
    Section --> Module
    Module --> Topic
    Topic ..> Question
```

- **CAT (Implemented)**: 3 sections (`QA`, `DILR`, `VARC`), 10 modules, 40 topics (`40/40` covered by `52` built-in PYQs, `80` curated lectures & `6` SVG visuals), raw `+3 / -1 / 0 TITA` (`/198`) scoring.
- **XAT Module (Implemented)**: 4 sections (`DM`, `VAL`, `QADI`, `GK`), 12 modules, 21 topics (`21/21` with `22` curated lectures, `21/21` with `25` built-in Qs incl. 4-Q split-pane DM case), raw `+1 / -0.25` (`/75`) scoring with `-0.1` unattempted skip penalty beyond `8` free skips.
- **GMAT Focus Module (Implemented)**: 3 sections (`QR`, `VR`, `DI`), 9 modules, 17 topics (`17/17` with `17` curated lectures, `17/17` with `21` built-in Qs incl. 3-Q MSR Data Insights case), scaled `60–90` sectional inputs mapped to `205–805`.
- **GRE / GATE (Future Extensibility)**: Plug in vocabulary-rich verbal or engineering math modules and scoring models directly into `src/data/examsData.js` and `mocksHelper.js` (see [`ROADMAP.md`](ROADMAP.md)).

---

## 7. Sprint Roadmaps & Countdown Blueprints (3M / 1M / 1W)

For detailed, research-backed countdown execution strategies across various time horizons before exam day, refer to the master sprint guide:

👉 **[CAT Master Sprint Plans Guide (3-Month, 1-Month & 1-Week Blueprints)](file:///d:/Dev/CatPrep/CAT_SPRINT_PLANS.md)**

### Key Countdown Horizons:
1. **3-Month Master Sprint (90 Days / ~400 Hours)**: High-ROI concept dominance (Arithmetic + Algebra), 2017–2024 authentic DILR set consolidation, and 15–20 full mocks with 1:2 test-to-analysis forensic autopsies.
2. **1-Month Lockdown Sprint (30 Days)**: Peak execution, 2 slot-timed mocks/week, 5-minute DILR set selection rule, ABC question triage, zero new chapters, and confidence preservation.
3. **1-Week Countdown Protocol (D-7 to D-Day)**: Baseline mock on D-7, error log purge, formula flashcards, logistics clearance (admit card + original ID), complete study shutdown on D-1, and 120-minute exam hall execution playbook.
4. **Curated Free Internet Directory**: Direct links to top free channels and portals: **Rodha** (concept video theory), **Cracku** (free mocks & daily targets), **2IIM** (free authentic past paper solutions), **Elites Grid** (DILR puzzle mastery), **Takshzila** (free fundabooks), **Bodhee Prep / Gejo Speaks** (VARC), and the **Official IIM Mock Simulator**.

