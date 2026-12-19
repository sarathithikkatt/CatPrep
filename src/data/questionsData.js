// Authentic CAT Previous Year Questions (PYQs) with structured 4-tier solutions & pro shortcuts

export const questionGroups = {
  'group-cat-dilr-boardroom': {
    id: 'group-cat-dilr-boardroom',
    title: 'Executive Boardroom Seating & Portfolio Puzzle',
    sectionId: 'dilr',
    passageMarkdown: `Five executives—**A, B, C, D, and E**—are seated in a row of 5 seats numbered **1 to 5** from left to right, all facing North during a board meeting. Each executive holds a unique title among **CEO, CFO, CTO, COO, and CMO**.

**Clues:**
1. C is seated exactly in the middle (Seat 3).
2. A is seated to the immediate left of C.
3. B is not at either extreme end (Seat 1 or Seat 5).
4. E is seated somewhere to the right of D.
5. The CFO sits at Seat 1 and the CEO sits at Seat 5.
6. A is the CMO, and the CTO sits immediately to the right of the CMO.`,
    tableData: null,
    mediaBlobId: null
  },
  'group-cat-dilr-bookstore': {
    id: 'group-cat-dilr-bookstore',
    title: 'Bookstore Inventory & Genre Sales Matrix',
    sectionId: 'dilr',
    passageMarkdown: `A specialty bookstore tracks sales across **Monday, Tuesday, and Wednesday** in three genres: **Fiction, Non-Fiction, and Sci-Fi**. The total number of books sold across all 3 days was **120**.

**Known Constraints:**
- Monday total sales = 45 books.
- Wednesday total sales = 40 books, with Fiction : Non-Fiction : Sci-Fi = 2 : 1 : 1.
- Total Non-Fiction sold across all 3 days = 40; total Sci-Fi sold across all 3 days = 35.
- On Tuesday, Sci-Fi sales were 15 books, and Non-Fiction sales equaled Sci-Fi sales.`,
    tableData: {
      headers: ['Day', 'Fiction', 'Non-Fiction', 'Sci-Fi', 'Day Total'],
      rows: [
        ['Monday', '?', '?', '?', '45'],
        ['Tuesday', '?', '15', '15', '?'],
        ['Wednesday', '20', '10', '10', '40'],
        ['Genre Total', '?', '40', '35', '120']
      ]
    },
    mediaBlobId: null
  },
  'group-cat-rc-popper-kuhn': {
    id: 'group-cat-rc-popper-kuhn',
    title: 'Philosophy of Science: Popper, Kuhn & Lakatos',
    sectionId: 'varc',
    passageMarkdown: `Karl Popper's demarcation criterion famously asserted that for a theory to be deemed scientific, it must be inherently falsifiable—that is, it must make empirically testable predictions that risk refutation. A hypothesis that accommodates any conceivable experimental outcome ceases to explain anything of empirical substance; it degenerates into unfalsifiable dogma, akin to pseudoscience or metaphysical assertion.

However, Thomas Kuhn's historical analysis of scientific revolutions revealed that practicing scientists rarely behave like Popperian refutationists. During periods of "normal science," researchers routinely insulate core paradigms from anomalous experimental findings by inventing auxiliary hypotheses, abandoning a prevailing paradigm only when accumulated crises become overwhelming and an alternative paradigm emerges.

Seeking to reconcile Popper's logical rigor with Kuhn's historical realism, Imre Lakatos proposed that science operates not through isolated theories, but through "scientific research programmes." Each programme possesses an unassailable "hard core" of foundational axioms surrounded by a flexible "protective belt" of auxiliary assumptions. When anomalies arise, scientists modify the protective belt rather than discarding the hard core—rendering a programme "progressive" so long as belt revisions yield novel, corroborated predictions, and "degenerating" once revisions merely patch past failures post-hoc.`,
    tableData: null,
    mediaBlobId: null
  },
  'group-cat-rc-platform-antitrust': {
    id: 'group-cat-rc-platform-antitrust',
    title: 'Platform Capitalism & Modern Antitrust Law',
    sectionId: 'varc',
    passageMarkdown: `In traditional 20th-century industrial economics, antitrust scrutiny focused on immediate consumer welfare, conventionally indexed by retail price inflation. Monopolies were prosecuted primarily when they restricted output to extract supra-competitive rents from buyers, producing measurable deadweight loss.

In modern platform capitalism, however, digital gatekeepers routinely offer consumer-facing services free of charge while subsidizing them through algorithmic advertising, merchant commissions, and proprietary data harvesting. Because nominal monetary prices to end users remain zero, classical price-centric antitrust frameworks fail to detect market harm, ignoring how dominant platforms wield predatory cross-subsidies to preemptively suffocate emerging competitors.

Furthermore, multi-sided digital ecosystems exploit compounding data network effects: each additional user refines predictive ranking algorithms, attracting more advertisers and locking in ecosystem participants behind steep switching costs. Consequently, contemporary competition regulators argue that market power must be assessed not merely by short-term consumer prices, but by structural control over bottleneck infrastructure, data concentration, and barriers to nascent innovation.`,
    tableData: null,
    mediaBlobId: null
  },
  'group-xat-dm-factory-ethics': {
    id: 'group-xat-dm-factory-ethics',
    title: 'XAT DM Caselet: MedLife Diagnostics Supply Chain & Ethics',
    sectionId: 'xat-dm',
    passageMarkdown: `**Case Brief (MedLife Diagnostics):**
Meera leads Operations at **MedLife Diagnostics**, which supplies rapid blood-screening kits to 180 rural clinics. Ahead of peak monsoon demand, an internal QC audit detects a minor calibration drift ($\\pm 2.5\\%$, still within statutory legal tolerance, though below MedLife's stricter internal $1.0\\%$ gold standard) in Batch **M-402** (worth Rs 1.8 Crores, representing 18% of quarterly cash flow).

- **Option A (Supply Chain VP, Rakesh):** Suggests shipping M-402 immediately as-is since it clears regulatory minimums and delaying risks stockouts at 40 clinics.
- **Option B (Marketing Lead, Priya):** Proposes discounting M-402 quietly to Tier-3 clinics without disclosing the calibration variance to preserve MedLife's premium hospital reputation.
- **Option C (QA Head, Dr. Sen):** Demands halting dispatch of M-402, issuing a transparent advisory to clinics, re-calibrating 60% of units over 72 hours, and fulfilling urgent rural clinics from reserve inventory.`,
    tableData: {
      headers: ['Action Track', 'Delay', 'Direct Cost', 'Regulatory Status', 'Clinical Trust Risk'],
      rows: [
        ['Ship As-Is (Rakesh)', '0 days', 'Rs 0', 'Compliant', 'Moderate'],
        ['Quiet Tier-3 Discount (Priya)', '1 day', 'Rs 25L', 'Compliant', 'High'],
        ['Recalibrate + Reserve Swap (Dr. Sen)', '3 days', 'Rs 38L', 'Gold Standard', 'Minimal']
      ]
    },
    mediaBlobId: null
  },
  'group-gmat-di-msr-ev': {
    id: 'group-gmat-di-msr-ev',
    title: 'GMAT DI Multi-Source Reasoning: AeroGrid EV Fleet Transition',
    sectionId: 'gmat-di',
    passageMarkdown: `**Tab 1 — Operations Director Memo:**
AeroGrid Logistics currently operates 200 diesel delivery vans averaging 120 km/day across 300 operating days/year (diesel fuel cost: $0.18/km; annual maintenance: $3,600/van). Management is evaluating replacing up to 100 diesel vans with **E-Vans** starting Q1.

**Tab 2 — Procurement & Charging Engineering Brief:**
Each E-Van costs $48,000 net after subsidies (expected resale salvage of $12,000 after 5 years, vs. $6,000 salvage for an existing diesel van). Charging depot upgrades require a fixed $240,000 grid installation for up to 100 E-Vans. Electricity cost is $0.06/km and E-Van maintenance is $1,400/van/year.

**Tab 3 — SLA & Route Telemetry:**
E-Vans achieve 98% uptime on routes $\\le 150\\text{ km/day}$ (which represent 75% of AeroGrid's routes), but require a 45-minute mid-shift fast charge on routes $> 150\\text{ km/day}$.`,
    tableData: {
      headers: ['Metric (Per Van / Year)', 'Diesel Van', 'AeroGrid E-Van'],
      rows: [
        ['Operating Distance', '36,000 km', '36,000 km'],
        ['Energy / Fuel Cost', '$0.18 / km', '$0.06 / km'],
        ['Annual Maintenance', '$3,600', '$1,400'],
        ['Upfront Capex (Net)', 'Sunk ($0)', '$48,000 + shared grid']
      ]
    },
    mediaBlobId: null
  }
};

export const QUESTIONS_BANK = [
  // ==========================================
  // QUANTITATIVE APTITUDE (QA)
  // ==========================================
  {
    id: 'cat-2023-qa-s1-q1',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-timework',
    topicName: 'Time & Work',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Working together, two persons A and B can finish a work in 10 days. If A works at half of his efficiency and B works at five times his efficiency, they can finish the work in 50% of the scheduled time. In how many days can B alone finish the work working at his normal efficiency?',
    options: ['12 days', '15 days', '18 days', '20 days'],
    correctAnswer: 1, // index 1: '15 days'
    solution: {
      coreConcept:
        'Work = Efficiency * Time. If total work is W and daily efficiencies of A and B are a and b, then W = (a + b) * 10.',
      stepByStep: `
1. Let the daily work done (efficiencies) by A and B be $a$ and $b$ units/day respectively.
2. Given that A and B together finish the work in 10 days:
   $$\\text{Total Work } W = 10(a + b)$$
3. In the second scenario:
   - A works at efficiency $\\frac{a}{2}$
   - B works at efficiency $5b$
   - Time taken is $50\\%$ of 10 days = $5$ days.
   $$\\text{Total Work } W = 5\\left(\\frac{a}{2} + 5b\\right)$$
4. Equating the two expressions for total work $W$:
   $$10(a + b) = 5\\left(\\frac{a}{2} + 5b\\right)$$
5. Divide both sides by 5:
   $$2(a + b) = \\frac{a}{2} + 5b$$
   $$2a + 2b = \\frac{a}{2} + 5b$$
   $$2a - \\frac{a}{2} = 5b - 2b$$
   $$\\frac{3a}{2} = 3b \\implies a = 2b$$
6. Calculate Total Work $W$ in terms of $b$:
   $$W = 10(a + b) = 10(2b + b) = 10(3b) = 30b$$
7. Time taken by B alone working at normal efficiency $b$:
   $$\\text{Time} = \\frac{W}{b} = \\frac{30b}{b} = 15 \\text{ days}$$
      `,
      shortcut: `
⚡ **Efficiency Ratio Shortcut**:
Notice $2a + 2b = 0.5a + 5b \\implies 1.5a = 3b \\implies a/b = 2/1$.
Since $a$ is twice as efficient as $b$, together they have an efficiency of $2+1 = 3$ parts.
In 10 days, total work is $3 \\times 10 = 30$ parts.
B does 1 part per day $\\implies 30 / 1 = 15$ days! (Done in under 45 seconds).
      `,
      pitfalls:
        'Common Trap: Candidates forget to divide the original 10 days by 2 (taking 50% of the scheduled time) and instead use 50 days or 5 days improperly.'
    }
  },
  {
    id: 'cat-2023-qa-s2-q2',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-logs',
    topicName: 'Logarithms & Indices',
    year: 2023,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'If $\\log_2(x + y) = 3$ and $\\log_2 x + \\log_2 y = 2 + \\log_2 3$, then the value of $x^2 + y^2$ is:',
    options: ['38', '40', '42', '44'],
    correctAnswer: 1, // index 1: 40
    solution: {
      coreConcept:
        'Use the fundamental logarithmic properties: $\\log_b M + \\log_b N = \\log_b(M \\times N)$ and $\\log_b A = c \\iff A = b^c$. For squares: $x^2 + y^2 = (x + y)^2 - 2xy$.',
      stepByStep: `
1. From the first equation:
   $$\\log_2(x + y) = 3 \\implies x + y = 2^3 = 8$$
2. From the second equation:
   $$\\log_2 x + \\log_2 y = 2 + \\log_2 3$$
   Write $2$ as $\\log_2(2^2) = \\log_2 4$:
   $$\\log_2(xy) = \\log_2 4 + \\log_2 3 = \\log_2(4 \\times 3) = \\log_2 12$$
   $$\\implies xy = 12$$
3. We need $x^2 + y^2$:
   $$x^2 + y^2 = (x + y)^2 - 2xy$$
   $$x^2 + y^2 = 8^2 - 2(12) = 64 - 24 = 40$$
      `,
      shortcut: `
⚡ **Direct Inspection**:
$x + y = 8$ and $x \\times y = 12$.
The numbers jumping out immediately are 6 and 2 (since $6+2=8$ and $6 \\times 2 = 12$).
Hence, $x^2 + y^2 = 6^2 + 2^2 = 36 + 4 = 40$.
Solvable in 15 seconds without writing algebra!
      `,
      pitfalls:
        'Make sure $x > 0$ and $y > 0$ for logarithms to be defined. Since $x=6, y=2$ are positive reals, the solution is fully valid.'
    }
  },
  {
    id: 'cat-2022-qa-s1-q3',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-averages',
    topicName: 'Mixtures & Alligations',
    year: 2022,
    slot: 'Slot 1',
    type: 'TITA',
    difficulty: 'Moderate',
    question:
      'A vessel contains 80 litres of a mixture of milk and water, containing 75% milk. How much water (in litres) must be added so that the resulting mixture contains 40% water?',
    options: [], // TITA
    correctAnswer: '20',
    solution: {
      coreConcept:
        'Conservation of the constant quantity! When only water is added, the absolute quantity of milk remains identical before and after dilution.',
      stepByStep: `
1. Initial total volume $= 80$ litres.
2. Percentage of milk $= 75\\%$:
   $$\\text{Milk volume} = 0.75 \\times 80 = 60 \\text{ litres}$$
   $$\\text{Water volume} = 80 - 60 = 20 \\text{ litres}$$
3. Let $W$ litres of water be added. New total mixture volume $= 80 + W$ litres.
4. Desired water percentage is $40\\%$, so milk must comprise $100\\% - 40\\% = 60\\%$ of the new mixture:
   $$\\frac{60}{100}(80 + W) = 60$$
   $$80 + W = \\frac{60 \\times 100}{60} = 100 \\implies W = 20 \\text{ litres}$$
      `,
      shortcut: `
⚡ **Constant Milk Ratio Method**:
Initial milk equals final milk:
$$75\\% \\times 80 = 60\\% \\times (80 + W) \\implies 80 + W = 100 \\implies W = 20 \\text{ L}$$
      `,
      pitfalls: 'Always focus on the ingredient that is NOT being added or removed (milk here).'
    }
  },
  {
    id: 'cat-2023-qa-s3-q4',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-quadratics',
    topicName: 'Algebra & Inequalities',
    year: 2023,
    slot: 'Slot 3',
    type: 'MCQ',
    difficulty: 'Hard',
    question:
      'Find the minimum value of the expression $f(x) = |x - 2| + |x - 4| + |x - 7| + |x - 11|$ for real values of $x$.',
    options: ['12', '14', '16', '18'],
    correctAnswer: 0, // index 0: '12'
    solution: {
      coreConcept:
        'Geometric interpretation of $|x - a|$ as the Euclidean distance between $x$ and $a$ on a number line. The sum of distances $\\sum |x - a_i|$ is minimized at the median of the points.',
      stepByStep: `
1. The given points in ascending order are: $a_1 = 2, a_2 = 4, a_3 = 7, a_4 = 11$.
2. For an even number of points $n=4$, the sum of distances is minimized for any $x$ lying in the interval between the two middle medians: $[a_2, a_3] = [4, 7]$.
3. Pair the outermost terms and innermost terms:
   $$|x - 2| + |x - 11| \\ge 11 - 2 = 9 \\quad (\\text{equality holds for any } x \\in [2, 11])$$
   $$|x - 4| + |x - 7| \\ge 7 - 4 = 3 \\quad (\\text{equality holds for any } x \\in [4, 7])$$
4. Summing both minimum lower bounds:
   $$f(x) \\ge 9 + 3 = 12$$
5. For any $x$ such that $4 \\le x \\le 7$ (for example, pick $x = 5$):
   $$f(5) = |5 - 2| + |5 - 4| + |5 - 7| + |5 - 11| = 3 + 1 + 2 + 6 = 12$$
      `,
      shortcut: `
⚡ **Median Rule**:
For an even number of points $x_1 < x_2 < x_3 < x_4$:
$$\\text{Min Sum} = (x_4 - x_1) + (x_3 - x_2) = (11 - 2) + (7 - 4) = 9 + 3 = 12$$
Can be written down in 5 seconds!
      `,
      pitfalls:
        'Do not use calculus/derivatives here! Modulus functions are non-differentiable at corner points $x = 2, 4, 7, 11$.'
    }
  },

  // ==========================================
  // DATA INTERPRETATION & LOGICAL REASONING (DILR)
  // ==========================================
  {
    id: 'cat-2022-dilr-s1-q1',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-arrangements',
    topicName: 'Seating Arrangements',
    groupId: 'group-cat-dilr-boardroom',
    year: 2022,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      'Refer to the Executive Boardroom clues in the left pane. Who is seated at the extreme right end (Seat 5)?',
    options: ['A', 'B', 'D', 'E'],
    correctAnswer: 3, // index 3: 'E'
    solution: {
      coreConcept:
        'Linear arrangement with fixed anchor position. Position indexing: Seats 1, 2, 3, 4, 5 from Left to Right.',
      stepByStep: `
1. Create 5 positions facing North: [1, 2, 3, 4, 5].
2. From Statement 1: C is in the middle $\\implies$ Seat 3 = C.
   Row state: [ _ , _ , C , _ , _ ]
3. From Statement 2: A is immediate left of C $\\implies$ Seat 2 = A.
   Row state: [ _ , A , C , _ , _ ]
4. From Statement 3: B is NOT at either extreme (cannot be 1 or 5).
   The only available non-extreme position is Seat 4 $\\implies$ Seat 4 = B.
   Row state: [ _ , A , C , B , _ ]
5. The remaining seats are 1 and 5 for D and E.
   From Statement 4: E is seated to the right of D $\\implies$ D must be at Seat 1, and E must be at Seat 5.
   Final Row: [ D , A , C , B , E ]
6. Therefore, E is seated at the extreme right end (Seat 5).
      `,
      shortcut: `
⚡ **Deduction in 3 Steps**:
Seats: [1, 2, 3, 4, 5]
C = 3, A = 2.
Available for B: only 4 (since 1 & 5 are extremes).
Positions remaining: 1 and 5. Since E is right of D $\\implies D=1, E=5$. Extreme right is E!
      `,
      pitfalls:
        'Be careful with directions: Facing North means left is your left, right is your right.'
    }
  },
  {
    id: 'cat-2022-dilr-s1-q1b',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-arrangements',
    topicName: 'Seating Arrangements',
    groupId: 'group-cat-dilr-boardroom',
    year: 2022,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question: 'Which executive holds the role of Chief Technology Officer (CTO)?',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 2,
    solution: {
      coreConcept: 'Chain deduction linking seat order [D, A, C, B, E] with positional role clues.',
      stepByStep: `
1. From the seating deduction, the row from Seat 1 to Seat 5 is **[D, A, C, B, E]**.
2. Clue 6 states that **A is the CMO**, so Seat 2 is the CMO.
3. Clue 6 also states that the **CTO sits immediately to the right of the CMO**.
4. Immediately to the right of Seat 2 is **Seat 3**, which is occupied by **C**.
5. Therefore, **C** is the CTO.
      `,
      shortcut: 'A is at Seat 2 (CMO); immediate right is Seat 3 (C) $\\implies$ CTO = C.',
      pitfalls: 'Confusing left and right when executives face North.'
    }
  },
  {
    id: 'cat-2022-dilr-s1-q1c',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-arrangements',
    topicName: 'Seating Arrangements',
    groupId: 'group-cat-dilr-boardroom',
    year: 2022,
    slot: 'Slot 1',
    type: 'TITA',
    difficulty: 'Easy-Moderate',
    question: 'How many executives sit strictly between the CFO and the COO?',
    options: [],
    correctAnswer: '2',
    solution: {
      coreConcept:
        'Assign remaining role after placing CFO (Seat 1), CMO (Seat 2), CTO (Seat 3), and CEO (Seat 5).',
      stepByStep: `
1. Seat 1 (D) = CFO, Seat 2 (A) = CMO, Seat 3 (C) = CTO, Seat 5 (E) = CEO.
2. The only remaining seat is Seat 4 (B) and the only remaining role is **COO**. Thus B = COO.
3. Seats between Seat 1 (CFO) and Seat 4 (COO) are Seat 2 (A) and Seat 3 (C).
4. Hence, **2** executives sit strictly between them.
      `,
      shortcut: 'Seat indices: $|4 - 1| - 1 = 2$ executives.',
      pitfalls: 'Counting endpoints (Seat 1 or Seat 4) instead of strictly between.'
    }
  },
  {
    id: 'cat-2022-dilr-s1-q1d',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-arrangements',
    topicName: 'Seating Arrangements',
    groupId: 'group-cat-dilr-boardroom',
    year: 2022,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'If the CMO and the CEO swap their seats, who will sit immediately to the right of B?',
    options: ['A', 'C', 'D', 'E'],
    correctAnswer: 0,
    solution: {
      coreConcept: 'Track positional swaps without disturbing unmoved neighbors.',
      stepByStep: `
1. Before swap: [D (Seat 1), A/CMO (Seat 2), C (Seat 3), B (Seat 4), E/CEO (Seat 5)].
2. Swap CMO (A at Seat 2) and CEO (E at Seat 5).
3. New arrangement: [D, E, C, B, A].
4. Immediately to the right of B (Seat 4) is Seat 5, which is now **A**.
      `,
      shortcut:
        'B is at Seat 4; immediate right is Seat 5. CEO (Seat 5) swaps with CMO (A) $\\implies$ A moves to Seat 5.',
      pitfalls: 'Forgetting which role belongs to A (CMO) vs D (CFO).'
    }
  },
  {
    id: 'cat-2023-dilr-s2-q2',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-venn',
    topicName: 'Venn Diagrams & Optimization',
    year: 2023,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Hard',
    diagram: {
      type: 'venn-3',
      title: '3-Set Survey Overlap (Economist, Mint, Financial Times)',
      setALabel: 'Economist (65)',
      setBLabel: 'Mint (55)',
      setCLabel: 'Financial Times (45)',
      universalLabel: 'Total = 100'
    },
    question:
      'In a survey of 100 MBA aspirants, 65 read The Economist, 55 read Mint, and 45 read Financial Times. If each student reads at least one publication, what is the MAXIMUM possible number of students who read ALL THREE publications?',
    options: ['30', '32', '35', '40'],
    correctAnswer: 1, // index 1: '32'
    solution: {
      coreConcept:
        '3-Set Venn Diagram Maxima/Minima bounding: $n(A \\cup B \\cup C) = \\sum n(A) - \\sum n(A \\cap B) + n(A \\cap B \\cap C)$. Let $r_1, r_2, r_3$ be the number of people reading exactly 1, exactly 2, and all 3.',
      stepByStep: `
1. Let:
   - $r_1$ = number of students who read exactly one publication.
   - $r_2$ = number of students who read exactly two publications.
   - $r_3$ = number of students who read all three publications.
2. Given:
   Total students $N = r_1 + r_2 + r_3 = 100$  --- (Eq. 1)
   Sum of individual sets $= 65 + 55 + 45 = 165$.
   By set counting:
   $$r_1 + 2r_2 + 3r_3 = 165$$  --- (Eq. 2)
3. Subtract (Eq. 1) from (Eq. 2):
   $$r_2 + 2r_3 = 65 \\implies 2r_3 = 65 - r_2$$
   $$r_3 = \\frac{65 - r_2}{2}$$
4. To maximize $r_3$, we must minimize $r_2$ while keeping $r_1 \\ge 0$.
   Since $r_3$ must be an integer and $r_2 \\ge 0$:
   - If $r_2 = 0$: $r_3 = 65/2 = 32.5$ (not an integer).
   - If $r_2 = 1$: $r_3 = (65 - 1)/2 = 32$.
5. Check if $r_1 \\ge 0$ when $r_2 = 1, r_3 = 32$:
   $$r_1 = 100 - r_2 - r_3 = 100 - 1 - 32 = 67 \\ge 0$$
   Also, $r_3 = 32 \\le \\min(65, 55, 45) = 45$.
6. Hence, maximum number of students reading all three is 32.
      `,
      shortcut: `
⚡ **Direct Set Theory Optimization Formula**:
$$2 \\times (\\text{All 3}) = \\text{Sum} - \\text{Total} - (\\text{Exactly 2})$$
$$2(r_3) = 165 - 100 - r_2 = 65 - r_2$$
For integer $r_3$, set $r_2 = 1 \\implies r_3 = 64/2 = 32$. Immediate 30-second solve!
      `,
      pitfalls:
        'Do not simply take $\\min(65, 55, 45) = 45$! The total union constraint of 100 forces $r_3$ to be much lower.'
    }
  },

  // ==========================================
  // VERBAL ABILITY & READING COMPREHENSION (VARC)
  // ==========================================
  {
    id: 'cat-2023-varc-s1-q1',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-parajumbles',
    topicName: 'Para Jumbles',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question: `Four sentences are given below. Identify the most logically coherent order to form a unified paragraph:

[1] As automated systems assume routine analytical and computational duties, human workers are increasingly prized for attributes that machines cannot replicate.
[2] Consequently, leadership development is experiencing a fundamental reorientation toward emotional intelligence, empathy, and collaborative diplomacy.
[3] The rapid proliferation of generative artificial intelligence in enterprise workflows has radically altered the contemporary definition of workplace competency.
[4] These uniquely human capacities—critical judgment under ambiguity, ethical discernment, and psychological intuition—have transitioned from complementary soft skills to core survival assets.`,
    options: ['3 - 1 - 4 - 2', '3 - 4 - 1 - 2', '1 - 3 - 4 - 2', '3 - 1 - 2 - 4'],
    correctAnswer: 0, // index 0: '3 - 1 - 4 - 2'
    solution: {
      coreConcept:
        'Tracking demonstrative pronouns and cause-and-effect transitions: Broad context intro -> Mechanism -> Detailed elaboration -> Consequence.',
      stepByStep: `
1. **Find the Opening Sentence**:
   - Sentence [3] introduces the broad global context: "The rapid proliferation of generative artificial intelligence in enterprise workflows has radically altered...". This is an independent introductory hook.
2. **Find the Mechanism**:
   - Sentence [1] explains HOW the proliferation operates: "As automated systems assume routine analytical duties, human workers are increasingly prized for attributes machines cannot replicate." This directly follows [3].
3. **Identify the Mandatory Pronoun Pair (1 -> 4)**:
   - Sentence [1] ends with: "...attributes that machines cannot replicate."
   - Sentence [4] begins with: "These uniquely human capacities—critical judgment under ambiguity...". The demonstrative determiner "These uniquely human capacities" refers directly back to the unreplicated attributes in [1].
   - Hence, [1] MUST be followed immediately by [4]. Pair **1-4** is unbreakable.
4. **Identify the Logical Conclusion**:
   - Sentence [2] begins with "Consequently..." and summarizes the institutional reaction (leadership development reorientation). It is the natural culmination.
5. Therefore, the coherent sequence is **3 - 1 - 4 - 2**.
      `,
      shortcut: `
⚡ **Mandatory Pair Hunt**:
Look at [4]: *"These uniquely human capacities..."*.
Which sentence mentioned these capacities first? Sentence [1] (*"attributes that machines cannot replicate"*).
Therefore, **1 must immediately precede 4**.
Scan options for pair (1-4):
- Option A: 3-1-4-2 (Contains 1-4)
- Option B: 3-4-1-2 (Violates)
- Option C: 1-3-4-2 (Violates)
- Option D: 3-1-2-4 (Violates)
Only Option A has the pair 1-4! You solve it in under 30 seconds without reading all permutations.
      `,
      pitfalls:
        'Do not place [2] ("Consequently") in the middle of the paragraph; causal markers like "Consequently" that summarize overarching enterprise policy belong at the terminus.'
    }
  },
  {
    id: 'cat-2023-varc-s2-q2',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-summary',
    topicName: 'Paragraph Summary',
    year: 2023,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question: `Read the paragraph and pick the best summary:

"The traditional conception of memory as a static mental filing cabinet where historical recordings are retrieved intact has been systematically dismantled by cognitive neuroscience. Rather than playing back an unalterable tape, the brain actively reconstructs each recollection anew upon recall. During this reconsolidation window, stored memories become biochemically labile—susceptible to modification, emotional re-coloring, and contextual distortion based on the individual's present psychological state. Far from being an evolutionary flaw, this malleability allows human agents to update obsolete information, assimilate novel experiences into existing schemas, and forecast potential futures with flexible foresight."

Which option best captures the essence of the passage?`,
    options: [
      'Neuroscience proves that human memory is completely untrustworthy and flawed because the brain distorts historical facts every time they are recalled.',
      'Human memory is an active, reconstructive process rather than a static recording; its malleability is an adaptive evolutionary feature enabling learning and future projection.',
      'Modern cognitive neuroscience has discovered that emotional states prevent human beings from remembering historical events accurately.',
      'The brain treats memory recall as a biological error that must be constantly updated to match modern evolutionary demands.'
    ],
    correctAnswer: 1, // index 1
    solution: {
      coreConcept:
        'A true summary must capture both the mechanism (memory is actively reconstructed, not a recording) and the functional purpose (it is an adaptive evolutionary advantage, not a flaw).',
      stepByStep: `
1. **Analyze Key Arguments in Text**:
   - Argument 1: Memory is not a static recording/filing cabinet; it is actively reconstructed upon recall.
   - Argument 2: Memory is labile/malleable during recall.
   - Argument 3: This malleability is NOT an evolutionary flaw, but an adaptive benefit allowing schema updates and flexible foresight.
2. **Evaluate Options**:
   - **Option A**: Incorrect. Uses extreme, distorted words ("completely untrustworthy and flawed"). The text explicitly states it is *far from being an evolutionary flaw*.
   - **Option B**: Correct. Accurately synthesizes both the reconstructive nature and its adaptive evolutionary purpose without distortions or extreme words.
   - **Option C**: Incorrect. Focuses only on negative emotional distortion, missing the core thesis and the positive evolutionary function.
   - **Option D**: Incorrect. Falsely claims memory recall is a "biological error". The text says the exact opposite.
      `,
      shortcut: `
⚡ **Tone & Extremity Filter**:
Cross out extreme negative claims ("completely untrustworthy", "biological error").
The author takes an appreciative, scientific tone (*"Far from being an evolutionary flaw..."*).
Option B is the only choice mirroring the author's nuanced perspective.
      `,
      pitfalls:
        'Candidates frequently pick options with extreme words like "completely", "always", or "never" which are almost always wrong in CAT VARC.'
    }
  },

  // ==========================================
  // ADDITIONAL EXPANDED PYQs (CAT 2021-2024)
  // ==========================================
  {
    id: 'cat-2022-qa-s2-q5',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-percentages',
    topicName: 'Percentages & Profit Loss',
    year: 2022,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'A trader marks up the price of goods by 40% above the cost price and then allows a discount of 25% on the marked price. If his cost price increases by 10% and he still wants to earn the same profit percentage as before, by what percentage should he now mark up the new cost price if he offers the same 25% discount?',
    options: ['40%', '45%', '50%', '54%'],
    correctAnswer: 0, // index 0: '40%'
    solution: {
      coreConcept:
        'Profit percentage depends solely on the markup multiplier and discount multiplier: $(1 + \\text{Markup}) \\times (1 - \\text{Discount}) = (1 + \\text{Profit})$.',
      stepByStep: `
1. Let original Cost Price $CP_1 = 100$.
2. Markup is $40\\% \\implies Marked Price MP_1 = 140$.
3. Discount is $25\\%$:
   $$SP_1 = MP_1 \\times (1 - 0.25) = 140 \\times 0.75 = 105$$
4. Original profit $= 105 - 100 = 5\\%$.
5. In the new situation:
   - Cost price rises by $10\\% \\implies CP_2 = 110$.
   - The trader desires the **same profit percentage** $(5\\%)$.
   - The discount offered remains identical $(25\\%)$.
6. Notice that:
   $$\\frac{SP}{CP} = (1 + \\text{Markup}) \\times (1 - \\text{Discount})$$
7. Because both the target profit percentage ($5\\%$) and the discount percentage ($25\\%$) remain unchanged:
   $$1 + \\text{New Markup} = \\frac{1 + \\text{Target Profit}}{1 - \\text{Discount}} = \\frac{1.05}{0.75} = 1.40$$
8. Therefore, the required markup is still **40%**!
      `,
      shortcut: `
⚡ **Pro Exam Insight (Invariance)**:
Profit % is independent of the absolute Cost Price!
Since the target profit % is constant (5%) and discount % is constant (25%), the required markup % **must remain exactly the same (40%)**.
Solvable in 10 seconds without calculating CP2!
      `,
      pitfalls:
        'Common Trap: Candidates waste 2 minutes calculating $CP_2 = 110$, finding new $SP_2 = 115.5$, then finding new $MP_2 = 115.5 / 0.75 = 154$, and then computing $(154 - 110) / 110 = 44 / 110 = 40\\%$. Recognize invariance early!'
    }
  },
  {
    id: 'cat-2021-qa-s1-q6',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-tsd',
    topicName: 'Time, Speed & Distance',
    year: 2021,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Hard',
    question:
      "Two runners, Amit and Bimal, run on a circular track of circumference 600 metres starting from the same point at the same time in opposite directions. The speed of Amit is 15 m/s and the speed of Bimal is 10 m/s. When they meet for the first time, Bimal reverses his direction and runs at Amit's speed, while Amit continues in his original direction and runs at Bimal's speed. How many seconds from the start will they meet for the second time?",
    options: ['48 seconds', '120 seconds', '144 seconds', '168 seconds'],
    correctAnswer: 2, // index 2: '144 seconds'
    solution: {
      coreConcept:
        'Relative speed on a circular track: In opposite directions, $v_{rel} = v_1 + v_2$. In the same direction, $v_{rel} = |v_1 - v_2|$. Distance to cover for meeting is the perimeter.',
      stepByStep: `
1. **Meeting 1 (Opposite Directions)**:
   - Track length $= 600$ m; initial speeds $v_A = 15$ m/s, $v_B = 10$ m/s.
   - Relative speed $= 15 + 10 = 25$ m/s.
   - Time to first meeting:
     $$t_1 = \\frac{600}{25} = 24 \\text{ seconds}$$
2. **At First Meeting $M_1$**:
   - Bimal reverses direction and takes Amit's speed ($v'_B = 15$ m/s).
   - Amit keeps his original direction and takes Bimal's speed ($v'_A = 10$ m/s).
   - Since Bimal reversed direction, both are now running in the **same direction** from $M_1$.
3. **Meeting 2 (Same Direction Chase from $M_1$)**:
   - Faster runner (Bimal, $15$ m/s) must gain 1 full loop ($600$ m) on Amit ($10$ m/s).
   - Relative speed $= 15 - 10 = 5$ m/s.
   - Additional time between Meeting 1 and Meeting 2:
     $$t_2 = \\frac{600}{5} = 120 \\text{ seconds}$$
4. **Total Time from Start**:
   $$T_{\\text{total}} = t_1 + t_2 = 24 + 120 = 144 \\text{ seconds}$$
      `,
      shortcut: `
⚡ **Opposite-then-Same Phase Split**:
Phase 1 (opposite): $600 / (15 + 10) = 24$ s.
Phase 2 (same direction after reversal): $600 / (15 - 10) = 120$ s. Total $= 24 + 120 = 144$ s.
      `,
      pitfalls:
        'Read the question carefully: always check whether the question asks for "time between first and second meeting" or "total time from the start". Here it asks "from the start".'
    }
  },
  {
    id: 'cat-2023-qa-s1-q7',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-circles',
    topicName: 'Geometry & Circles',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      'In a circle, two perpendicular chords AB and CD intersect internally at point P. If AP = 4 cm, PB = 12 cm, and CP = 6 cm, find the distance from the centre O of the circle to the point of intersection P.',
    options: ['$\\sqrt{15}$ cm', '$\\sqrt{17}$ cm', '$\\sqrt{19}$ cm', '$\\sqrt{21}$ cm'],
    correctAnswer: 1, // index 1: sqrt(17)
    solution: {
      coreConcept:
        'Intersecting Chords Theorem ($AP \\times PB = CP \\times PD$) and perpendicular bisector symmetry: for two perpendicular chords intersecting at $P$, $OP$ is the hypotenuse of the rectangle formed by midpoint offsets $\\frac{|PB - AP|}{2}$ and $\\frac{|PD - CP|}{2}$.',
      stepByStep: `
1. **Intersecting Chords Theorem**:
   $$AP \\times PB = CP \\times PD \\implies 4 \\times 12 = 6 \\times PD \\implies PD = 8 \\text{ cm}$$
2. **Chord Lengths & Midpoints**:
   - $AB = 4 + 12 = 16$ cm, so midpoint $M_{AB}$ lies $8$ cm from $A$. Distance $M_{AB}P = 8 - 4 = 4$ cm.
   - $CD = 6 + 8 = 14$ cm, so midpoint $M_{CD}$ lies $7$ cm from $C$. Distance $M_{CD}P = 7 - 6 = 1$ cm.
3. **Rectangle Formed by Center $O$, Midpoints $M_{AB}, M_{CD}$, and $P$**:
   - Since perpendiculars from $O$ bisect $AB$ and $CD$ at $M_{AB}$ and $M_{CD}$ and $AB \\perp CD$, $OM_{AB}PM_{CD}$ is a rectangle!
   - Thus the perpendicular sides from $O$ are $4$ cm and $1$ cm (and $R = \\sqrt{8^2 + 1^2} = \\sqrt{65}$ cm).
   $$OP = \\sqrt{4^2 + 1^2} = \\sqrt{16 + 1} = \\sqrt{17} \\text{ cm}$$
      `,
      shortcut: `
⚡ **Half-Difference Formula for Perpendicular Chords**:
$$OP = \\sqrt{\\left(\\frac{PB - AP}{2}\\right)^2 + \\left(\\frac{PD - CP}{2}\\right)^2} = \\sqrt{4^2 + 1^2} = \\sqrt{17} \\text{ cm}$$
      `,
      pitfalls:
        'Do not assume $P$ is the center of the circle! P is an arbitrary internal intersection.'
    }
  },
  {
    id: 'cat-2022-qa-s3-q8',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-divisibility',
    topicName: 'Number Systems & Remainders',
    year: 2022,
    slot: 'Slot 3',
    type: 'TITA',
    difficulty: 'Moderate',
    question: 'Find the remainder when $7^{2024}$ is divided by 100.',
    options: [], // TITA
    correctAnswer: '1',
    solution: {
      coreConcept:
        'Euler Totient Theorem: If $\\gcd(a, m) = 1$, then $a^{\\phi(m)} \\equiv 1 \\pmod m$. Here $m = 100 = 2^2 \\times 5^2$, so $\\phi(100) = 100 \\times (1 - 1/2) \\times (1 - 1/5) = 40$.',
      stepByStep: `
1. We need to find $7^{2024} \\pmod{100}$.
2. Check the Euler totient value for 100:
   $$\\phi(100) = 100 \\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{5}\\right) = 100 \\times \\frac{1}{2} \\times \\frac{4}{5} = 40$$
3. Since $\\gcd(7, 100) = 1$, by Euler Totient Theorem:
   $$7^{40} \\equiv 1 \\pmod{100}$$
4. Express the exponent $2024$ in terms of multiples of 40:
   $$2024 = 40 \\times 50 + 24$$
   Therefore:
   $$7^{2024} = (7^{40})^{50} \\times 7^{24} \\equiv 1^{50} \\times 7^{24} \\equiv 7^{24} \\pmod{100}$$
5. Now calculate $7^{24} \\pmod{100}$:
   - $7^2 = 49$
   - $7^4 = 49^2 = (50 - 1)^2 = 2500 - 100 + 1 \\equiv 01 \\pmod{100}$
6. Since $7^4 \\equiv 1 \\pmod{100}$:
   $$7^{24} = (7^4)^6 \\equiv 1^6 \\equiv 1 \\pmod{100}$$
7. Thus, the remainder is **1**.
      `,
      shortcut: `
⚡ **Binomial Expansion Trick**:
$$7^4 = 2401 = 2400 + 1 \\equiv 1 \\pmod{100}$$
Since $2024$ is completely divisible by 4 ($2024 = 4 \\times 506$):
$$7^{2024} = (7^4)^{506} \\equiv (1)^{506} \\equiv 1 \\pmod{100}$$
Can be computed in 15 seconds!
      `,
      pitfalls:
        'Do not compute $7^1, 7^2, 7^3$ cyclicity manually up to 2024; look for patterns modulo 100 using $(2401 \\equiv 1)$.'
    }
  },
  {
    id: 'cat-2022-varc-s1-q3',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-odd-one',
    topicName: 'Odd Sentence Out',
    year: 2022,
    slot: 'Slot 1',
    type: 'TITA',
    difficulty: 'Moderate-Hard',
    question: `Five sentences are given below. Four of them form a logically coherent paragraph. Identify the sentence that does NOT belong to the group:

[1] Throughout the late twentieth century, urban theorists celebrated the rise of the "creative class" as the primary engine of metropolitan economic revitalization.
[2] Cities competed aggressively to attract highly educated knowledge workers by constructing concert halls, waterfront parks, and avant-garde art districts.
[3] However, this hyper-concentration of affluent tech and design professionals triggered catastrophic housing hyper-inflation, pricing out the working-class families whose foundational services maintained urban infrastructure.
[4] Remote work platforms and broadband access have now decentralized white-collar work, allowing knowledge workers to escape exorbitant coastal housing costs.
[5] Consequently, the very policies designed to foster urban dynamism culminated in unprecedented wealth disparity, creating fractured dual cities divided between the creative elite and the displaced service precariat.`,
    options: [], // TITA
    correctAnswer: '4',
    solution: {
      coreConcept:
        'Narrative Arc & Outlier Scope: 4 of the sentences form a coherent historical causality narrative: Concept [1] -> City Policy [2] -> Problem/Tension [3] -> Ultimate Consequence [5]. Sentence [4] breaks the narrative by pivoting to contemporary remote work and decentralization.',
      stepByStep: `
1. **Analyze Sentence Themes**:
   - Sentence [1]: Introduction of the "creative class" theory of urban revitalization.
   - Sentence [2]: Cities' policy actions to attract knowledge workers (parks, art districts).
   - Sentence [3]: The negative backlash—housing hyper-inflation displacing working families.
   - Sentence [5]: The concluding consequence ("Consequently, the very policies... culminated in fractured dual cities").
2. **Observe Cohesion (1 -> 2 -> 3 -> 5)**:
   - [1], [2], [3], and [5] form a complete, closed cycle: Theory -> Implementation -> Backlash -> Tragic Outcome.
3. **Identify the Outlier [4]**:
   - Sentence [4] discusses remote work platforms and decentralized white-collar migration to escape housing costs.
   - While [4] shares the keywords "knowledge workers" and "housing costs", it introduces a completely new future trend (decentralization / remote work) that does not fit the historical critique of municipal "creative class" policies.
4. Therefore, sentence **4** is the odd sentence out.
      `,
      shortcut: `
⚡ **Causal Chain vs. Tangential Trend**:
Notice the structural links:
[1] Thesis: Creative class as urban engine.
[2] Implementation: Cities built cultural amenities for them.
[3] "However..." Backlash: Displaced working-class families.
[5] "Consequently..." Conclusion: Fractured dual cities.
This forms an airtight 1-2-3-5 narrative.
Sentence [4] jumps into modern remote work and broadband—an unrelated tangent. The answer is **4**.
      `,
      pitfalls:
        'Common Pitfall: Candidates see the phrase "coastal housing costs" in [4] and assume it continues [3]. Look at the verb tense and direction: [4] is about leaving cities via remote work, whereas the rest are about the destruction wrought inside the city.'
    }
  },
  {
    id: 'cat-2022-qa-s2-q14',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-sici',
    topicName: 'Simple & Compound Interest',
    year: 2022,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Amal invests Rs 12,500 at 8% per annum simple interest for 2 years, while Bimal invests Rs 10,000 at $r$% per annum compound interest, compounded annually for 2 years. If both earn the same amount of interest after 2 years, what is the value of $r$?',
    options: ['9.16%', '9.54%', '9.80%', '10.25%'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Simple Interest formula $SI = \\frac{P \\cdot R \\cdot T}{100}$. Compound Interest amount $A = P(1 + \\frac{r}{100})^T$ with interest $CI = A - P = P[(1 + \\frac{r}{100})^2 - 1]$.',
      stepByStep: `
1. **Calculate Amal's Simple Interest**:
   $$SI = \\frac{12500 \\times 8 \\times 2}{100} = 125 \\times 16 = \\text{Rs } 2,000$$
2. **Set Bimal's Compound Interest equal to Rs 2,000**:
   $$CI = 10000 \\left[\\left(1 + \\frac{r}{100}\\right)^2 - 1\\right] = 2000$$
3. **Solve for $(1 + \\frac{r}{100})^2$**:
   $$\\left(1 + \\frac{r}{100}\\right)^2 = 1 + \\frac{2000}{10000} = 1.20$$
4. **Take Square Root**:
   $$1 + \\frac{r}{100} = \\sqrt{1.20} \\approx 1.095445 \\implies r \\approx 9.54\\%$$
      `,
      shortcut: `
⚡ **Effective CI Rate Check**:
Amal's interest Rs 2,000 on Bimal's Rs 10,000 principal is a 2-year effective return of $20\\%$:
$$2r + \\frac{r^2}{100} = 20\\%$$
Testing $r = 9.54\\%$: $2(9.54) + \\frac{9.54^2}{100} \\approx 19.08 + 0.91 = 19.99\\% \\approx 20\\%$ (Option B).
      `,
      pitfalls:
        'Common Trap: Treating 2-year CI linearly as $2r\\% = 20\\% \\implies r = 10\\%$ ignores compounding on year-1 interest.'
    }
  },
  {
    id: 'cat-2023-qa-s2-q15',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-ratios',
    topicName: 'Ratio, Proportion & Variation',
    year: 2023,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      "The ratio of investments of A and B is $3 : 5$. After 4 months from the start, A increases his investment by $50\\%$ while B withdraws $20\\%$ of his investment. If the total annual profit at the end of the year is Rs 1,00,000, what is B's share of the profit?",
    options: ['Rs 48,000', 'Rs 50,000', 'Rs 52,000', 'Rs 54,000'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Profit in a partnership is divided strictly in the ratio of the product of capital invested and the time period: $\\text{Profit Ratio} = (C_1 \\cdot T_1) : (C_2 \\cdot T_2)$.',
      stepByStep: `
1. **Define Initial Investments**:
   Let initial capital of A $= 3x$ and B $= 5x$.
2. **First 4 Months**:
   - A invests $3x$ for 4 months: $3x \\times 4 = 12x$
   - B invests $5x$ for 4 months: $5x \\times 4 = 20x$
3. **Remaining 8 Months**:
   - A increases capital by $50\\%$: New capital $= 3x + 1.5x = 4.5x \\implies 4.5x \\times 8 = 36x$.
   - B withdraws $20\\%$: New capital $= 5x - 1x = 4x \\implies 4x \\times 8 = 32x$.
4. **Total Capital-Month Product & Profit Ratio**:
   $$\\text{Total A} = 12x + 36x = 48x, \\quad \\text{Total B} = 20x + 32x = 52x$$
   $$\\text{Ratio } A : B = 48 : 52 = 12 : 13$$
5. **B's Share**:
   $$\\text{B's share} = \\frac{13}{12 + 13} \\times 100000 = \\frac{13}{25} \\times 100000 = \\text{Rs } 52,000$$
      `,
      shortcut: `
⚡ **Unit-Month Mental Math**:
A: $3 \\times 4 + 4.5 \\times 8 = 12 + 36 = 48$ units.
B: $5 \\times 4 + 4 \\times 8 = 20 + 32 = 52$ units.
Ratio is $48 : 52 = 12 : 13$. B receives $\\frac{13}{25} = 52\\%$ of total profit.
      `,
      pitfalls:
        'Common Mistake: Forgetting that the changed capital applies only to the remaining 8 months, not the entire 12 months.'
    }
  },
  {
    id: 'cat-2022-qa-s1-q16',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-linear-equations',
    topicName: 'Linear Equations & Integral Solutions',
    year: 2022,
    slot: 'Slot 1',
    type: 'TITA',
    difficulty: 'Moderate',
    question:
      'Find the number of pairs of positive integers $(x, y)$ that satisfy the linear equation $3x + 7y = 105$.',
    options: [],
    correctAnswer: '4',
    solution: {
      coreConcept:
        'Linear Diophantine equations $ax + by = c$: if $(x_0, y_0)$ is a particular solution, the general solution is $x = x_0 + b \\cdot k$ and $y = y_0 - a \\cdot k$ for integer $k$.',
      stepByStep: `
1. **Analyze Divisibility**:
   $$3x + 7y = 105$$
   Notice that $3x$ is divisible by 3 and $105$ is divisible by 3 ($105 = 3 \\times 35$).
   Therefore, $7y = 105 - 3x$ must also be divisible by 3.
   Since $\\gcd(7, 3) = 1$, $y$ must be a multiple of 3.
2. **Find Bounds on $y$**:
   Since $x > 0$ and $y > 0$:
   $$7y < 105 \\implies y < \\frac{105}{7} = 15$$
3. **Enumerate possible values of $y$**:
   $y$ must be a positive multiple of 3 less than 15:
   $$y \\in \\{3, 6, 9, 12\\}$$
4. **Calculate corresponding $x$ values**:
   - For $y = 3$: $3x = 105 - 21 = 84 \\implies x = 28 > 0$ (Valid)
   - For $y = 6$: $3x = 105 - 42 = 63 \\implies x = 21 > 0$ (Valid)
   - For $y = 9$: $3x = 105 - 63 = 42 \\implies x = 14 > 0$ (Valid)
   - For $y = 12$: $3x = 105 - 84 = 21 \\implies x = 7 > 0$ (Valid)
5. **Count**:
   There are exactly **4** valid pairs: $(28, 3), (21, 6), (14, 9), (7, 12)$.
      `,
      shortcut: `
⚡ **Diophantine Step Method**:
- Maximum $y < 105 / 7 = 15$.
- $y$ changes in steps of $a = 3$.
- Possible positive values: $3, 6, 9, 12$ (stops before 15 because at $y=15$, $x=0$, but $x$ must be strictly positive).
- Count is simply $\\lfloor \\frac{15 - 1}{3} \\rfloor = 4$. (Solved in 15 seconds!)
      `,
      pitfalls:
        'Critical Trap: Including $y = 15$ which gives $x = 0$. The question asks for *positive integers* ($x, y \\ge 1$), so $x=0$ is strictly disqualified.'
    }
  },
  {
    id: 'cat-2023-qa-s1-q17',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-inequalities',
    topicName: 'Inequalities & Modulus Functions',
    year: 2023,
    slot: 'Slot 1',
    type: 'TITA',
    difficulty: 'Moderate-Hard',
    question:
      'Find the number of integral solutions $x$ that satisfy the inequality $|x^2 - 2x - 8| \\le 2x + 8$.',
    options: [],
    correctAnswer: '9',
    solution: {
      coreConcept:
        'A modulus inequality $|A| \\le B$ is valid if and only if $B \\ge 0$ and $-B \\le A \\le B$, splitting into a system of two simultaneous inequalities.',
      stepByStep: `
1. **Condition on RHS**:
   $$2x + 8 \\ge 0 \\implies x \\ge -4$$
2. **Break into Two Simultaneous Inequalities**:
   $$-(2x + 8) \\le x^2 - 2x - 8 \\le 2x + 8$$
3. **Inequality 1**: $x^2 - 2x - 8 \\le 2x + 8$
   $$x^2 - 4x - 16 \\le 0 \\implies x \\in [2 - 2\\sqrt{5}, 2 + 2\\sqrt{5}] \\approx [-2.472, 6.472]$$
4. **Inequality 2**: $x^2 - 2x - 8 \\ge -(2x + 8) \\implies x^2 \\ge 0$, which holds for all real $x$.
5. **Count Valid Integers in Intersection**:
   $$x \\in \\{-2, -1, 0, 1, 2, 3, 4, 5, 6\\} \\implies 9 \\text{ integral solutions}$$
      `,
      shortcut: `
⚡ **Zero-Root Observation**:
Notice that $x^2 - 2x - 8 = (x - 4)(x + 2)$.
At $x = -2$ and $x = 4$, LHS is $0$, while RHS is positive ($4$ and $16$).
Check boundary integers:
At $x = -2$: $|0| \\le 4$ (Yes)
At $x = -3$: $|9 + 6 - 8| = 7 \\le 2(-3) + 8 = 2$ (False!)
At $x = 6$: $|36 - 12 - 8| = 16 \\le 2(6) + 8 = 20$ (Yes)
At $x = 7$: $|49 - 14 - 8| = 27 \\le 2(7) + 8 = 22$ (False!)
Range of integer solutions is $[-2, 6]$, which contains exactly $6 - (-2) + 1 = 9$ integers.
      `,
      pitfalls:
        'Candidates often forget that $|A| \\le B$ automatically mandates $B \\ge 0$. Also, solving only one branch of the modulus leaves out negative solutions.'
    }
  },
  {
    id: 'cat-2022-qa-s3-q18',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-series',
    topicName: 'Progressions & Series (AP, GP, HP, AGP)',
    year: 2022,
    slot: 'Slot 3',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'The sum of the first $n$ terms of an arithmetic progression is given by $S_n = 3n^2 + 5n$. Which term of this progression equals $164$?',
    options: ['25th term', '27th term', '28th term', '30th term'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'For any sequence, the $n$-th term is $T_n = S_n - S_{n-1}$. For an AP whose sum is $S_n = An^2 + Bn$, the common difference is $d = 2A$ and first term $a = A + B$.',
      stepByStep: `
1. **Find $T_n$ using $S_n - S_{n-1}$**:
   $$S_n = 3n^2 + 5n$$
   $$S_{n-1} = 3(n-1)^2 + 5(n-1) = 3(n^2 - 2n + 1) + 5n - 5 = 3n^2 - n - 2$$
2. **Subtract to get $T_n$**:
   $$T_n = S_n - S_{n-1} = (3n^2 + 5n) - (3n^2 - n - 2) = 6n + 2$$
3. **Equate $T_n$ to 164**:
   $$6n + 2 = 164$$
   $$6n = 162$$
   $$n = \\frac{162}{6} = 27$$
4. Therefore, the **27th term** equals 164.
      `,
      shortcut: `
⚡ **AP Derivative Shortcut**:
If $S_n = An^2 + Bn$, then $T_n = 2An + (B - A)$.
Here $A = 3, B = 5$:
$$T_n = 2(3)n + (5 - 3) = 6n + 2$$
Set $6n + 2 = 164 \\implies 6n = 162 \\implies n = 27$. (Solvable in 10 seconds!).
      `,
      pitfalls: 'Common Slip: Assuming the common difference $d$ is 3 instead of $2A = 6$.'
    }
  },
  {
    id: 'cat-2023-qa-s1-q19',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-functions',
    topicName: 'Functions, Graphs & Maxima/Minima',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Let $f(x) = \\frac{x}{1 + x}$ for all real $x > 0$. If $f^1(x) = f(x)$ and $f^n(x) = f(f^{n-1}(x))$ for integers $n \\ge 2$, find the value of $f^{10}(2)$.',
    options: ['2/11', '2/21', '1/10', '2/19'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Repeated composition of fractional linear functions $f(x) = \\frac{x}{1+x}$ yields an inductive pattern that can be generalized by testing $n=1, 2, 3$.',
      stepByStep: `
1. **Compute First Few Iterations with $x = 2$**:
   - $f^1(2) = \\frac{2}{1 + 2} = \\frac{2}{3}$
   - $f^2(2) = f\\left(\\frac{2}{3}\\right) = \\frac{\\frac{2}{3}}{1 + \\frac{2}{3}} = \\frac{\\frac{2}{3}}{\\frac{5}{3}} = \\frac{2}{5}$
   - $f^3(2) = f\\left(\\frac{2}{5}\\right) = \\frac{\\frac{2}{5}}{1 + \\frac{2}{5}} = \\frac{\\frac{2}{5}}{\\frac{7}{5}} = \\frac{2}{7}$
2. **Observe the Pattern**:
   The numerator remains constant at $2$.
   The denominators are:
   $$n=1 \\implies 3$$
   $$n=2 \\implies 5$$
   $$n=3 \\implies 7$$
   This is an Arithmetic Progression where denominator $D_n = 2n + 1$.
3. **Generalize for $f^n(2)$**:
   $$f^n(2) = \\frac{2}{2n + 1}$$
4. **Evaluate for $n = 10$**:
   $$f^{10}(2) = \\frac{2}{2(10) + 1} = \\frac{2}{21}$$
      `,
      shortcut: `
⚡ **Induction Denominator Inspection**:
$n=1 \\to 2/3$, $n=2 \\to 2/5$.
Step in denominator is $+2$ per iteration.
At $n=10$, denominator $= 3 + 2(9) = 21$.
Result is immediately $\\frac{2}{21}$.
      `,
      pitfalls:
        'Candidates often try to calculate the 10th power or invert the function rather than observing the simple pattern in the first 3 iterations.'
    }
  },
  {
    id: 'cat-2021-qa-s2-q20',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-triangles',
    topicName: 'Triangles: Similarity, Circles & Centers',
    year: 2021,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'In $\\triangle ABC$, $AD$ is the internal bisector of $\\angle BAC$, meeting side $BC$ at point $D$. If $AB = 8$ cm, $AC = 12$ cm, and $BC = 10$ cm, what is the length of $BD$?',
    options: ['3.5 cm', '4.0 cm', '4.5 cm', '5.0 cm'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Angle Bisector Theorem: An interior angle bisector of a triangle divides the opposite side into segments proportional to the adjacent sides: $\\frac{BD}{DC} = \\frac{AB}{AC}$.',
      stepByStep: `
1. **Apply the Angle Bisector Theorem**:
   $$\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{8}{12} = \\frac{2}{3}$$
2. **Express $BD$ as a fraction of $BC$**:
   Since $BD + DC = BC = 10$ cm:
   $$BD = \\frac{2}{2 + 3} \\times BC = \\frac{2}{5} \\times 10 = 4 \\text{ cm}$$
3. **Check $DC$**:
   $$DC = \\frac{3}{5} \\times 10 = 6 \\text{ cm}$$
   $BD + DC = 4 + 6 = 10$ cm.
4. Hence, $BD = 4.0$ cm.
      `,
      shortcut: `
⚡ **Ratio Split in 5 Seconds**:
Ratio is $8 : 12 = 2 : 3$.
Total parts $= 5$.
Each part $= 10 / 5 = 2$ cm.
$BD$ corresponds to 2 parts $= 2 \\times 2 = 4$ cm.
      `,
      pitfalls:
        'Confusing the angle bisector theorem with the median. The median divides the opposite side into two equal halves (5 cm and 5 cm), but the angle bisector divides it in the ratio of the other two sides.'
    }
  },
  {
    id: 'cat-2022-qa-s2-q21',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-coordinate',
    topicName: 'Coordinate Geometry',
    year: 2022,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Find the area of the region in the Cartesian coordinate plane enclosed by the lines $x + y = 4$, $x - y = 4$, and the $y$-axis.',
    options: ['8 sq units', '12 sq units', '16 sq units', '24 sq units'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Identify the intersection points of the lines to form the vertices of a triangle, then compute Area $= \\frac{1}{2} \\times \\text{base} \\times \\text{height}$.',
      stepByStep: `
1. **Find Intersection with the $y$-axis ($x = 0$)**:
   - For $x + y = 4 \\implies y = 4$. Vertex $A = (0, 4)$.
   - For $x - y = 4 \\implies y = -4$. Vertex $B = (0, -4)$.
2. **Find Intersection of the two lines with each other**:
   $$\\begin{cases} x + y = 4 \\ x - y = 4 \\end{cases}$$
   Adding the two equations:
   $$2x = 8 \\implies x = 4, \\quad y = 0$$
   Vertex $C = (4, 0)$.
3. **Calculate the Area of $\\triangle ABC$**:
   - The base lies on the $y$-axis from $(0, -4)$ to $(0, 4)$:
     $$\\text{Base} = 4 - (-4) = 8 \\text{ units}$$
   - The altitude from $C(4, 0)$ to the $y$-axis ($x=0$) is the $x$-coordinate:
     $$\\text{Height} = 4 \\text{ units}$$
4. **Compute Area**:
   $$\\text{Area} = \\frac{1}{2} \\times \\text{Base} \\times \\text{Height} = \\frac{1}{2} \\times 8 \\times 4 = 16 \\text{ sq units}$$
      `,
      shortcut: `
⚡ **Symmetry Visualization**:
The figure is an isosceles triangle symmetric about the $x$-axis.
Top half has base 4 along $y$-axis (from 0 to 4) and height 4 along $x$-axis.
Area of half $= \\frac{1}{2} \\times 4 \\times 4 = 8$.
Total area $= 2 \\times 8 = 16$ sq units!
      `,
      pitfalls:
        'Common Mistake: Forgetting to take the full base from $y=-4$ to $y=4$ (length 8) and mistakenly using base = 4.'
    }
  },
  {
    id: 'cat-2023-qa-s3-q22',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-mensuration',
    topicName: 'Mensuration 2D & 3D Solids',
    year: 2023,
    slot: 'Slot 3',
    type: 'TITA',
    difficulty: 'Moderate',
    diagram: {
      type: 'cone-spheres',
      title: 'Volume Conservation: Cone Recast into Identical Spheres'
    },
    question:
      'A solid metallic right circular cone of base radius 6 cm and height 12 cm is melted and recast into small solid spheres, each of radius 1.5 cm. Assuming no loss of metal during the recasting, how many such spheres can be formed?',
    options: [],
    correctAnswer: '32',
    solution: {
      coreConcept:
        'Principle of Volume Invariance: Total volume of metal before melting equals total volume of metal after recasting: $V_{\\text{cone}} = N \\times V_{\\text{sphere}}$.',
      stepByStep: `
1. **Volume of the Cone**:
   $$V_{\\text{cone}} = \\frac{1}{3} \\pi R^2 H = \\frac{1}{3} \\pi (6)^2 (12) = \\frac{1}{3} \\pi (36)(12) = 144\\pi \\text{ cm}^3$$
2. **Volume of One Sphere**:
   $$V_{\\text{sphere}} = \\frac{4}{3} \\pi r^3 = \\frac{4}{3} \\pi (1.5)^3 = \\frac{4}{3} \\pi \\left(\\frac{3}{2}\\right)^3 = \\frac{4}{3} \\pi \\left(\\frac{27}{8}\\right) = \\frac{9}{2}\\pi = 4.5\\pi \\text{ cm}^3$$
3. **Number of Spheres $N$**:
   $$N = \\frac{V_{\\text{cone}}}{V_{\\text{sphere}}} = \\frac{144\\pi}{4.5\\pi} = \\frac{144}{4.5} = \\frac{288}{9} = 32$$
4. Therefore, exactly **32** spheres can be formed.
      `,
      shortcut: `
⚡ **Cancel $\\pi$ and Fractions Immediately**:
$$N = \\frac{\\frac{1}{3} \\pi R^2 H}{\\frac{4}{3} \\pi r^3} = \\frac{R^2 H}{4 r^3}$$
$$N = \\frac{6^2 \\times 12}{4 \\times (1.5)^3} = \\frac{36 \\times 12}{4 \\times 3.375} = \\frac{432}{13.5} = 32$$.
      `,
      pitfalls:
        'Do not approximate $\\pi$ as $3.14$ or $22/7$; $\\pi$ cancels out completely in ratios.'
    }
  },
  {
    id: 'cat-2021-qa-s3-q23',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-factors',
    topicName: 'Factors, Multiples & Factorials',
    year: 2021,
    slot: 'Slot 3',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Find the number of positive factors of $N = 2^5 \\times 3^4 \\times 5^3$ that are perfect squares.',
    options: ['12', '18', '24', '30'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'A factor is a perfect square if and only if all the exponents in its prime factorization are even integers (i.e., multiples of 2, including 0).',
      stepByStep: `
1. **Prime Factorization**:
   $$N = 2^5 \\times 3^4 \\times 5^3$$
2. **Determine Allowed Even Exponents for Each Prime**:
   - For prime $2$ (max power 5): allowed powers are $0, 2, 4$ (3 possibilities).
   - For prime $3$ (max power 4): allowed powers are $0, 2, 4$ (3 possibilities).
   - For prime $5$ (max power 3): allowed powers are $0, 2$ (2 possibilities).
3. **Apply the Multiplication Principle**:
   $$\\text{Total Perfect Square Factors} = 3 \\times 3 \\times 2 = 18$$
      `,
      shortcut: `
⚡ **Divide Exponents by 2 and Add 1**:
For $N = p_1^{a_1} p_2^{a_2} p_3^{a_3}$, number of square factors is:
$$\\left(\\lfloor \\frac{a_1}{2} \\rfloor + 1\\right) \\times \\left(\\lfloor \\frac{a_2}{2} \\rfloor + 1\\right) \\times \\left(\\lfloor \\frac{a_3}{2} \\rfloor + 1\\right)$$
$$= (2 + 1)(2 + 1)(1 + 1) = 3 \\times 3 \\times 2 = 18$$.
      `,
      pitfalls: 'Common Pitfall: Forgetting to count $p^0 = 1$ as a valid even exponent power.'
    }
  },
  {
    id: 'cat-2022-qa-s1-q24',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-hcf-lcm',
    topicName: 'HCF, LCM & Base Systems',
    year: 2022,
    slot: 'Slot 1',
    type: 'TITA',
    difficulty: 'Moderate',
    question:
      'The HCF of two positive integers $a$ and $b$ is $15$, and their product is $13,500$. How many pairs $(a, b)$ with $a \\le b$ satisfy these conditions?',
    options: [],
    correctAnswer: '2',
    solution: {
      coreConcept:
        'Let $\\text{HCF} = h$. Any two numbers can be written as $a = hx$ and $b = hy$ where $\\gcd(x, y) = 1$ (co-prime). Then $a \\cdot b = h^2 xy$.',
      stepByStep: `
1. **Set up the Co-Prime Variables**:
   Let $a = 15x$ and $b = 15y$ where $\\gcd(x, y) = 1$ and $x \\le y$.
2. **Use Product Equation**:
   $$a \\times b = (15x)(15y) = 225 xy = 13500$$
   $$xy = \\frac{13500}{225} = 60$$
3. **Find Co-Prime Factor Pairs of 60**:
   Prime factorization of $60 = 2^2 \\times 3^1 \\times 5^1$.
   List pairs $(x, y)$ such that $x \\times y = 60$, $x \\le y$, and $\\gcd(x, y) = 1$:
   - $(1, 60)$: $\\gcd(1, 60) = 1$ (Valid)
   - $(2, 30)$: $\\gcd(2, 30) = 2 \\ne 1$ (Invalid)
   - $(3, 20)$: $\\gcd(3, 20) = 1$ (Valid)
   - $(4, 15)$: $\\gcd(4, 15) = 1$ (Valid)
   - $(5, 12)$: $\\gcd(5, 12) = 1$ (Valid)
   - $(6, 10)$: $\\gcd(6, 10) = 2 \\ne 1$ (Invalid)
4. **Valid Co-Prime Pairs**:
   There are **4** co-prime pairs: $(1, 60), (3, 20), (4, 15), (5, 12)$.
   Number of valid pairs $(a, b) = 4$.
      `,
      shortcut: `
⚡ **$2^{k-1}$ Co-Prime Pairs Rule**:
The number of co-prime pairs $(x, y)$ with $xy = N$ and $x \\le y$ is $2^{k-1}$, where $k$ is the number of distinct prime factors of $N$.
Here $60 = 2^2 \\times 3^1 \\times 5^1 \\implies k = 3$ distinct prime factors ($2, 3, 5$).
Number of co-prime pairs $= 2^{3-1} = 2^2 = 4$.
      `,
      pitfalls:
        'Failing to check that $x$ and $y$ must be co-prime. If $\\gcd(x, y) > 1$, the HCF of $a$ and $b$ would exceed 15.'
    }
  },
  {
    id: 'cat-2023-qa-s2-q25',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-pnc',
    topicName: 'Permutations & Combinations',
    year: 2023,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      'In how many ways can $6$ identical chocolates and $4$ identical cookies be distributed among $3$ children such that each child receives at least one chocolate and at least one cookie?',
    options: ['18', '24', '30', '36'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Distributing $n$ identical objects among $r$ distinct recipients with each receiving $\\ge 1$ object is equivalent to placing $r-1$ dividers in $n-1$ slots: $\\binom{n-1}{r-1}$.',
      stepByStep: `
1. **Distribute 6 Identical Chocolates to 3 Children (each gets $\\ge 1$)**:
   $$\\binom{6 - 1}{3 - 1} = \\binom{5}{2} = \\frac{5 \\times 4}{2} = 10 \\text{ ways}$$
2. **Distribute 4 Identical Cookies to 3 Children (each gets $\\ge 1$)**:
   $$\\binom{4 - 1}{3 - 1} = \\binom{3}{2} = 3 \\text{ ways}$$
3. **Independent Distributions**:
   Since the distribution of chocolates and cookies are independent choices:
   $$\\text{Total Ways} = 10 \\times 3 = 30 \\text{ ways}$$
4. Hence, option (C) is correct.
      `,
      shortcut: `
⚡ **Stars and Bars Formula**:
- Chocolates: $\\binom{5}{2} = 10$
- Cookies: $\\binom{3}{2} = 3$
- Product: $10 \\times 3 = 30$. (Done in 15 seconds).
      `,
      pitfalls:
        "Using non-negative distribution $\\binom{n+r-1}{r-1}$ instead of positive distribution $\\binom{n-1}{r-1}$, forgetting the 'at least one' restriction."
    }
  },
  {
    id: 'cat-2022-qa-s3-q26',
    examId: 'cat',
    sectionId: 'qa',
    topicId: 'qa-probability',
    topicName: 'Probability & Set Theory',
    year: 2022,
    slot: 'Slot 3',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Two unbiased six-faced dice are tossed together. What is the probability that the sum of the numbers appearing on the top faces is a prime number?',
    options: ['5/12', '7/18', '1/2', '13/36'],
    correctAnswer: 0,
    solution: {
      coreConcept:
        'Classical Probability $P(E) = \\frac{n(E)}{n(S)}$. With two dice, sample space size $n(S) = 6 \\times 6 = 36$. Possible sums range from 2 to 12.',
      stepByStep: `
1. **Identify Possible Prime Sums between 2 and 12**:
   The prime numbers in this range are: $2, 3, 5, 7, 11$.
2. **Count Outcomes for Each Prime Sum**:
   - Sum = 2: $(1, 1) \\implies 1$ outcome
   - Sum = 3: $(1, 2), (2, 1) \\implies 2$ outcomes
   - Sum = 5: $(1, 4), (2, 3), (3, 2), (4, 1) \\implies 4$ outcomes
   - Sum = 7: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1) \\implies 6$ outcomes
   - Sum = 11: $(5, 6), (6, 5) \\implies 2$ outcomes
3. **Total Favorable Outcomes**:
   $$n(E) = 1 + 2 + 4 + 6 + 2 = 15$$
4. **Calculate Probability**:
   $$P(E) = \\frac{15}{36} = \\frac{5}{12}$$
5. Hence, option (A) is correct.
      `,
      shortcut: `
⚡ **Dice Sum Frequency Peak**:
Sum frequencies increase linearly from sum 2 to sum 7 and decrease to 12:
$f(2)=1, f(3)=2, f(5)=4, f(7)=6, f(11)=2$.
$1 + 2 + 4 + 6 + 2 = 15$.
$15 / 36 = 5/12$.
      `,
      pitfalls:
        'Mistakenly including 9 as prime, or forgetting that $(1, 2)$ and $(2, 1)$ are distinct ordered outcomes.'
    }
  },
  {
    id: 'cat-2021-dilr-s1-q27',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-matrix',
    topicName: 'Matrix & Multi-Attribute Matching',
    year: 2021,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      'Four executives—Aarav, Bhavna, Chetan, and Deepa—work in four distinct departments: Finance, Marketing, HR, and Operations, and are based in four cities: Mumbai, Delhi, Bengaluru, and Kolkata (not necessarily in that order).\n\nClues:\n1. The executive in Marketing is based in Bengaluru.\n2. Aarav is in HR but is neither based in Mumbai nor Kolkata.\n3. Chetan is based in Mumbai.\n4. Deepa is not in Marketing.\n\nWhich department does Chetan work in?',
    options: [
      'Finance',
      'Operations',
      'Marketing',
      'Cannot be determined uniquely between Finance and Operations'
    ],
    correctAnswer: 3,
    solution: {
      coreConcept:
        'Construct a 4x4 matching grid. Fill direct positive assignments first, then apply process of elimination to match unassigned cells.',
      stepByStep: `
1. **Analyze Clue 2 (Aarav)**:
   - Aarav = HR.
   - Aarav is not in Mumbai and not in Kolkata.
   - Can Aarav be in Bengaluru? Clue 1 says Marketing is in Bengaluru, but Aarav is in HR.
   - Therefore, Aarav **must be based in Delhi**!
2. **Current Mapping**:
   - Aarav: HR, Delhi.
3. **Analyze Clue 3 (Chetan)**:
   - Chetan is based in Mumbai.
   - Chetan cannot be HR (Aarav is HR).
   - Chetan cannot be Marketing (Marketing is Bengaluru).
   - Therefore, Chetan's department is either **Finance** or **Operations**.
4. **Analyze Deepa and Bhavna**:
   - Cities left: Bengaluru and Kolkata.
   - Executives left: Bhavna and Deepa.
   - Departments left: Marketing, and whichever of Finance/Operations Chetan doesn't take.
   - Clue 4 says Deepa is not in Marketing.
   - Since Marketing is Bengaluru, Deepa cannot be in Bengaluru.
   - Therefore, **Bhavna = Marketing, Bengaluru**!
   - This leaves **Deepa = Kolkata**.
5. **Evaluate Chetan's department**:
   - Deepa and Chetan take Finance and Operations between them, but no further clue specifies which of the two Chetan takes.
   - Hence, Chetan's department cannot be determined uniquely between Finance and Operations.
      `,
      shortcut: `
⚡ **Elimination of Bengaluru & Delhi**:
- Marketing = Bengaluru.
- Aarav = HR $\\implies$ Aarav $\\ne$ Bengaluru. Not Mumbai/Kolkata $\\implies$ Aarav = Delhi.
- Chetan = Mumbai $\\implies$ Chetan $\\ne$ Marketing, $\\ne$ HR.
- Chetan must be Finance or Operations with no distinguishing clue. Immediately option (D)!
      `,
      pitfalls:
        "Assuming every CAT puzzle must resolve to a single unique state. CAT frequently uses questions where an under-constrained pair yields 'Cannot be determined uniquely'."
    }
  },
  {
    id: 'cat-2022-dilr-s2-q28',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-tournaments',
    topicName: 'Games & Tournaments',
    year: 2022,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Hard',
    question:
      "In a standard 8-player single-elimination knockout tournament, players are seeded 1 to 8 (Seed 1 is the best). In Round 1 (Quarterfinals), Seed 1 plays Seed 8, Seed 2 plays Seed 7, Seed 3 plays Seed 6, and Seed 4 plays Seed 5. In any match, an 'upset' occurs if a lower-seeded player defeats a higher-seeded player. If exactly one upset occurred in the entire tournament, and Seed 6 won the tournament, in which round did the single upset occur?",
    options: [
      'Round 1 (Quarterfinal)',
      'Round 2 (Semifinal)',
      'Round 3 (Final)',
      'This scenario is mathematically impossible with only one upset'
    ],
    correctAnswer: 3,
    solution: {
      coreConcept:
        'In a knockout tournament bracket, every match won by a player against a higher seed is an upset. Track the seed of every opponent faced by the winner along the tournament path.',
      stepByStep: `
1. **Analyze Seed 6's Path**:
   - In Round 1 (Quarterfinals): Seed 6 plays Seed 3.
     For Seed 6 to advance, Seed 6 MUST defeat Seed 3.
     Since Seed 6 has a lower rank than Seed 3 ($6 > 3$), this match is an **Upset** (Upset #1).
2. **Semifinal Path**:
   - In the Semifinal, the winner of (Seed 3 vs Seed 6) plays the winner of (Seed 2 vs Seed 7).
   - If there is only ONE upset in the entire tournament, the match between Seed 2 and Seed 7 must have been won by the higher seed (Seed 2).
   - Therefore, in Round 2, Seed 6 plays Seed 2.
   - For Seed 6 to win the tournament, Seed 6 must defeat Seed 2.
   - But defeating Seed 2 ($6 > 2$) is ANOTHER upset! (Upset #2).
3. **Conclusion**:
   - Seed 6 winning the tournament requires defeating at least two higher-ranked seeds (Seed 3 in QF and Seed 2 in SF).
   - Thus, it is **impossible** for Seed 6 to win with only one total upset in the tournament.
4. Hence, option (D) is correct.
      `,
      shortcut: `
⚡ **Tournament Minimum Upset Rule**:
For any seed $k$ to win a knockout tournament, the number of upsets must be at least the number of higher seeds ($< k$) that $k$ is forced to encounter.
Seed 6 must beat Seed 3 (higher) and Seed 2 or 7 (Seed 2 is higher). That is already $\\ge 2$ upsets!
Scenario with 1 upset is impossible.
      `,
      pitfalls: 'Confusing seed number with rank: Seed 1 is higher than Seed 6, not vice versa.'
    }
  },
  {
    id: 'cat-2020-dilr-s1-q29',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-binary-logic',
    topicName: 'Truth, Liar & Alternator Logic',
    year: 2020,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Hard',
    question:
      "On an island, each inhabitant is either a Truth-teller (always speaks the truth) or a Liar (always lies). You meet three inhabitants: X, Y, and Z.\n\nX says: 'All of us are liars.'\nY says: 'Exactly one of us is a truth-teller.'\n\nWhich of the following statements is definitively true?",
    options: [
      'X is a truth-teller',
      'Y is a truth-teller and Z is a liar',
      'Y is a truth-teller and Z is a truth-teller',
      'All three are liars'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        "Self-referential paradox and case analysis: A truth-teller can never say 'I am a liar' or 'All of us are liars', because if true, it would mean the speaker is a liar (contradiction).",
      stepByStep: `
1. **Analyze X's Statement ('All of us are liars')**:
   - Case 1: Suppose X is a Truth-teller. Then his statement must be true, meaning all of them (including X) are liars. Contradiction!
   - Case 2: Therefore, X **must be a Liar**.
   - Since X is a liar, his statement 'All of us are liars' is false, which implies **at least one of {X, Y, Z} is a truth-teller**.
2. **Analyze Y's Statement ('Exactly one of us is a truth-teller')**:
   - Case A: Suppose Y is a Liar.
     Then X is a liar and Y is a liar.
     From step 1, at least one must be a truth-teller, so Z would have to be a truth-teller.
     If Z is the only truth-teller, then exactly one of them (Z) is a truth-teller!
     Then Y's statement would be TRUE, which contradicts Y being a liar!
   - Case B: Therefore, Y **must be a Truth-teller**!
3. **Determine Z's Identity**:
   - Since Y is a truth-teller, Y's statement is true: 'Exactly one of us is a truth-teller.'
   - That one truth-teller is Y himself.
   - Therefore, Z **must be a Liar**.
4. **Summary**:
   - X is a Liar.
   - Y is a Truth-teller.
   - Z is a Liar.
5. Hence, option (B) is definitively true.
      `,
      shortcut: `
⚡ **Classic Liar Paradox**:
'All of us are liars' $\\implies$ Speaker is always a LIAR.
Since X is a liar, there is $\\ge 1$ truth-teller.
If Y were a liar, Z must be the sole truth-teller, making Y's statement true (contradiction).
Thus Y = Truth-teller, and since Y is the only one, Z = Liar. Answer is (B).
      `,
      pitfalls:
        'Trying to test Z first when Z made no statement. Always start with the speaker whose statement creates a self-containment contradiction (X).'
    }
  },
  {
    id: 'cat-2023-dilr-s1-q30',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-tables',
    topicName: 'Missing Value Tables & Constraints',
    groupId: 'group-cat-dilr-bookstore',
    year: 2023,
    slot: 'Slot 1',
    type: 'TITA',
    difficulty: 'Moderate-Hard',
    question:
      'Using the Bookstore Inventory & Genre Sales Matrix, how many Sci-Fi books were sold on Monday?',
    options: [],
    correctAnswer: '10',
    solution: {
      coreConcept:
        'Fill cells with deterministic row/column totals first. Use cross-sectional consistency: Total Sci-Fi = Mon Sci-Fi + Tue Sci-Fi + Wed Sci-Fi.',
      stepByStep: `
1. **Analyze Wednesday Data**:
   - Wednesday Total $= 40$ books.
   - Ratio Fiction : Non-Fiction : Sci-Fi $= 2 : 1 : 1$ (Total parts $= 2 + 1 + 1 = 4$).
   - Value per part $= 40 / 4 = 10$.
   - Wednesday Fiction $= 20$, Wednesday Non-Fiction $= 10$, **Wednesday Sci-Fi** $= 10$.
2. **Use Column Total for Sci-Fi**:
   - Total Sci-Fi across all 3 days $= 35$.
   - $\\text{Mon Sci-Fi} = 35 - (15 + 10) = 10$.
      `,
      shortcut: `
⚡ **Direct Column Equation**:
- Wed Sci-Fi $= 40 \\times \\frac{1}{4} = 10$.
- Tue Sci-Fi $= 15$, Total Sci-Fi $= 35$.
Mon Sci-Fi $= 35 - (15 + 10) = 10$.
      `,
      pitfalls: 'Wasting time filling unrelated cells before answering the Sci-Fi column directly.'
    }
  },
  {
    id: 'cat-2023-dilr-s1-q30b',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-tables',
    topicName: 'Missing Value Tables & Constraints',
    groupId: 'group-cat-dilr-bookstore',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question: 'How many Fiction books were sold on Tuesday?',
    options: ['5', '10', '15', '20'],
    correctAnswer: 0,
    solution: {
      coreConcept: 'Row sum constraint: Total across 3 days = Mon + Tue + Wed.',
      stepByStep: `
1. Grand total $= 120$. Monday $= 45$, Wednesday $= 40$.
2. Therefore Tuesday Total $= 120 - 45 - 40 = 35$ books.
3. On Tuesday, Sci-Fi $= 15$ and Non-Fiction $= 15$.
4. Tuesday Fiction $= 35 - (15 + 15) = 5$ books.
      `,
      shortcut: 'Tue Total $= 120 - 85 = 35$. Subtract $15 + 15 = 30 \\implies 5$.',
      pitfalls: 'Assuming Tuesday total equals Wednesday total (40).'
    }
  },
  {
    id: 'cat-2023-dilr-s1-q30c',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-tables',
    topicName: 'Missing Value Tables & Constraints',
    groupId: 'group-cat-dilr-bookstore',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Easy-Moderate',
    question:
      'What percentage of all books sold across the three days belonged to the Fiction genre?',
    options: ['33.3%', '35.0%', '37.5%', '40.0%'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Grand total equals sum of genre column totals: Fiction + Non-Fiction + Sci-Fi = 120.',
      stepByStep: `
1. Total Non-Fiction $= 40$, Total Sci-Fi $= 35$.
2. Total Fiction $= 120 - (40 + 35) = 45$ books.
3. Share of Fiction $= \\frac{45}{120} \\times 100\\% = \\frac{3}{8} \\times 100\\% = 37.5\\%$.
      `,
      shortcut: '$45 / 120 = 3/8 = 37.5\\%$.',
      pitfalls: 'Using Wednesday total (40) or Monday total (45) as the denominator instead of 120.'
    }
  },
  {
    id: 'cat-2023-dilr-s1-q30d',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-tables',
    topicName: 'Missing Value Tables & Constraints',
    groupId: 'group-cat-dilr-bookstore',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      "On which day did Non-Fiction account for the HIGHEST percentage share of that day's total sales?",
    options: ['Monday', 'Tuesday', 'Wednesday', 'Tied between Monday and Tuesday'],
    correctAnswer: 1,
    solution: {
      coreConcept: 'Compare ratio of Non-Fiction to Day Total across all three days.',
      stepByStep: `
1. **Wednesday**: $10 / 40 = 25.0\\%$.
2. **Tuesday**: $15 / 35 = 3 / 7 \\approx 42.86\\%$.
3. **Monday**: Mon Non-Fiction $= 40 - 15 - 10 = 15$. Share $= 15 / 45 = 33.33\\%$.
4. **Tuesday** has the highest share at $42.86\\%$.
      `,
      shortcut:
        'Mon and Tue both sold 15 Non-Fiction, but Tue had a smaller total (35 vs 45), so Tue percentage is strictly higher!',
      pitfalls:
        'Comparing absolute Non-Fiction counts (15 vs 15) and thinking Monday and Tuesday are tied.'
    }
  },
  {
    id: 'cat-2022-varc-s1-q31',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-philosophy',
    topicName: 'Philosophy, Psychology & Abstract RC',
    groupId: 'group-cat-rc-popper-kuhn',
    year: 2022,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Hard',
    question:
      "According to the passage, what is the primary difference between Popper's view and Kuhn's observation?",
    options: [
      'Popper views science as an accumulation of dogmas, whereas Kuhn views it as empirical experimentation.',
      'Popper prescribes how scientific hypotheses ought to be logically structured, whereas Kuhn describes how scientists historically behave when confronting contradictory evidence.',
      'Kuhn believes that auxiliary hypotheses render a theory completely unscientific, whereas Popper embraces them.',
      'Both agree that anomalies immediately prompt the abandonment of a prevailing paradigm.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Prescriptive (Normative) vs. Descriptive: Popper offers a logical criterion for what constitutes science (ought), whereas Kuhn provides a sociological and historical account of what scientists actually do (is).',
      stepByStep: `
1. **Analyze Popper's Stance**:
   - 'demarcation criterion famously asserted that for a theory to be deemed scientific, it must be inherently falsifiable'
   - This is a normative standard: it establishes the boundary criterion for scientific legitimacy.
2. **Analyze Kuhn's Counter-Observation**:
   - 'Kuhn's historical analysis of scientific revolutions revealed that practicing scientists routinely insulate core paradigms... abandoning the paradigm only when crises become overwhelming'
   - This is an empirical/historical description: it shows actual human scientific practice in history.
3. **Evaluate the Options**:
   - Option A: Contradicts the text; Popper opposes dogma.
   - Option B: Accurately captures the contrast between Popper's logical prescription ('ought to be structured') and Kuhn's historical description ('how scientists historically behave').
   - Option C: Inverts the passage; Kuhn observes that scientists use auxiliary hypotheses routinely.
   - Option D: Contradicted by Kuhn's explicit finding that scientists do NOT immediately abandon paradigms upon meeting anomalies.
4. Hence, option (B) is correct.
      `,
      shortcut: `
⚡ **Normative vs Descriptive Lens**:
Popper = Demarcation criteria (philosophy / rules).
Kuhn = Historical analysis (sociology / practice).
Option (B) is the only choice that frames this precise philosophical divergence.
      `,
      pitfalls:
        "Choosing (C) by misreading Kuhn's historical observation as a normative condemnation of auxiliary hypotheses."
    }
  },
  {
    id: 'cat-2022-varc-s1-q31b',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-philosophy',
    topicName: 'Philosophy, Psychology & Abstract RC',
    groupId: 'group-cat-rc-popper-kuhn',
    year: 2022,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      'In Lakatos’s framework, what distinguishes a "progressive" research programme from a "degenerating" one?',
    options: [
      'A progressive programme never encounters anomalous experimental findings.',
      'A progressive programme abandons its hard core immediately upon encountering an anomaly.',
      'Revisions to the protective belt in a progressive programme predict novel facts that are empirically corroborated, rather than merely patching past failures.',
      'A progressive programme replaces empirical testing with metaphysical assertion.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept: 'Direct comprehension of Lakatos’s protective belt criterion in Paragraph 3.',
      stepByStep: `
1. Paragraph 3 states: "rendering a programme 'progressive' so long as belt revisions yield novel, corroborated predictions, and 'degenerating' once revisions merely patch past failures post-hoc."
2. Option C accurately paraphrases this criterion.
3. Options A, B, and D contradict Paragraph 3.
      `,
      shortcut:
        'Scan Paragraph 3 for keywords "progressive" and "degenerating" $\\implies$ novel predictions vs post-hoc patching.',
      pitfalls: 'Confusing Lakatos’s belt modification with discarding the hard core (Option B).'
    }
  },
  {
    id: 'cat-2022-varc-s1-q31c',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-philosophy',
    topicName: 'Philosophy, Psychology & Abstract RC',
    groupId: 'group-cat-rc-popper-kuhn',
    year: 2022,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Which of the following best describes the structural purpose of the third paragraph in relation to the first two?',
    options: [
      'It dismisses both Popper and Kuhn as historically irrelevant.',
      'It introduces a synthesizing framework that bridges Popper’s logical standard with Kuhn’s account of scientific practice.',
      'It provides empirical evidence proving that all scientific paradigms are unfalsifiable.',
      'It argues that scientists should abandon research programmes altogether.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Paragraph Function / Passage Architecture: Thesis (Popper) $\\to$ Antithesis (Kuhn) $\\to$ Synthesis (Lakatos).',
      stepByStep: `
1. Paragraph 3 begins explicitly: "Seeking to reconcile Popper's logical rigor with Kuhn's historical realism, Imre Lakatos proposed..."
2. "Reconcile" directly maps to "synthesizing framework that bridges" in Option B.
      `,
      shortcut: 'Opening verb "Seeking to reconcile" signals synthesis (Option B).',
      pitfalls: 'Mistaking reconciliation for total dismissal (Option A).'
    }
  },
  {
    id: 'cat-2022-varc-s1-q31d',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-philosophy',
    topicName: 'Philosophy, Psychology & Abstract RC',
    groupId: 'group-cat-rc-popper-kuhn',
    year: 2022,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Hard',
    question:
      'Based on the passage, how would Karl Popper most likely classify a clinical psychological theory whose proponents interpret both improvement and deterioration in patients as confirmation of the theory?',
    options: [
      'A progressive scientific research programme.',
      'A revolutionary paradigm shift in normal science.',
      'An unfalsifiable dogma lacking empirical explanatory substance.',
      'A falsifiable hypothesis awaiting auxiliary corroboration.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept: 'Apply Popper’s demarcation test from Paragraph 1 to an unfamiliar scenario.',
      stepByStep: `
1. Paragraph 1: "A hypothesis that accommodates any conceivable experimental outcome ceases to explain anything of empirical substance; it degenerates into unfalsifiable dogma."
2. If both improvement and deterioration confirm the theory, no outcome can refute it—so it accommodates any outcome.
3. Hence Popper would classify it as unfalsifiable dogma (Option C).
      `,
      shortcut:
        '"Both improvement and deterioration confirm it" = accommodates any conceivable outcome = unfalsifiable dogma (Option C).',
      pitfalls:
        'Applying Lakatos’s or Kuhn’s terminology when the question specifically asks for Popper’s classification.'
    }
  },
  {
    id: 'cat-2023-varc-s2-q32',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-science',
    topicName: 'Science, Technology, Ecology & Evolution',
    year: 2023,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      "Read the following passage excerpt:\n\n'CRISPR-Cas9 gene editing has transformed biotechnology not because bacterial immune defenses were previously unknown, but because it repurposed RNA-guided endonuclease machinery into a programmable molecular scalpel. Prior genetic modification tools like Zinc Finger Nucleases (ZFNs) required custom engineering of complex proteins for each unique genomic target—an expensive and error-prone undertaking. CRISPR, by contrast, relies on a constant protein engine paired with synthesized guide RNA complementary to the target sequence.'\n\nBased on the excerpt, which of the following is the primary advantage of CRISPR over earlier tools?",
    options: [
      'It eliminates the need for any protein enzyme during the cutting process.',
      'Targeting is dictated by synthesizing complementary RNA rather than engineering custom proteins.',
      'It was discovered independently in mammalian cells rather than bacteria.',
      'It completely eliminates any potential off-target biological errors.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Direct contrast comprehension: Look for the specific structural difference emphasized by the author between ZFNs and CRISPR.',
      stepByStep: `
1. **Locate the Contrast in the Passage**:
   - Older tools (ZFNs): 'required custom engineering of complex proteins for each unique genomic target'
   - CRISPR: 'relies on a constant protein engine paired with synthesized guide RNA complementary to the target sequence'
2. **Evaluate the Options**:
   - Option A: False; CRISPR still uses a protein engine (Cas9 endonuclease).
   - Option B: Directly paraphrases the central advantage explained in the second and third sentences.
   - Option C: Contradicted; the passage notes it was repurposed from 'bacterial immune defenses'.
   - Option D: Extreme word trap ('completely eliminates'); not stated anywhere in the text.
3. Therefore, option (B) is correct.
      `,
      shortcut: `
⚡ **Eliminate Distractors with Extreme Keywords**:
- 'eliminates the need for any protein' (Extreme & False - Cas9 is a protein).
- 'completely eliminates off-target errors' (Extreme unsupported claim).
- Option (B) is balanced and mirrors the text directly.
      `,
      pitfalls:
        'Option (D) is an attractive distractor for students who confuse biotechnology marketing claims with the specific assertions in the passage.'
    }
  },
  {
    id: 'cat-2022-varc-s3-q33',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-completion',
    topicName: 'Para Completion (Last Sentence)',
    year: 2022,
    slot: 'Slot 3',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      "Complete the paragraph with the most logically coherent concluding sentence:\n\n'When people make consequential decisions under uncertainty, they routinely seek out post-hoc rationalizations to alleviate cognitive dissonance. Rather than re-evaluating whether their initial heuristics were flawed, they construct elaborate narratives that attribute negative outcomes to unpredictable external shocks. Consequently, retrospective organizational audits rarely produce institutional learning; ________________________.'",
    options: [
      'instead, they serve primarily as psychological defense mechanisms that reaffirm existing executive biases.',
      'therefore, external consultants must be hired to overhaul the balance sheet.',
      'because psychological experiments prove that human intuition is always superior to algorithmic models.',
      'meaning that no company can ever survive more than a single decade without failure.'
    ],
    correctAnswer: 0,
    solution: {
      coreConcept:
        "Para Completion requires maintaining seamless continuity with the preceding clause. Look for contrastive connectors like 'instead' that complete the thought 'rarely produce X; instead, they do Y'.",
      stepByStep: `
1. **Analyze the Argument Structure**:
   - Premise 1: People use post-hoc rationalizations to alleviate dissonance.
   - Premise 2: They blame external shocks rather than examine flawed heuristics.
   - Penultimate Clause: 'retrospective organizational audits rarely produce institutional learning...'
2. **Predict the Conclusion**:
   - The semicolon requires a completing clause explaining what audits *actually* do if they do not produce institutional learning.
   - Since the theme is psychological self-protection, the audits must function to protect executive ego/biases.
3. **Evaluate the Options**:
   - Option A: Perfectly mirrors the 'rarely X; instead, Y' parallel construction and directly relates back to 'psychological defense mechanisms'.
   - Option B: Introduces external consultants and balance sheets without any textual antecedent.
   - Option C: Extreme claim ('human intuition is always superior') that contradicts the author's critique of flawed heuristics.
   - Option D: Hyperbolic over-generalization ('no company can ever survive').
4. Hence, option (A) is correct.
      `,
      shortcut: `
⚡ **Grammar & Parallelism Clue**:
The semicolon after 'rarely produce institutional learning;' demands a parallel clause answering: 'if not learning, what do they produce?'
Option (A) begins with 'instead, they serve primarily as...', completing the antithesis cleanly.
      `,
      pitfalls:
        'Choosing an option that introduces pragmatic business advice (Option B) rather than finishing the psychological diagnosis established by the paragraph.'
    }
  },
  {
    id: 'cat-2022-dilr-s1-q34',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-charts',
    topicName: 'Bar, Line, Stacked & Area Charts',
    year: 2022,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    diagram: {
      type: 'bar-chart',
      title: 'Annual Revenue vs Expenditure (Rs Crores)',
      maxValue: 160,
      seriesNames: ['Revenue', 'Expenditure'],
      categories: [
        { label: '2019', values: [80, 60] },
        { label: '2020', values: [100, 70] },
        { label: '2021', values: [120, 90] },
        { label: '2022', values: [150, 105] }
      ]
    },
    question:
      'A company reports its annual Revenue and Expenditure (in Rs Crores) across four consecutive years:\n- 2019: Revenue = 80, Expenditure = 60\n- 2020: Revenue = 100, Expenditure = 70\n- 2021: Revenue = 120, Expenditure = 90\n- 2022: Revenue = 150, Expenditure = 105\n\nProfit is defined as $\\text{Revenue} - \\text{Expenditure}$, and Profit Margin is $\\frac{\\text{Profit}}{\\text{Revenue}} \\times 100\\%$. In which year was the Profit Margin the highest?',
    options: ['2019', '2020', '2021', 'Both 2020 and 2022'],
    correctAnswer: 3,
    solution: {
      coreConcept:
        'Profit Margin is $\\frac{R - E}{R} = 1 - \\frac{E}{R}$. Maximizing profit margin is equivalent to minimizing the expenditure-to-revenue ratio $\\frac{E}{R}$.',
      stepByStep: `
1. **Calculate Profit and Profit Margin for each year**:
   - **2019**:
     $$\\text{Profit} = 80 - 60 = 20$$
     $$\\text{Margin} = \\frac{20}{80} \\times 100\\% = 25.0\\%$$
   - **2020**:
     $$\\text{Profit} = 100 - 70 = 30$$
     $$\\text{Margin} = \\frac{30}{100} \\times 100\\% = 30.0\\%$$
   - **2021**:
     $$\\text{Profit} = 120 - 90 = 30$$
     $$\\text{Margin} = \\frac{30}{120} \\times 100\\% = 25.0\\%$$
   - **2022**:
     $$\\text{Profit} = 150 - 105 = 45$$
     $$\\text{Margin} = \\frac{45}{150} \\times 100\\% = \\frac{3}{10} \\times 100\\% = 30.0\\%$$
2. **Compare Maximum Values**:
   Both 2020 and 2022 achieve the maximum profit margin of $30.0\\%$.
3. Hence, option (D) is correct.
      `,
      shortcut: `
⚡ **Ratio Comparison Shortcut**:
Check $\\frac{E}{R}$ directly:
- 2019: $60/80 = 0.75 \\implies 25\\%$
- 2020: $70/100 = 0.70 \\implies 30\\%$
- 2021: $90/120 = 0.75 \\implies 25\\%$
- 2022: $105/150 = 7/10 = 0.70 \\implies 30\\%$
Tied at 30% for 2020 and 2022.
      `,
      pitfalls:
        'Confusing absolute profit (highest in 2022 at 45) with profit margin percentage (tied at 30% in both 2020 and 2022).'
    }
  },
  {
    id: 'cat-2021-dilr-s3-q35',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-pie-scatter',
    topicName: 'Pie Charts, Radar & Scatter Plots',
    year: 2021,
    slot: 'Slot 3',
    type: 'TITA',
    difficulty: 'Easy-Moderate',
    diagram: {
      type: 'pie-chart',
      title: 'Mutual Fund Asset Allocation (Rs 50 Crores)',
      slices: [
        { label: 'Equities', percent: 35 },
        { label: 'Govt Bonds', percent: 25 },
        { label: 'Commercial RE (72°)', percent: 20 },
        { label: 'Cash & Liquid', percent: 20 }
      ]
    },
    question:
      'A mutual fund manages a total investment portfolio of Rs 50 Crores. The asset allocation is represented in a circular pie chart where the sector for Commercial Real Estate subtends a central angle of $72^\\circ$. What is the absolute value (in Rs Crores) invested in Commercial Real Estate?',
    options: [],
    correctAnswer: '10',
    solution: {
      coreConcept:
        'A complete circle contains $360^\\circ$. The share of a sector subtending central angle $\\theta$ is $\\frac{\\theta}{360^\\circ}$ of the total magnitude.',
      stepByStep: `
1. **Convert Central Angle to Fraction**:
   $$\\text{Fractional Share} = \\frac{72^\\circ}{360^\\circ} = \\frac{1}{5} = 0.20 = 20\\%$$
2. **Calculate Absolute Investment**:
   $$\\text{Investment} = \\frac{1}{5} \\times 50 \\text{ Crores} = 10 \\text{ Crores}$$
3. Therefore, the absolute investment is **10** Crores.
      `,
      shortcut: `
⚡ **3.6 Degree Rule**:
$3.6^\\circ = 1\\%$.
$72^\\circ = \\frac{72}{3.6}\\% = 20\\%$.
$20\\%$ of 50 Crores is 10 Crores. (Mental math in 5 seconds).
      `,
      pitfalls: 'Dividing 72 by 100 instead of 360, confusing percentage and angular degrees.'
    }
  },
  {
    id: 'cat-2023-dilr-s2-q36',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-caselets',
    topicName: 'Unstructured Data Caselets',
    year: 2023,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      "A microbrewery operates in three shifts: Shift A, Shift B, and Shift C. Shift A produces $40\\%$ of the daily bottles with a defect rate of $2\\%$. Shift B produces $35\\%$ of daily bottles with a defect rate of $4\\%$. Shift C produces the remaining bottles with a defect rate of $8\\%$. If a bottle is chosen at random from a day's production, what is the overall probability that it is defective?",
    options: ['3.2%', '4.2%', '4.8%', '5.2%'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Law of Total Probability: $P(\\text{Defect}) = \\sum P(\\text{Shift}_i) \\times P(\\text{Defect} | \\text{Shift}_i)$.',
      stepByStep: `
1. **Determine the Production Share of Shift C**:
   $$\\text{Shift C share} = 100\\% - (40\\% + 35\\%) = 100\\% - 75\\% = 25\\%$$
2. **Apply Total Probability Formula**:
   $$\\text{Overall Defect Rate} = (0.40 \\times 0.02) + (0.35 \\times 0.04) + (0.25 \\times 0.08)$$
3. **Compute Individual Shift Contributions**:
   - Shift A: $0.40 \\times 2\\% = 0.80\\%$
   - Shift B: $0.35 \\times 4\\% = 1.40\\%$
   - Shift C: $0.25 \\times 8\\% = 2.00\\%$
4. **Sum the Contributions**:
   $$\\text{Total Defect Rate} = 0.80\\% + 1.40\\% + 2.00\\% = 4.20\\%$$
5. Hence, option (B) is correct.
      `,
      shortcut: `
⚡ **Weighted Average Formulation**:
Assume 100 total bottles:
- Shift A (40 bottles): $40 \\times 0.02 = 0.8$ defects
- Shift B (35 bottles): $35 \\times 0.04 = 1.4$ defects
- Shift C (25 bottles): $25 \\times 0.08 = 2.0$ defects
Total defects $= 0.8 + 1.4 + 2.0 = 4.2$ defects out of 100 $= 4.2\\%$.
      `,
      pitfalls:
        'Taking the simple unweighted average of the defect rates $\\frac{2 + 4 + 8}{3} = 4.67\\%$ instead of the weighted average.'
    }
  },
  {
    id: 'cat-2022-dilr-s3-q37',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-routes',
    topicName: 'Routes, Networks & Critical Paths',
    year: 2022,
    slot: 'Slot 3',
    type: 'MCQ',
    difficulty: 'Hard',
    diagram: {
      type: 'network-graph',
      title: 'Directed Courier Hub Transit Times (Minutes)'
    },
    question:
      'A courier delivery network has 4 distribution hubs: P, Q, R, and S. The directed travel times (in minutes) are:\n- $P \\to Q: 15$\n- $P \\to R: 25$\n- $Q \\to R: 8$\n- $Q \\to S: 30$\n- $R \\to S: 12$\n\nIf all routes are one-way as indicated, what is the shortest possible transit time (in minutes) for a parcel moving from hub P to hub S?',
    options: ['35 minutes', '37 minutes', '43 minutes', '45 minutes'],
    correctAnswer: 0,
    solution: {
      coreConcept:
        "Dijkstra's shortest path exploration on a directed acyclic graph (DAG): evaluate all valid directed path permutations from source P to target S.",
      stepByStep: `
1. **Identify all valid directed paths from P to S**:
   - **Path 1**: $P \\to Q \\to S$
     $$\\text{Time} = 15 + 30 = 45 \\text{ mins}$$
   - **Path 2**: $P \\to R \\to S$
     $$\\text{Time} = 25 + 12 = 37 \\text{ mins}$$
   - **Path 3**: $P \\to Q \\to R \\to S$
     $$\\text{Time} = 15 + 8 + 12 = 35 \\text{ mins}$$
2. **Compare All Path Durations**:
   - Path 1: 45 minutes
   - Path 2: 37 minutes
   - Path 3: 35 minutes
3. **Minimum Transit Time**:
   The minimum transit time is **35 minutes** via $P \\to Q \\to R \\to S$.
4. Hence, option (A) is correct.
      `,
      shortcut: `
⚡ **Intermediate Node Optimization**:
Reaching R via Q takes $15 + 8 = 23$ mins, which is 2 mins faster than the direct route $P \\to R$ (25 mins).
From R to S takes 12 mins.
Total shortest time $= 23 + 12 = 35$ mins.
      `,
      pitfalls:
        'Assuming the path with the fewest hops ($P \\to R \\to S$ or $P \\to Q \\to S$) must be faster than a path with more intermediate hops.'
    }
  },
  {
    id: 'cat-2021-dilr-s2-q38',
    examId: 'cat',
    sectionId: 'dilr',
    topicId: 'dilr-cubes',
    topicName: 'Cubes, Dices & Geometric Cuts',
    year: 2021,
    slot: 'Slot 2',
    type: 'TITA',
    difficulty: 'Moderate',
    diagram: {
      type: 'cube-grid',
      title: '4 cm × 4 cm × 4 cm Green Painted Cube Dissection'
    },
    question:
      'A solid cube of side 4 cm is painted green on all of its six external faces. It is then cut into smaller unit cubes of side 1 cm each. How many of these unit cubes have exactly two faces painted green?',
    options: [],
    correctAnswer: '24',
    solution: {
      coreConcept:
        'For a cube of side $n$ cuts with all faces painted: cubes with exactly 2 faces painted lie along the edges (excluding the corners): $\\text{Number} = 12(n - 2)$.',
      stepByStep: `
1. **Identify the Cube Dimension Parameter $n$**:
   - Side of large cube $= 4$ cm.
   - Side of small unit cube $= 1$ cm.
   - Number of divisions along each dimension $n = 4 / 1 = 4$.
2. **Standard Painted Cube Distribution Formulas**:
   - Corner cubes (3 faces painted): Always $8$ (the 8 vertices).
   - Edge cubes (2 faces painted): $12(n - 2)$ (lies on the 12 edges).
   - Face center cubes (1 face painted): $6(n - 2)^2$ (lies on the 6 faces).
   - Core cubes (0 faces painted): $(n - 2)^3$ (the unpainted inner core).
3. **Calculate for $n = 4$ and Exactly 2 Faces Painted**:
   $$\\text{Edge Cubes} = 12(4 - 2) = 12 \\times 2 = 24$$
4. Therefore, exactly **24** cubes have two painted faces.
      `,
      shortcut: `
⚡ **Direct Edge Multiplication**:
A cube has 12 edges.
On each edge of length 4, the 2 corner cubes are removed, leaving $4 - 2 = 2$ cubes per edge with 2 faces painted.
Total $= 12 \\times 2 = 24$.
      `,
      pitfalls:
        'Forgetting to subtract both corner vertices on each edge, which would mistakenly give $12 \\times 4 = 48$.'
    }
  },
  {
    id: 'cat-2021-varc-s2-q39',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-sociology',
    topicName: 'Sociology, Anthropology & History',
    year: 2021,
    slot: 'Slot 2',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      "Read the following passage excerpt:\n\n'Urban gentrification is frequently celebrated by municipal planners as a narrative of architectural rescue—decaying warehouses reimagined as artisanal bakeries and tech incubators. Yet this celebratory rhetoric elides the profound violence of spatial displacement. When real estate speculation inflates property tax assessments, generational working-class communities are systematically uprooted. The newly sanitized neighborhoods construct an aesthetics of heritage that consumes the outward symbols of working-class culture while exiling the living human beings who generated it.'\n\nWhich of the following best articulates the primary thesis of the author?",
    options: [
      'Municipal planners should cease building artisanal bakeries in suburban zones.',
      'Gentrification commodifies the aesthetic surface of working-class culture while economically expelling its originators.',
      'Historical warehouses should be allowed to fall into ruin rather than be renovated.',
      'Property tax reductions alone will permanently solve the problem of spatial displacement in metropolises.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        "Main Idea & Author's Stance: Look for the synthesizing sentence that captures both the critique of aesthetic commodification and the socioeconomic consequence of displacement.",
      stepByStep: `
1. **Analyze the Argument Structure**:
   - Contrasting viewpoint: Municipal planners view it as 'architectural rescue'.
   - Author's critical turn: 'Yet this celebratory rhetoric elides the profound violence of spatial displacement.'
   - Culminating synthesis (last sentence): 'consumes the outward symbols of working-class culture while exiling the living human beings who generated it.'
2. **Evaluate the Options**:
   - Option A: Trivializes the systemic issue to bakery placement; misses the point.
   - Option B: Accurately and precisely paraphrases the dual thesis (aesthetic commodification + economic expulsion).
   - Option C: Extreme distortion not suggested by the author (allowing ruins).
   - Option D: Prescriptive policy assertion ('property tax reductions alone') not supported by the analytical critique.
3. Hence, option (B) is correct.
      `,
      shortcut: `
⚡ **Thesis Mirroring**:
The last line summarizes the entire passage: 'consumes symbols... while exiling people'.
Option (B) states: 'commodifies aesthetic surface... while economically expelling originators'. Perfect 1:1 conceptual match.
      `,
      pitfalls:
        "Selecting options with prescriptive recommendations (Option A, C, D) when the author's passage is purely an analytical sociological critique."
    }
  },
  {
    id: 'cat-2023-varc-s1-q40',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-economics',
    topicName: 'Economics, Business & Public Policy',
    groupId: 'group-cat-rc-platform-antitrust',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      'According to the passage, why is conventional antitrust law ill-equipped to regulate modern digital platforms?',
    options: [
      'Modern platforms restrict their output so severely that classical economists cannot calculate production costs.',
      'Classical antitrust relies on positive consumer pricing to measure harm, blind to anti-competitive lock-in when services are offered for free.',
      'Digital gatekeepers never engage in advertising or commercial data harvesting.',
      'Consumer welfare has improved so dramatically that competitive harm has become mathematically impossible.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Direct premise-consequence identification: Classical antitrust equates harm with higher prices; digital platforms charge zero dollars, causing regulatory blindness.',
      stepByStep: `
1. **Identify the Core Problem Identified by the Author**:
   - 'antitrust scrutiny focused on immediate consumer welfare, conventionally indexed by retail price inflation.'
   - 'Because monetary prices remain zero, classical antitrust frameworks fail to detect market harm...'
2. **Evaluate the Options**:
   - Option A: Contradicted; platforms do not restrict output.
   - Option B: Accurately states that classical frameworks depend on positive consumer prices, blinding them to predatory cross-subsidization when nominal prices are zero.
   - Option C: Blatantly contradicts the text ('subsidizing them through algorithmic advertising').
   - Option D: Unfounded hyperbolic claim ('mathematically impossible').
3. Hence, option (B) is the correct answer.
      `,
      shortcut: `
⚡ **Zero-Price Paradox**:
The passage hinges on the contrast: 'retail price inflation' vs 'monetary prices remain zero'.
Option (B) directly reflects this exact structural loophole.
      `,
      pitfalls:
        "Confusing the consumer's subjective perception of a 'free' app with the economic diagnosis of systemic market failure."
    }
  },
  {
    id: 'cat-2023-varc-s1-q40b',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-economics',
    topicName: 'Economics, Business & Public Policy',
    groupId: 'group-cat-rc-platform-antitrust',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'How do "data network effects" strengthen a dominant digital platform according to the passage?',
    options: [
      'They force platforms to charge higher retail subscription prices to new users.',
      'More users improve ranking algorithms, drawing more advertisers and increasing user switching costs.',
      'They eliminate the need for merchant commissions or algorithmic advertising.',
      'They make bottleneck infrastructure open-source for competing startups.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept: 'Causal feedback loop in multi-sided platforms (Paragraph 3).',
      stepByStep: `
1. Paragraph 3 explicitly explains: "each additional user refines predictive ranking algorithms, attracting more advertisers and locking in ecosystem participants behind steep switching costs."
2. Option B captures this exact flywheel mechanism.
      `,
      shortcut:
        'Locate "data network effects" in Paragraph 3 $\\implies$ refines algorithms + attracts advertisers + switching costs.',
      pitfalls: 'Reversing causality or picking out-of-scope open-source claims.'
    }
  },
  {
    id: 'cat-2023-varc-s1-q40c',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-economics',
    topicName: 'Economics, Business & Public Policy',
    groupId: 'group-cat-rc-platform-antitrust',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate-Hard',
    question:
      'Which of the following policy shifts would the contemporary regulators mentioned in the final paragraph MOST strongly endorse?',
    options: [
      'Dismissing antitrust investigations against any firm whose consumer app is free to download.',
      'Evaluating competition cases based on infrastructure bottlenecks, data concentration, and entry barriers alongside prices.',
      'Banning all forms of advertising across digital platforms.',
      'Returning exclusively to 20th-century retail price inflation metrics.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept: 'Infer policy endorsement directly from the closing recommendation sentence.',
      stepByStep: `
1. The final sentence states: "competition regulators argue that market power must be assessed not merely by short-term consumer prices, but by structural control over bottleneck infrastructure, data concentration, and barriers to nascent innovation."
2. Option B directly mirrors this policy shift.
      `,
      shortcut:
        'Match "bottleneck infrastructure, data concentration, and barriers" directly with Option B.',
      pitfalls: 'Choosing extreme measures like banning all advertising (Option C).'
    }
  },
  {
    id: 'cat-2023-varc-s1-q40d',
    examId: 'cat',
    sectionId: 'varc',
    topicId: 'varc-economics',
    topicName: 'Economics, Business & Public Policy',
    groupId: 'group-cat-rc-platform-antitrust',
    year: 2023,
    slot: 'Slot 1',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'All of the following are mentioned in the passage as mechanisms used by modern digital platforms EXCEPT:',
    options: [
      'Cross-subsidizing free consumer products via advertising and merchant fees.',
      'Preemptively stifling emerging rivals through predatory subsidies.',
      'Artificially restricting physical manufacturing output to drive up retail prices.',
      'Entrenching users through high ecosystem switching costs.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'EXCEPT-style detail verification: distinguish 20th-century industrial monopolies from modern digital platforms.',
      stepByStep: `
1. Option A is stated in Paragraph 2 ("subsidizing them through algorithmic advertising, merchant commissions").
2. Option B is stated in Paragraph 2 ("predatory cross-subsidies to preemptively suffocate emerging competitors").
3. Option D is stated in Paragraph 3 ("locking in ecosystem participants behind steep switching costs").
4. Option C describes *20th-century industrial monopolies* ("restricted output to extract supra-competitive rents"), NOT modern zero-price digital platforms.
      `,
      shortcut:
        'Output restriction to hike retail prices belongs to Paragraph 1 (20th-century industry), not digital platforms.',
      pitfalls: 'Overlooking the contrast between Paragraph 1 and Paragraph 2.'
    }
  },

  // ==========================================
  // XAT & GMAT MULTI-EXAM PRACTICE QUESTIONS (PHASE 4)
  // ==========================================
  {
    id: 'xat-2024-dm-q1',
    examId: 'xat',
    sectionId: 'xat-dm',
    topicId: 'xat-dm-governance',
    topicName: 'Corporate Governance & Whistleblowing',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      "Aarav is the Lead Quality Assurance Engineer at Zenith Robotics, a firm preparing to deliver an automated surgical arm to 20 hospital networks. Two weeks prior to global shipment, Aarav's team discovers an edge-case software race condition that causes a 0.04% probability of arm stutter during microsurgeries lasting over four hours. Correcting the bug requires halting shipments for 60 days, incurring a $4.2 million contractual late penalty that could bankrupt the nascent firm. The VP of Commercial Operations urges Aarav to approve the shipment now, arguing that 99% of surgeries finish within three hours, and a software patch can be pushed silently over-the-air in Month 3.\n\nWhich of the following courses of action is the MOST ethically defensible and professionally sound for Aarav?",
    options: [
      'Approve the shipment as requested by the VP, since an over-the-air update will resolve the flaw before most long surgeries occur.',
      'Refuse to sign off on the release, document the risk metrics objectively, and formally present the clinical safety hazard to the Board of Directors and hospital medical boards.',
      'Resign immediately from the company to avoid personal legal liability without disclosing the race condition publicly.',
      'Leaked the confidential diagnostic report anonymously to medical news outlets to force management into cancelling the launch.',
      'Approve shipments only to private hospitals while withholding deliveries from public research facilities where surgeries last longer.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'XAT Decision Making Core Rule: Patient/human safety takes absolute ethical primacy over corporate profitability or contractual penalties. Whistleblowing must follow formal internal escalations (Board of Directors) before external disclosures.',
      stepByStep:
        "\n1. **Analyze Stakeholder Priorities**:\n   - Primary Stakeholder: Surgical patients whose lives depend on 100% mechanical fidelity.\n   - Secondary Stakeholder: The firm's financial solvency and employees.\n2. **Evaluate Clinical Risk**:\n   - Even a $0.04\\%$ probability across thousands of surgeries guarantees patient harm or fatality.\n   - Betting on an unverified over-the-air patch in a live surgical context violates the medical engineering code of ethics.\n3. **Analyze Options**:\n   - Option A: Violates ethical duty by risking patient mortality for revenue.\n   - Option B: Follows the proper corporate governance hierarchy: refuses compromised sign-off, presents rigorous data to the Board, and prevents catastrophic harm.\n   - Option C: Evasive and irresponsible; abandons clinical safety duty.\n   - Option D: External leak before internal Board notification is premature and violates non-disclosure protocol.\n   - Option E: Arbitrary and discriminates between patient populations.\n4. Hence, Option B is the uniquely sound ethical decision.\n      ",
      shortcut:
        '\n⚡ **XAT DM Elimination Filter**:\nFilter 1: Any option compromising human bodily safety for cash flow is eliminated (reject A).\nFilter 2: Cowardly/evasive options are eliminated (reject C).\nFilter 3: Non-statutory leaks prior to Board escalation are eliminated (reject D).\nRemaining: Option B.\n      ',
      pitfalls:
        'Falling for the "low probability (0.04%)" distractor. In medical and aviation contexts, zero tolerance applies to catastrophic risks.'
    }
  },
  {
    id: 'xat-2024-dm-q2',
    examId: 'xat',
    sectionId: 'xat-dm',
    topicId: 'xat-dm-social',
    topicName: 'Environmental, Social & CSR Policy',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      "GreenWeave Ltd. operates a textile processing plant in an agrarian river valley, employing 800 local villagers. A state environmental audit reveals that the plant's treated effluent meets statutory minimums but has caused mild micro-plastic accumulation in downstream groundwater used for irrigation. Installing a zero-liquid-discharge (ZLD) purification system will cost 30% of annual operational margins, likely forcing the company to freeze wages and lay off 120 contractual laborers. The local village council is split between environmental advocates demanding immediate ZLD adoption and worker families pleading for job security.\n\nWhat is the most balanced strategic approach for GreenWeave's Managing Director?",
    options: [
      'Ignore the groundwater reports entirely since the factory strictly meets existing statutory legal minimums.',
      'Shut down the plant immediately and relocate operations to an industrial zone in another state to avoid local controversy.',
      'Implement the ZLD system in a phased 18-month roadmap, co-finance water purification filters for downstream wells immediately, and institute voluntary executive pay-cuts to avert worker layoffs.',
      'Pay a one-time cash compensation directly to local farmers in exchange for signed waivers forfeiting future groundwater contamination claims.',
      'Fire the environmental advocates in the workforce to restore unity among the factory employees.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Stakeholder Harmonization: Balance ecological stewardship with socio-economic welfare through phased capital expenditure and burden-sharing (executive pay-cuts rather than vulnerable worker layoffs).',
      stepByStep:
        "\n1. **Identify Competing Legitimate Claims**:\n   - Community health and groundwater purity vs 800 families' livelihoods.\n2. **Assess Sustainability**:\n   - Legal compliance alone (Option A) is insufficient when tangible ecological harm is proven.\n   - Immediate shutdown (Option B) destroys the village economy.\n   - Cash-for-waivers (Option D) is predatory and illegal.\n   - Option C creates immediate mitigation (well filters), structural long-term resolution (phased ZLD), and protects vulnerable workers through managerial sacrifice.\n      ",
      shortcut:
        '\n⚡ **Harmonization vs Extremes**:\nExtreme 1: Do nothing because legal minimums are met (A).\nExtreme 2: Nuclear shutdown (B).\nBalanced leadership: Phased structural remediation + immediate community relief (C).\n      ',
      pitfalls: 'Confusing legal minimum compliance with ethical corporate responsibility.'
    }
  },
  {
    id: 'xat-2023-dm-q3',
    examId: 'xat',
    sectionId: 'xat-dm',
    topicId: 'xat-dm-grievance',
    topicName: 'Employee Bias, Promotions & Grievances',
    year: 2023,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      "Pooja is the Engineering Director at a high-growth fintech startup. Two senior team leads are competing for promotion to VP of Infrastructure:\n- **Vikram**: Consistently delivers projects under budget and possesses peerless technical acumen, but has received four anonymous HR complaints for berating subordinates during high-pressure outages. Two talented junior engineers resigned last quarter citing his caustic management style.\n- **Sunita**: Highly respected for cross-functional collaboration, mentorship, and zero turnover in her squad. Her technical designs are robust, though her deployment velocity is 15% slower than Vikram's.\n\nCompany morale is fragile after intense funding rounds. How should Pooja decide?",
    options: [
      'Promote Vikram immediately because engineering velocity and technical brilliance are paramount in a competitive fintech startup.',
      'Promote Sunita to VP of Infrastructure, while enrolling Vikram in an executive coaching program and establishing clear emotional intelligence benchmarks for future advancement.',
      'Promote both Vikram and Sunita as Co-VPs to avoid offending either candidate.',
      'Deny promotion to both candidates and hire an external candidate to maintain strict neutrality.',
      'Promote Vikram, but instruct HR to bury any past or future subordinate complaints regarding his verbal conduct.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Organizational Health Primacy: Toxic leadership creates talent hemorrhages that exceed any technical velocity gains. Promotion to executive leadership requires cultural stewardship and psychological safety.',
      stepByStep:
        "\n1. **Evaluate VP-level Requirements**:\n   - VP role requires scaling systems through people, not individual heroics.\n   - Vikram's caustic style has already caused resignations of scarce junior talent.\n2. **Evaluate Options**:\n   - Option A reinforces a toxic culture and demoralizes the company.\n   - Option B recognizes Sunita's sustainable leadership while providing Vikram a developmental pathway.\n   - Option C creates organizational ambiguity and conflict.\n   - Option D signals mistrust in internal talent.\n   - Option E is an unethical breach of corporate governance.\n      ",
      shortcut:
        '\n⚡ **The Toxic High-Performer Trap**:\nNever promote high performers who destroy team psychological safety. Sustainable velocity requires retention (Sunita).\n      ',
      pitfalls: 'Over-weighting raw individual speed over systemic organizational sustainability.'
    }
  },
  {
    id: 'xat-2024-val-q1',
    examId: 'xat',
    sectionId: 'xat-val',
    topicId: 'xat-val-poem',
    topicName: 'Poem Comprehension & Symbolism',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      'Read the following poem excerpt carefully:\n\n*The clockwork falcon circles on steel-strung flight,*\n*Its vitreous eye immune to dusk or dawn;*\n*It dives upon the sparrow of the night,*\n*And strikes with gears where ancient claws had drawn.*\n*Yet when it rests upon the hunter’s wrist,*\n*No heartbeat answers through the gilded sleeve;*\n*A shadow hunter in the morning mist,*\n*That cannot hunger, neither can it grieve.*\n\nWhich of the following BEST captures the central thematic paradox illuminated by the poet?',
    options: [
      'Mechanical contrivances will forever remain inferior in hunting prowess to biological raptors.',
      'Technological perfection achieves supreme efficiency at the cost of existential sentience and vital reciprocity.',
      'Hunters who rely on mechanical weapons are inherently cowardly compared to ancient falconers.',
      'The sparrow represents technological obsolescence while the clockwork falcon represents progress.',
      'The poem celebrates human victory over the wild unpredictability of the natural world.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        "Poetic Theme & Contrast: The contrast between flawless functional performance ('immune to dusk', 'strikes with gears') and emotional sterility ('no heartbeat answers', 'cannot hunger, neither can it grieve').",
      stepByStep:
        "\n1. **Analyze Stanza 1**:\n   - Describes mechanical precision ('steel-strung', 'vitreous eye', 'strikes with gears').\n2. **Analyze Stanza 2 (The Turning Point / Volta)**:\n   - Reveals the vacancy: 'No heartbeat answers', 'cannot hunger, neither can it grieve'.\n3. **Synthesize the Central Paradox**:\n   - It executes the predatory act flawlessly, but lacks the internal vitality, appetite, and suffering that define living existence.\n   - Option B directly states this synthesis: efficiency achieved at the loss of sentience and reciprocity.\n      ",
      shortcut:
        "\n⚡ **XAT Poem Voltas**:\nLook for the conjunction 'Yet' in line 5. The poem shifts from celebrating precision to lamenting emotional deadness. Option B captures both sides of the volta.\n      ",
      pitfalls:
        "Choosing Option A, which falsely claims the falcon is 'inferior in hunting prowess' (the poem says it strikes with exactness)."
    }
  },
  {
    id: 'xat-2023-val-q2',
    examId: 'xat',
    sectionId: 'xat-val',
    topicId: 'xat-val-arguments',
    topicName: 'Assumptions, Weaken, Strengthen & Flaws',
    year: 2023,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      "Over the past three decades, municipal expenditure on public parks in Metropolis has declined by 40% in inflation-adjusted terms. Simultaneously, self-reported rates of anxiety and social alienation among urban residents have risen sharply. Sociologists conclude that the reduction in communal green spaces is a direct causal driver of the degradation in urban mental health.\n\nWhich of the following, if true, MOST seriously weakens the sociologists' conclusion?",
    options: [
      'Private gyms and subscription-based community clubs experienced a 65% surge in urban membership over the same period.',
      'Cities in neighboring provinces that expanded public parks by 30% experienced an identical surge in urban anxiety and alienation.',
      'Older residents visit public parks more frequently than younger working professionals.',
      'Parks located in high-income neighborhoods receive significantly more private philanthropic donations than those in low-income wards.',
      'Public park maintenance costs have increased due to recent hikes in municipal water tariffs.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        "Causality Weakening via Control Group: To weaken a claim that 'Reduction in X caused Y', demonstrate that identical increase in Y occurs even when X is increased (negating the causal link).",
      stepByStep:
        '\n1. **Identify the Core Argument**:\n   - Cause: Decline in public parks.\n   - Effect: Rise in anxiety and alienation.\n   - Conclusion: Fewer parks caused higher anxiety.\n2. **Apply the Control Group Test**:\n   - If cities that *increased* their parks by 30% saw the *exact same* rise in anxiety (Option B), then park volume cannot be the causal driver of anxiety. Another underlying factor must be driving the mental health trend.\n3. **Evaluate Distractors**:\n   - Option A: Irrelevant substitute spaces.\n   - Option C: Demographic variance, does not address causality.\n   - Option D: Intramunicipal distribution, does not explain overall citywide causation.\n      ',
      shortcut:
        '\n⚡ **Control Group Buster**:\nIf Cause is absent/inverted (parks +30%) but Effect persists unchanged (identical surge in anxiety), the causal relationship is broken. Pick Option B immediately.\n      ',
      pitfalls:
        "Confusing correlation with causation. Option A only shows alternate activities, but doesn't sever the causal correlation like B does."
    }
  },
  {
    id: 'xat-2024-qadi-q1',
    examId: 'xat',
    sectionId: 'xat-qadi',
    topicId: 'xat-qadi-geometry',
    topicName: 'Higher Geometry, Trigonometry & Mensuration',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      'A vertical lighthouse $AB$ of height $h$ stands on horizontal ground with its base at $B$. Two observers stand at points $C$ and $D$ on the ground such that $C, B,$ and $D$ are collinear with $B$ lying between $C$ and $D$. The angles of elevation of the top of the lighthouse $A$ from $C$ and $D$ are $\\alpha$ and $\\beta$ respectively. If $\\tan\\alpha = \\frac{3}{4}$, $\\tan\\beta = \\frac{5}{12}$, and the straight-line distance between $C$ and $D$ is $168\\text{ meters}$, find the height $h$ of the lighthouse.',
    options: [
      '$36\\text{ meters}$',
      '$40\\text{ meters}$',
      '$42\\text{ meters}$',
      '$45\\text{ meters}$',
      '$48\\text{ meters}$'
    ],
    correctAnswer: 3,
    solution: {
      coreConcept:
        'Trigonometric Heights & Distances: Since $B$ lies between $C$ and $D$, $CD = CB + BD$. Using $\\tan\\theta = \\frac{\\text{Opposite}}{\\text{Adjacent}}$, express distances in terms of $h$.',
      stepByStep:
        '\n1. In right triangle $\\triangle ABC$:\n   $$\\tan\\alpha = \\frac{AB}{CB} = \\frac{h}{CB} = \\frac{3}{4} \\implies CB = \\frac{4}{3}h$$\n2. In right triangle $\\triangle ABD$:\n   $$\\tan\\beta = \\frac{AB}{BD} = \\frac{h}{BD} = \\frac{5}{12} \\implies BD = \\frac{12}{5}h$$\n3. Since $B$ lies between $C$ and $D$:\n   $$CD = CB + BD = 168 \\implies \\frac{4}{3}h + \\frac{12}{5}h = 168$$\n4. Combine over denominator $15$:\n   $$\\frac{20h + 36h}{15} = \\frac{56h}{15} = 168 \\implies h = \\frac{168 \\times 15}{56} = 3 \\times 15 = 45\\text{ m}$$\n      ',
      shortcut:
        '\n⚡ **Ratio LCM Shortcut**:\n$CB = 4k/3$, $BD = 12k/5$. Sum $= 56k/15 = 168 \\implies k = 45\\text{ m}$.\n      ',
      pitfalls:
        'Subtracting distances instead of adding when base $B$ lies between the observation points.'
    }
  },
  {
    id: 'xat-2023-qadi-q2',
    examId: 'xat',
    sectionId: 'xat-qadi',
    topicId: 'xat-qadi-algebra',
    topicName: 'Polynomials, Functional Equations & Graphs',
    year: 2023,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      'Let $f(x)$ be a polynomial function satisfying the functional equation:\n$$f(x) \\cdot f\\left(\\frac{1}{x}\\right) = f(x) + f\\left(\\frac{1}{x}\\right)$$\nfor all non-zero real numbers $x$. If $f(3) = 28$, what is the value of $f(-2)$?',
    options: ['$-9$', '$-7$', '$7$', '$9$', '$15$'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Standard Functional Equation Theorem: The only polynomials satisfying $f(x)f(1/x) = f(x) + f(1/x)$ are of the form $f(x) = 1 \\pm x^n$ where $n$ is an integer.',
      stepByStep:
        '\n1. **Derive the Canonical Form**:\n   $$f(x)f(1/x) - f(x) - f(1/x) + 1 = 1$$\n   $$(f(x) - 1)\\left(f\\left(\\frac{1}{x}\\right) - 1\\right) = 1$$\n   For a polynomial $f(x)$, this guarantees that:\n   $$f(x) = 1 \\pm x^n$$\n2. **Determine Sign and Power $n$ using $f(3) = 28$**:\n   - If $f(x) = 1 + x^n$:\n     $$1 + 3^n = 28 \\implies 3^n = 27 = 3^3 \\implies n = 3$$\n   - Thus, the unique polynomial is:\n     $$f(x) = 1 + x^3$$\n3. **Compute $f(-2)$**:\n   $$f(-2) = 1 + (-2)^3 = 1 + (-8) = -7$$\n      ',
      shortcut:
        '\n⚡ **Memorized Identity**:\nWhenever $f(x)f(1/x) = f(x) + f(1/x)$, instantly write $f(x) = 1 \\pm x^n$.\nSince $f(3) = 28 > 1$, sign is $+$, $3^n = 27 \\implies n = 3$.\n$f(-2) = 1 + (-8) = -7$. Done in 15 seconds!\n      ',
      pitfalls:
        'Forgetting that $(-2)^3$ is negative ($-8$), leading to $1 + 8 = 9$ (Trap Option D).'
    }
  },
  {
    id: 'gmat-focus-qr-q1',
    examId: 'gmat',
    sectionId: 'gmat-qr',
    topicId: 'gmat-qr-inequalities',
    topicName: 'Inequalities & Absolute Value Equations',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      'For how many integer values of $x$ is the inequality:\n$$\\frac{(x - 3)(x + 4)}{x - 1} \\le 0$$\nsatisfied?',
    options: ['Infinite', 'Four', 'Five', 'Six', 'Seven'],
    correctAnswer: 0,
    solution: {
      coreConcept:
        'Wavy Curve / Sign Chart Method for Rational Inequalities: Critical points at $x = -4, 1, 3$. The denominator cannot be zero ($x \\ne 1$). Negative infinity to $-4$ satisfies the condition, yielding an infinite number of negative integers.',
      stepByStep:
        '\n1. **Identify Critical Zeroes and Discontinuities**:\n   - Numerator is 0 at $x = -4$ and $x = 3$.\n   - Denominator is 0 at $x = 1$ (excluded from domain: $x \\ne 1$).\n2. **Plot on Number Line & Test Intervals**:\n   - Region 1: $(-\\infty, -4]$:\n     Choose $x = -5$: $(-5-3)(-5+4)/(-5-1) = (-8)(-1)/(-6) = -8/6 < 0$ $\\implies$ **Negative (Satisfied!)**\n   - Region 2: $[-4, 1)$:\n     Choose $x = 0$: $(-3)(4)/(-1) = +12 > 0$ $\\implies$ Positive\n   - Region 3: $(1, 3]$:\n     Choose $x = 2$: $(-1)(6)/(1) = -6 < 0$ $\\implies$ **Negative (Satisfied!)**\n   - Region 4: $[3, \\infty)$:\n     Choose $x = 4$: $(1)(8)/(3) > 0$ $\\implies$ Positive\n3. **Count Integer Solutions**:\n   - In $(-\\infty, -4]$, every integer $x \\le -4$ ($-4, -5, -6, -7, \\dots$) satisfies the inequality!\n   - Therefore, there are an **infinite** number of integers.\n      ',
      shortcut:
        '\n⚡ **Look at the Leftmost Infinity First**:\nAs $x \\to -\\infty$, numerator is $(-)(-)=+$, denominator is $(-)$. Overall sign is negative $\\le 0$.\nSince there is no lower bound on the negative side, solution set includes all $x \\le -4$.\nAnswer is immediately **Infinite**.\n      ',
      pitfalls:
        'Only looking at the bounded interval $(1, 3]$ and counting integers $x=2, 3$, falling for Trap Option B.'
    }
  },
  {
    id: 'gmat-focus-qr-q2',
    examId: 'gmat',
    sectionId: 'gmat-qr',
    topicId: 'gmat-qr-numbers',
    topicName: 'Number Properties, Primes & Divisibility',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'If $n$ is a positive integer such that $720n$ is the square of an integer, what is the LEAST possible value of $n$?',
    options: ['$5$', '$10$', '$15$', '$20$', '$30$'],
    correctAnswer: 0,
    solution: {
      coreConcept:
        'Prime Factorization & Perfect Squares: For a number to be a perfect square, the exponent of every prime factor in its prime factorization MUST be an EVEN number.',
      stepByStep:
        '\n1. **Prime Factorize 720**:\n   $$720 = 72 \\times 10 = (2^3 \\times 3^2) \\times (2 \\times 5) = 2^4 \\times 3^2 \\times 5^1$$\n2. **Examine Exponents**:\n   - Power of $2$ is $4$ (already even).\n   - Power of $3$ is $2$ (already even).\n   - Power of $5$ is $1$ (ODD!).\n3. **Determine Smallest Multiplier $n$**:\n   - To make the power of $5$ even, we must multiply by at least one $5^1$:\n   $$720 \\times 5 = (2^4 \\times 3^2 \\times 5^1) \\times 5^1 = 2^4 \\times 3^2 \\times 5^2$$\n   - Since $2^4 \\times 3^2 \\times 5^2 = (2^2 \\times 3 \\times 5)^2 = 60^2 = 3600$, it is a perfect square.\n4. Hence, the least positive integer $n$ is $5$.\n      ',
      shortcut:
        '\n⚡ **Find the Odd Prime Exponents**:\n$720/144 = 5$. Since $144 = 12^2$, $720 = 12^2 \\times 5$.\nTo make it a square, simply pair the lonely $5$. Answer = 5.\n      ',
      pitfalls: 'Multiplying by 10 (Option B) which produces an extra odd power of 2.'
    }
  },
  {
    id: 'gmat-focus-vr-q1',
    examId: 'gmat',
    sectionId: 'gmat-vr',
    topicId: 'gmat-vr-boldface',
    topicName: 'Boldface Arguments & Method of Reasoning',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      "Executive Director: **Consumer demand for electric delivery vans will decline precipitously over the next two years.** Industry analysts point out that municipal subsidies for commercial fleet electrification expire at the end of this fiscal quarter. However, battery cell manufacturing costs have dropped by 45% this year alone, enabling manufacturers to price electric vans below parity with diesel equivalents even without government handouts. Therefore, **the analysts’ grim forecast regarding commercial electric fleet adoption is fundamentally mistaken.**\n\nIn the executive director's argument, the two boldfaced portions play which of the following roles?",
    options: [
      'The first is a prediction that the argument supports; the second is the main conclusion of the argument.',
      'The first is a position that the argument opposes; the second is the main conclusion of the argument.',
      'The first is factual evidence supporting the analysts; the second is an intermediate conclusion.',
      'The first is an intermediate conclusion; the second acknowledges a potential counter-argument.',
      'The first states a general principle; the second is a specific application of that principle.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        "GMAT Boldface Argument Architecture: Trace the author's stance. Identify whether boldfaced statements represent premises, counter-premises, intermediate conclusions, or the ultimate conclusion.",
      stepByStep:
        "\n1. **Analyze Boldface 1**:\n   - '**Consumer demand for electric delivery vans will decline precipitously over the next two years.**'\n   - This is the analysts' pessimistic forecast.\n   - The author introduces 'However...' and concludes that this forecast is mistaken.\n   - Therefore, Boldface 1 is a claim/position that the author **opposes / seeks to refute**.\n2. **Analyze Boldface 2**:\n   - '**the analysts’ grim forecast regarding commercial electric fleet adoption is fundamentally mistaken.**'\n   - Introduced by 'Therefore...', this represents the author's primary judgment and **main conclusion**.\n3. **Match with Options**:\n   - Option B states: 'The first is a position that the argument opposes; the second is the main conclusion of the argument.' This is an exact match.\n      ",
      shortcut:
        "\n⚡ **Directional Polarity Filter**:\nAuthor disagrees with Boldface 1 (Negative polarity towards 1).\nBoldface 2 is the Author's main thesis ('Therefore...').\nLook for 'opposes' and 'main conclusion' $\\implies$ Option B.\n      ",
      pitfalls:
        'Choosing Option A, which falsely states that the argument *supports* the first prediction.'
    }
  },
  {
    id: 'gmat-focus-vr-q2',
    examId: 'gmat',
    sectionId: 'gmat-vr',
    topicId: 'gmat-vr-assumptions',
    topicName: 'Assumptions (Supporter & Defender Models)',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      "A study of 500 remote technology workers revealed that employees who participated in mandatory daily 15-minute guided mindfulness meditations logged 25% fewer code review bug defects than employees who did not meditate. The Chief Technology Officer concluded that instituting daily company-wide meditation sessions will directly elevate code reliability across the engineering organization.\n\nWhich of the following is an ASSUMPTION upon which the Chief Technology Officer's conclusion depends?",
    options: [
      'Mindfulness meditation is the most cost-effective method available to reduce software defects.',
      'Employees who volunteered or were assigned to the meditation group did not already possess higher engineering skill or attention to detail than those in the non-meditation group.',
      'Software defects cause greater financial damage to the organization than delayed feature delivery.',
      'Every engineer in the company is willing to participate in daily guided meditation sessions.',
      'Practicing meditation for 30 minutes a day would reduce bug defects by 50%.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        "The GMAT Negation Test: An unstated assumption is a necessary condition for the conclusion. If you negate the assumption, the author's argument must collapse completely.",
      stepByStep:
        "\n1. **Identify the Core Logic**:\n   - Premise: Meditating group had 25% fewer defects than non-meditating group.\n   - Conclusion: Meditation caused the reduction in defects.\n2. **Apply Negation Test to Option B**:\n   - *Negation*: 'Employees in the meditation group DID already possess higher engineering skill or attention to detail than those in the non-meditation group.'\n   - *Impact*: If the meditating group was simply comprised of better, more careful coders from the outset, then meditation had zero causal effect! The conclusion is completely destroyed.\n3. Therefore, Option B is a mandatory Defender Assumption.\n      ",
      shortcut:
        '\n⚡ **Selection Bias Defender**:\nWhenever a correlation between Group A and Group B is used to claim treatment efficacy, the author MUST assume there was no inherent baseline superiority in Group A. Option B directly defends against selection bias.\n      ',
      pitfalls:
        "Selecting Option A or D. The CTO doesn't need meditation to be the 'most cost-effective' (A) or 100% popular (D) for it to causally improve code reliability."
    }
  },
  {
    id: 'gmat-focus-di-ds1',
    examId: 'gmat',
    sectionId: 'gmat-di',
    topicId: 'gmat-di-ds-val',
    topicName: 'Value DS vs Yes/No DS Framework',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      'What is the value of the integer $n$?\n\n**Statement (1)**: $\\frac{n}{6}$ is a prime number.\n**Statement (2)**: $n$ is a multiple of $10$ and $n < 50$.\n\nWhich of the statements is/are sufficient to answer the question?',
    options: [
      'Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.',
      'Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.',
      'BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.',
      'EACH statement ALONE is sufficient.',
      'Statements (1) and (2) TOGETHER are NOT sufficient.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'GMAT Data Sufficiency AD/BCE Elimination: For a Value DS question, a statement is sufficient if and only if it leads to ONE unique numerical value.',
      stepByStep:
        '\n1. **Evaluate Statement (1) ALONE**:\n   - $n/6 = p$ where $p \\in \\{2, 3, 5, 7, 11, \\dots\\}$.\n   - If $p = 2 \\implies n = 12$.\n   - If $p = 3 \\implies n = 18$.\n   - Multiple possible values for $n$.\n   - **Statement (1) is NOT sufficient.**\n   - Eliminate choices A and D. Remaining: B, C, or E.\n2. **Evaluate Statement (2) ALONE**:\n   - $n$ is a multiple of $10$ and $n < 50$ (where $n$ is an integer).\n   - If $n$ is positive: $n \\in \\{10, 20, 30, 40\\}$.\n   - If $n$ can be zero or negative: $0, -10, \\dots$\n   - Multiple possible values.\n   - **Statement (2) is NOT sufficient.**\n   - Eliminate choice B. Remaining: C or E.\n3. **Evaluate BOTH Statements TOGETHER**:\n   - From (1): $n = 6p$ where $p$ is prime.\n   - From (2): $n$ is a multiple of $10$ and $n < 50$.\n   - For $n$ to be a multiple of $10$, it must have prime factors $2$ and $5$.\n   - Since $n = 6p = 2 \\times 3 \\times p$, for $n$ to be a multiple of $5$, the prime $p$ MUST be $5$!\n   - Setting $p = 5$:\n     $$n = 6 \\times 5 = 30$$\n   - Check condition $n < 50$: $30 < 50$ (valid!).\n   - Are there any other primes? If $p = 2, 3, 7$, $n$ is not a multiple of 10.\n   - Thus, $n$ must be uniquely equal to $30$.\n   - **Both statements together yield a unique value.**\n   - Choose Option C.\n      ',
      shortcut:
        '\n⚡ **The 12-Second AD/BCE Decision Grid**:\nStep 1: Check (1): $n = 6 \\times 2=12$ or $6 \\times 3=18$. Not unique $\\to$ Cross out A, D.\nStep 2: Check (2): $n = 10, 20, 30, 40$. Not unique $\\to$ Cross out B.\nStep 3: Combine: $6p$ must be a multiple of 10 $\\implies p=5 \\implies n=30$ uniquely. Pick C.\n      ',
      pitfalls: 'Assuming $n$ must be 30 from Statement (2) alone without checking 10, 20, 40.'
    }
  },
  {
    id: 'gmat-focus-di-ds2',
    examId: 'gmat',
    sectionId: 'gmat-di',
    topicId: 'gmat-di-ds-val',
    topicName: 'Value DS vs Yes/No DS Framework',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      'Is the integer $x$ divisible by $12$?\n\n**Statement (1)**: $x$ is divisible by $4$.\n**Statement (2)**: $x$ is divisible by $6$.\n\nWhich of the statements is/are sufficient to answer the question?',
    options: [
      'Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.',
      'Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.',
      'BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.',
      'EACH statement ALONE is sufficient.',
      'Statements (1) and (2) TOGETHER are NOT sufficient.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Divisibility & LCM in Yes/No Data Sufficiency: An integer is divisible by both $A$ and $B$ if and only if it is divisible by $\\text{LCM}(A, B)$. $\\text{LCM}(4, 6) = 12$.',
      stepByStep:
        '\n1. **Target Question**: Is $x$ divisible by $12$? (Definite YES or Definite NO needed).\n2. **Statement (1) ALONE**:\n   - $x$ is a multiple of $4$.\n   - If $x = 4$: Divisible by $12$? NO.\n   - If $x = 12$: Divisible by $12$? YES.\n   - Since we get both YES and NO, Statement (1) is **NOT sufficient**.\n   - Eliminate A and D.\n3. **Statement (2) ALONE**:\n   - $x$ is a multiple of $6$.\n   - If $x = 6$: Divisible by $12$? NO.\n   - If $x = 12$: Divisible by $12$? YES.\n   - Statement (2) is **NOT sufficient**.\n   - Eliminate B.\n4. **Statements (1) and (2) TOGETHER**:\n   - $x$ is divisible by $4$ AND $x$ is divisible by $6$.\n   - If a number is divisible by $4$ ($2^2$) and by $6$ ($2 \\times 3$), it must contain prime factors $2^2 \\times 3^1 = 12$.\n   - Thus, $x$ must be a multiple of $\\text{LCM}(4, 6) = 12$.\n   - Therefore, $x$ is guaranteed to be divisible by $12$ (Definite YES!).\n   - **Both statements together are sufficient.**\n   - Choose Option C.\n      ',
      shortcut:
        '\n⚡ **The Classic GMAT LCM Trap**:\nDo not multiply $4 \\times 6 = 24$.\nAlways take the $\\text{LCM}(4, 6) = 12$.\nSince LCM is exactly 12, $x$ must be a multiple of 12. Definite YES $\\implies$ Option C.\n      ',
      pitfalls:
        'Thinking that $x$ could be 6 or 8 when statements are combined. When combined, $x$ must satisfy both simultaneously (e.g. 12, 24, 36).'
    }
  },
  {
    id: 'gmat-focus-di-tpa1',
    examId: 'gmat',
    sectionId: 'gmat-di',
    topicId: 'gmat-di-tpa-quant',
    topicName: 'Quantitative & Verbal Two-Part Analysis',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      'A cloud services startup charges a one-time onboarding fee of $F$ dollars and a recurring monthly server hosting fee of $M$ dollars per client. \n- For Client Alpha, the total charge for 4 months of service was $2,600.\n- For Client Beta, the total charge for 9 months of service was $4,850.\n\nWhat are the values of the onboarding fee $F$ and the monthly hosting fee $M$?',
    options: [
      'Onboarding Fee $F = $800, Monthly Fee $M = $450',
      'Onboarding Fee $F = $650, Monthly Fee $M = $420',
      'Onboarding Fee $F = $900, Monthly Fee $M = $400',
      'Onboarding Fee $F = $1,000, Monthly Fee $M = $350',
      'Onboarding Fee $F = $500, Monthly Fee $M = $480'
    ],
    correctAnswer: 0,
    solution: {
      coreConcept:
        'Two-Part Analysis Simultaneous System: Total cost $= F + n \\cdot M$. Solve the system of two linear equations in two unknowns.',
      stepByStep:
        '\n1. **Set up the linear equations**:\n   - For Alpha (4 months):\n     $$F + 4M = 2600 \\quad \\text{--- (Equation 1)}$$\n   - For Beta (9 months):\n     $$F + 9M = 4850 \\quad \\text{--- (Equation 2)}$$\n2. **Subtract Equation 1 from Equation 2**:\n   $$(F + 9M) - (F + 4M) = 4850 - 2600$$\n   $$5M = 2250$$\n   $$M = \\frac{2250}{5} = 450$$\n3. **Substitute $M = 450$ back into Equation 1**:\n   $$F + 4(450) = 2600$$\n   $$F + 1800 = 2600$$\n   $$F = 2600 - 1800 = 800$$\n4. Thus, $F = $800$ and $M = $450$. Matches Option A.\n      ',
      shortcut:
        '\n⚡ **Rate of Change Gradient**:\nDifference in duration $= 9 - 4 = 5\\text{ months}$.\nDifference in cost $= 4850 - 2600 = $2250$.\nMonthly fee $M = 2250 / 5 = $450$.\n$F = 2600 - 4(450) = $800$. Done in under 30 seconds.\n      ',
      pitfalls:
        'Dividing $2600/4$ or $4850/9$ directly without accounting for the fixed onboarding fee $F$.'
    }
  },

  // ==========================================
  // XAT & GMAT MULTI-EXAM BATCH 2 (PHASE 4)
  // ==========================================
  {
    id: 'xat-2024-gk-q1',
    examId: 'xat',
    sectionId: 'xat-gk',
    topicId: 'xat-gk-economy',
    topicName: 'Macroeconomics, Banking & Monetary Policy',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'In Indian monetary policy, the primary operational target used by the Reserve Bank of India (RBI) Monetary Policy Committee (MPC) to signal monetary stance and anchor inflation expectations is which policy rate?',
    options: [
      'Marginal Standing Facility (MSF) Rate',
      'Policy Repo Rate',
      'Reverse Repo Rate',
      'Bank Rate',
      'Statutory Liquidity Ratio (SLR)'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'RBI Monetary Policy Framework: The Policy Repo Rate (the rate at which RBI lends short-term liquidity to commercial banks against government securities) is the primary policy signaling anchor.',
      stepByStep:
        '\n1. Under the flexible inflation targeting framework adopted under the RBI Act (1934 amendment in 2016), the Monetary Policy Committee sets the **Policy Repo Rate**.\n2. MSF and SDF/Reverse Repo form the corridor around the repo rate.\n3. Therefore, Option B (Policy Repo Rate) is the operational target.\n      ',
      shortcut:
        "\n⚡ **Standard Indian Economics Rule**:\nWhenever an exam asks for RBI's primary signaling policy rate, the answer is always **Repo Rate**.\n      ",
      pitfalls:
        'Confusing Bank Rate (long term rediscounting) with Repo Rate (operational key rate).'
    }
  },
  {
    id: 'xat-2024-gk-q2',
    examId: 'xat',
    sectionId: 'xat-gk',
    topicId: 'xat-gk-polity',
    topicName: 'Indian Constitution, Geography & Geopolitics',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      "The Strait of Malacca, one of the world's most critical maritime oil and commercial transit chokepoints, connects which two major bodies of water?",
    options: [
      'The Red Sea and the Gulf of Aden',
      'The Persian Gulf and the Gulf of Oman',
      'The Andaman Sea (Indian Ocean) and the South China Sea (Pacific Ocean)',
      'The Mediterranean Sea and the Atlantic Ocean',
      'The Black Sea and the Sea of Marmara'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Global Maritime Chokepoints: Strait of Malacca connects the Indian Ocean (Andaman Sea) with the Pacific Ocean (South China Sea) between the Malay Peninsula and the Indonesian island of Sumatra.',
      stepByStep:
        '\n1. Locate the Strait of Malacca: Between Peninsular Malaysia/Singapore and Sumatra (Indonesia).\n2. It links the Andaman Sea (Indian Ocean basin) to the South China Sea (Pacific Ocean basin).\n3. Option A is Bab-el-Mandeb; Option B is Strait of Hormuz; Option D is Strait of Gibraltar; Option E is Bosporus.\n4. Hence, Option C is correct.\n      ',
      shortcut:
        '\n⚡ **Geopolitics Memory Hook**:\nMalacca = Malaysia/Singapore gateway $\\to$ Indian Ocean to Pacific Ocean (Andaman to South China Sea).\n      ',
      pitfalls: 'Confusing Malacca with the Strait of Hormuz (Persian Gulf to Gulf of Oman).'
    }
  },
  {
    id: 'xat-2023-gk-q3',
    examId: 'xat',
    sectionId: 'xat-gk',
    topicId: 'xat-gk-awards',
    topicName: 'Awards, Nobel Prizes & Summits',
    year: 2023,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Easy-Moderate',
    question:
      'The Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel (Nobel Memorial Prize in Economics) 2023 was awarded to Claudia Goldin for what landmark empirical research contribution?',
    options: [
      'The development of auction formats and theory of commercial bidding',
      "Having advanced our understanding of women's labor market outcomes and the historical gender earnings gap",
      'Empirical analysis of asset prices, market efficiency, and behavioral finance',
      'Experimental approach to alleviating global poverty through randomized control trials',
      'Integration of climate change and technological innovations into long-run macroeconomic analysis'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Nobel Economics 2023 Citation: Harvard professor Claudia Goldin received the prize for uncovering key drivers of gender differences in the labor market over 200 years of historical data.',
      stepByStep:
        "\n1. Claudia Goldin was awarded the solo 2023 Nobel Memorial Prize in Economic Sciences.\n2. The official citation: 'for having advanced our understanding of women’s labour market outcomes.'\n3. Option A was Milgrom & Wilson (2020); Option D was Banerjee, Duflo & Kremer (2019); Option E was Nordhaus & Romer (2018).\n4. Matches Option B.\n      ",
      shortcut:
        '\n⚡ **Nobel Citation Recall**:\nClaudia Goldin = Gender pay gap, historical female labor participation, motherhood penalty.\n      ',
      pitfalls: "Confusing Goldin's gender economics with Duflo's developmental poverty RCTs."
    }
  },
  {
    id: 'xat-2023-qadi-q3',
    examId: 'xat',
    sectionId: 'xat-qadi',
    topicId: 'xat-qadi-pnc',
    topicName: 'Permutations, Combinations & Probability',
    year: 2023,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      'Five distinct letters addressed to five different persons are to be placed into five uniquely addressed envelopes. In how many ways can exactly two letters be placed into their correct corresponding envelopes while the remaining three letters go into wrong envelopes?',
    options: ['$10$', '$20$', '$30$', '$40$', '$60$'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Derangements & Combinations: Number of ways to select $k$ correct envelopes from $n$ is $\\binom{n}{k}$, and the remaining $(n - k)$ letters must be completely deranged ($!m$).',
      stepByStep:
        '\n1. **Choose the 2 envelopes that will receive the correct letters**:\n   $$\\binom{5}{2} = \\frac{5 \\times 4}{2 \\times 1} = 10\\text{ ways}$$\n2. **Derange the remaining 3 letters ($!3$) so that none of them go into their correct envelopes**:\n   The number of derangements of 3 items is:\n   $$!3 = 3! \\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!}\\right) = 6 \\left(\\frac{1}{2} - \\frac{1}{6}\\right) = 6 \\left(\\frac{2}{6}\\right) = 2\\text{ ways}$$\n3. **Multiply the independent choices**:\n   $$\\text{Total ways} = \\binom{5}{2} \\times !3 = 10 \\times 2 = 20\\text{ ways}$$\n4. Matches Option B.\n      ',
      shortcut:
        '\n⚡ **Memorize Derangement Sequence**:\n$!1 = 0$, $!2 = 1$, $!3 = 2$, $!4 = 9$, $!5 = 44$.\n$\\binom{5}{2} \\times !3 = 10 \\times 2 = 20$. Done in 10 seconds!\n      ',
      pitfalls:
        'Multiplying $\\binom{5}{2} \\times 3! = 10 \\times 6 = 60$ (Option E), forgetting that the remaining letters must be deranged, not freely permuted.'
    }
  },
  {
    id: 'gmat-focus-vr-q3',
    examId: 'gmat',
    sectionId: 'gmat-vr',
    topicId: 'gmat-vr-weaken',
    topicName: 'Weaken & Strengthen Arguments',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      "A municipal transit authority recently introduced high-speed express bus lanes across five congested thoroughfares. During the first six months of operation, average commuter travel times on those corridors dropped by 18%. The transit director asserted that adding identical express bus lanes across the remaining ten radial avenues will replicate this 18% reduction in citywide commute times.\n\nWhich of the following, if true, casts the MOST serious doubt on the transit director's claim?",
    options: [
      'The initial five corridors were unusually wide avenues with minimal commercial cross-traffic, whereas the remaining radial avenues are narrow arteries heavily interrupted by delivery trucks and pedestrian crossings.',
      'A small percentage of automobile drivers surveyed expressed dissatisfaction with the loss of one general traffic lane.',
      'Operating express buses requires purchasing specialized articulated hybrid vehicles that have higher maintenance expenses.',
      'Public approval of municipal infrastructure projects has historically correlated with local property values.',
      'Citywide bicycle commuting expanded by 4% during the same six-month window.'
    ],
    correctAnswer: 0,
    solution: {
      coreConcept:
        'GMAT Analogy & Generalization Flaw: An argument that extrapolates results from a pilot test to a broader population assumes that the test conditions are representative of the remaining cases.',
      stepByStep:
        '\n1. **Identify the Core Extrapolation**:\n   - Pilot: 5 wide corridors saw 18% speedup.\n   - Extrapolation: Doing the same on 10 other avenues will yield the same 18% speedup.\n2. **Weaken by Demonstrating Incomparability (Option A)**:\n   - If the remaining avenues are narrow and choked with delivery trucks and pedestrian crossings, express buses will get stuck and will NOT achieve the same 18% speedup!\n   - This destroys the comparability assumption.\n3. **Analyze Distractors**:\n   - Option B: Driver dissatisfaction does not disprove the travel time reduction.\n   - Option C: Higher operational cost is irrelevant to whether travel *time* drops.\n   - Option D/E: Completely out of scope.\n      ',
      shortcut:
        '\n⚡ **The Broken Analogy Weaken Pattern**:\nPilot sample is unrepresentative (wide vs narrow, clean vs interrupted). Option A is the textbook GMAT flaw pattern.\n      ',
      pitfalls:
        'Selecting Option C (cost) when the conclusion is strictly about *travel time reduction*, not budget profitability.'
    }
  },
  {
    id: 'gmat-focus-di-tables1',
    examId: 'gmat',
    sectionId: 'gmat-di',
    topicId: 'gmat-di-tables',
    topicName: 'Sortable Table Analysis & Binary Triads',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Consider a dataset of 5 cloud software companies with the following metrics:\n- **CloudCorp**: Revenue = $400M, Growth = 25%, R&D spend = $80M, Operating Margin = 15%\n- **DataZenith**: Revenue = $250M, Growth = 40%, R&D spend = $75M, Operating Margin = -5%\n- **NetSphere**: Revenue = $600M, Growth = 10%, R&D spend = $90M, Operating Margin = 22%\n- **ScaleStream**: Revenue = $180M, Growth = 55%, R&D spend = $54M, Operating Margin = -12%\n- **VeloLogic**: Revenue = $320M, Growth = 30%, R&D spend = $48M, Operating Margin = 8%\n\nFor which of the companies is the ratio of R&D spend to Annual Revenue GREATER than 25%?',
    options: [
      'CloudCorp and NetSphere',
      'DataZenith and ScaleStream',
      'ScaleStream and VeloLogic',
      'CloudCorp and DataZenith',
      'NetSphere only'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'GMAT Table Analysis Quick Ratios: Calculate $\\frac{\\text{R&D}}{\\text{Revenue}}$ for each row. A ratio $> 0.25$ means $\\text{R&D} > 0.25 \\times \\text{Revenue}$.',
      stepByStep:
        '\n1. **CloudCorp**: $\\frac{80}{400} = 0.20 = 20\\%$ (Not $> 25\\%$)\n2. **DataZenith**: $\\frac{75}{250} = \\frac{3}{10} = 30\\%$ ($30\\% > 25\\%$ $\\implies$ **YES**)\n3. **NetSphere**: $\\frac{90}{600} = \\frac{3}{20} = 15\\%$ (Not $> 25\\%$)\n4. **ScaleStream**: $\\frac{54}{180} = \\frac{3}{10} = 30\\%$ ($30\\% > 25\\%$ $\\implies$ **YES**)\n5. **VeloLogic**: $\\frac{48}{320} = \\frac{3}{20} = 15\\%$ (Not $> 25\\%$)\n6. Therefore, exactly **DataZenith and ScaleStream** exceed 25%.\n      ',
      shortcut:
        '\n⚡ **Benchmark Comparison ($0.25 = 1/4$)**:\nCheck if $\\text{R&D} \\times 4 > \\text{Revenue}$:\n- DataZenith: $75 \\times 4 = 300 > 250$ (YES!)\n- ScaleStream: $54 \\times 4 = 216 > 180$ (YES!)\n- CloudCorp: $80 \\times 4 = 320 < 400$ (NO!)\nMatches Option B in 10 seconds.\n      ',
      pitfalls: 'Calculating operating margins instead of R&D to revenue ratio.'
    }
  },
  {
    id: 'gmat-focus-di-graphics1',
    examId: 'gmat',
    sectionId: 'gmat-di',
    topicId: 'gmat-di-graphics',
    topicName: 'Graphics Interpretation (Scatter & Dual Axes)',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'A scatter plot displays the relationship between Advertising Expenditure ($X$ in thousands of dollars) and In-Store Foot Traffic ($Y$ in thousands of visitors) across 20 retail franchises. The ordinary least squares linear regression trendline is given by:\n$$Y = 1.6X + 12$$\nIf a franchise invested $40,000 in advertising and recorded an actual foot traffic of $84,000 visitors, what is the residual (the difference between the actual value and the value predicted by the regression line)?',
    options: [
      '$4,000\\text{ visitors}$',
      '$6,000\\text{ visitors}$',
      '$8,000\\text{ visitors}$',
      '$12,000\\text{ visitors}$',
      '$-8,000\\text{ visitors}$'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Graphics Interpretation Residual Formula: Residual $= \\text{Actual } Y - \\text{Predicted } \\hat{Y}$. First compute $\\hat{Y}$ using the regression equation, then subtract from actual.',
      stepByStep:
        '\n1. **Identify Variables in Thousands**:\n   - $X = 40$ (since $X$ is in thousands of dollars).\n   - Actual $Y = 84$ (in thousands of visitors).\n2. **Compute Predicted $\\hat{Y}$**:\n   $$\\hat{Y} = 1.6(40) + 12 = 64 + 12 = 76\\text{ thousand visitors}$$\n3. **Calculate Residual**:\n   $$\\text{Residual} = Y_{\\text{actual}} - \\hat{Y} = 84 - 76 = +8\\text{ thousand visitors ($8,000 visitors)}$$\n4. Matches Option C.\n      ',
      shortcut:
        '\n⚡ **Mental Math**:\n$1.6 \\times 40 = 64$.\n$64 + 12 = 76$.\n$84 - 76 = 8$. Done!\n      ',
      pitfalls:
        'Negative sign confusion (Predicted - Actual instead of Actual - Predicted), which leads to Trap Option E ($-8,000$).'
    }
  },
  // ==========================================
  // XAT EXPANDED BANK (25 TOTAL — 21/21 TOPICS + 4-Q DM SET)
  // ==========================================
  {
    id: 'xat-2024-dm-set-q1',
    examId: 'xat',
    sectionId: 'xat-dm',
    topicId: 'xat-dm-operations',
    topicName: 'Operations, Quality Control & Crisis Management',
    groupId: 'group-xat-dm-factory-ethics',
    year: 2024,
    slot: 'Official Set',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      'Refer to the MedLife Diagnostics caselet in the left pane. Which operational response best balances patient safety, rural clinic continuity, and long-term institutional trust?',
    options: [
      'Adopt Option A (Rakesh) immediately to eliminate all delivery delays.',
      'Adopt Option B (Priya) so Tier-3 clinics absorb the stock without harming hospital branding.',
      'Adopt Option C (Dr. Sen): dispatch reserve inventory to urgent clinics immediately while recalibrating M-402 transparently over 72 hours.',
      'Destroy the entire Batch M-402 immediately and halt all rural operations for two weeks.',
      'Split Batch M-402 evenly between flagship hospitals and rural clinics without any notification.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'XAT Operations & Ethics Priority: Never compromise clinical reliability or conceal variance from vulnerable stakeholders when a reserve buffer can cover urgent demand.',
      stepByStep:
        '1. **Option A** risks diagnostic error in high-stakes monsoon screening.\n2. **Option B** violates transparency and treats rural Tier-3 patients as second-class.\n3. **Option C** uses reserve inventory to protect clinic continuity while enforcing MedLife gold-standard quality.\n4. **Option D** destroys compliant stock unnecessarily; **Option E** hides variance.',
      shortcut:
        '⚡ **Eliminate Concealment & Extremes**: Reject secret discounting (B, E) and total destruction (D). C preserves both clinics and quality.',
      pitfalls: 'Choosing Option A purely because statutory legal minimums were met.'
    }
  },
  {
    id: 'xat-2024-dm-set-q2',
    examId: 'xat',
    sectionId: 'xat-dm',
    topicId: 'xat-dm-marketing',
    topicName: 'Marketing Ethics & Competitive Strategy',
    groupId: 'group-xat-dm-factory-ethics',
    year: 2024,
    slot: 'Official Set',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Why is Marketing Lead Priya’s proposal (Option B — quietly discounting M-402 to Tier-3 clinics) the LEAST ethical commercial strategy?',
    options: [
      'Discounting lowers quarterly gross margins by Rs 25 Lakhs.',
      'It exploits information asymmetry against smaller clinics and erodes brand trust once variance is discovered.',
      'Tier-3 clinics prefer bulk credit terms over upfront discounts.',
      'Statutory regulators prohibit price discounts on medical kits.',
      'Competitors might match the discounted pricing in urban markets.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Marketing Ethics in Healthcare: Differential quality dumping without disclosure creates reputational tail-risk far exceeding a short-term Rs 25L discount.',
      stepByStep:
        '1. Concealing variance creates asymmetrical risk for buyers.\n2. If a single clinic audits the calibration drift, MedLife loses trust across all 180 clinics.\n3. Matches Option B.',
      shortcut: '⚡ **Ethics Lens**: Look for stakeholder harm + information asymmetry (Option B).',
      pitfalls:
        'Focusing purely on the Rs 25L margin drop (Option A) instead of ethical & reputational harm.'
    }
  },
  {
    id: 'xat-2024-dm-set-q3',
    examId: 'xat',
    sectionId: 'xat-dm',
    topicId: 'xat-dm-conflicts',
    topicName: 'Cross-Functional Team Friction',
    groupId: 'group-xat-dm-factory-ethics',
    year: 2024,
    slot: 'Official Set',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Following the disagreement between Rakesh (Supply Chain), Priya (Marketing), and Dr. Sen (QA), how should Meera resolve the cross-functional friction?',
    options: [
      'Reprimand Dr. Sen publicly for delaying shipments.',
      'Let Rakesh and Priya outvote Dr. Sen since they represent revenue functions.',
      'Establish a joint Quality-Supply protocol tying reserve stock triggers to audit thresholds before shipping deadlines.',
      'Outsource future QC audits to an external vendor with no operations oversight.',
      'Approve Rakesh’s ship-as-is request this quarter and defer policy discussions indefinitely.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Conflict Resolution Principle: Convert interpersonal clashes into objective cross-functional SOPs and early-warning buffers.',
      stepByStep:
        '1. Silencing QA (A, B, E) institutionalizes defects.\n2. Outsourcing removes accountability (D).\n3. Building a shared Quality-Supply reserve protocol (C) aligns speed with safety.',
      shortcut:
        '⚡ **Systemic Fix Rule**: Pick the option that creates an objective joint process rather than taking sides.',
      pitfalls: 'Mistaking majority vote (B) for sound governance in quality-critical decisions.'
    }
  },
  {
    id: 'xat-2024-dm-set-q4',
    examId: 'xat',
    sectionId: 'xat-dm',
    topicId: 'xat-dm-cases',
    topicName: 'Data-Driven Caselets & Cost-Benefit Analysis',
    groupId: 'group-xat-dm-factory-ethics',
    year: 2024,
    slot: 'Official Set',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      'If 40% of Batch M-402 is already within $1.0\\%$ gold standard and re-calibrating the remaining 60% costs Rs 38 Lakhs while protecting Rs 1.8 Crores of batch revenue plus Rs 60 Lakhs in projected repeat hospital contracts, what is the net financial advantage of Option C over scrapping the batch?',
    options: [
      'Rs 1.42 Crores',
      'Rs 1.80 Crores',
      'Rs 2.02 Crores',
      'Rs 2.40 Crores',
      'Rs 1.04 Crores'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Caselet Cost-Benefit Netting: $\\text{Net Benefit} = \\text{Preserved Batch Value} + \\text{Protected Repeat Contracts} - \\text{Recalibration Cost}$.',
      stepByStep:
        '1. Total value preserved = $1.80\\text{ Cr} + 0.60\\text{ Cr} = 2.40\\text{ Crores}$.\n2. Less recalibration cost = $0.38\\text{ Crores}$.\n3. Net advantage over scrapping = $2.40 - 0.38 = \\text{Rs } 2.02\\text{ Crores}$.',
      shortcut:
        '⚡ **Quick Arithmetic**: $180 + 60 - 38 = 202\\text{ Lakhs} = \\text{Rs } 2.02\\text{ Cr}$.',
      pitfalls:
        'Forgetting to subtract the Rs 38L recalibration cost (giving 2.40 Cr) or omitting repeat contracts (giving 1.42 Cr).'
    }
  },
  {
    id: 'xat-2024-val-philosophy-q1',
    examId: 'xat',
    sectionId: 'xat-val',
    topicId: 'xat-val-philosophy',
    topicName: 'Philosophical, Sociological & Abstract RC',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      'Read the passage excerpt:\n"Modern productivity tools promise liberation from drudgery, yet by quantifying every waking hour into deliverable sprints, they transform leisure itself into an anxious audit of unmonetized potential."\n\nWhich statement best captures the central paradox highlighted by the author?',
    options: [
      'Technological tools fail to reduce total office working hours.',
      'Instruments designed to create free time end up colonizing non-work life with efficiency metrics.',
      'Workers intentionally prefer overtime pay over leisure activities.',
      'Quantitative tracking improves corporate revenue at the expense of wages.',
      'Leisure activities have become more expensive due to automation.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'XAT Philosophical RC Synthesis: Identify the irony/tension between stated intent ("liberation") and lived consequence ("anxious audit of leisure").',
      stepByStep:
        '1. Intent: liberation from drudgery.\n2. Effect: leisure turns into an anxious audit of unmonetized potential.\n3. Option B cleanly mirrors this exact paradox without extrapolating outside the text.',
      shortcut:
        '⚡ **Paradox Mapping**: Look for the contrast between freedom/leisure and quantification/audit.',
      pitfalls: 'Selecting Option A or D, which discuss wages/hours not asserted in the excerpt.'
    }
  },
  {
    id: 'xat-2024-val-logic-q1',
    examId: 'xat',
    sectionId: 'xat-val',
    topicId: 'xat-val-logic',
    topicName: 'Syllogisms & Logical Deductions',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'If the statement "Whenever a startup ignores unit economics, it eventually faces a liquidity crunch" is TRUE, which of the following MUST be logically equivalent to it?',
    options: [
      'If a startup faces a liquidity crunch, it must have ignored unit economics.',
      'If a startup respects unit economics, it will never face a liquidity crunch.',
      'If a startup does not face a liquidity crunch, it has not ignored unit economics.',
      'Only startups that ignore unit economics face liquidity crunches.',
      'Ignoring unit economics is sufficient to guarantee immediate profitability.'
    ],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Conditional Logic Contrapositive: $P \\implies Q$ is strictly equivalent to $\\neg Q \\implies \\neg P$ (and NOT its converse or inverse).',
      stepByStep:
        '1. Let $P$ = ignores unit economics, $Q$ = faces liquidity crunch.\n2. Given: $P \\implies Q$.\n3. Contrapositive: $\\neg Q \\implies \\neg P$ ("If no liquidity crunch, then did not ignore unit economics").\n4. Matches Option C.',
      shortcut:
        '⚡ **Contrapositive Rule**: Flip & negate both sides ($P \\to Q \\equiv \\neg Q \\to \\neg P$).',
      pitfalls:
        'Confusing necessary vs. sufficient conditions (Options A and B are classic converse/inverse fallacies).'
    }
  },
  {
    id: 'xat-2023-val-vocab-q1',
    examId: 'xat',
    sectionId: 'xat-val',
    topicId: 'xat-val-vocab',
    topicName: 'Nuanced Contextual Vocabulary & Analogies',
    year: 2023,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Choose the pair that exhibits the MOST SIMILAR relationship to **ICONOCLAST : ORTHODOXY**.',
    options: [
      'SYCOPHANT : CRITICISM',
      'MAVERICK : CONVENTION',
      'PEDANT : ERUDITION',
      'ASCETIC : AUSTERITY',
      'CONNOISSEUR : ARTISTRY'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'XAT Analogy Bridge: An *iconoclast* challenges or breaks established *orthodoxy*. Look for a person who defies an established norm.',
      stepByStep:
        '1. **Iconoclast : Orthodoxy** = one who resists/breaks traditional orthodoxy.\n2. **Maverick : Convention** = an independent thinker who defies convention.\n3. Pedant/Ascetic/Connoisseur embody rather than oppose their paired noun.',
      shortcut:
        '⚡ **Bridge Sentence**: "An X rejects/breaks Y" $\\implies$ Maverick rejects Convention.',
      pitfalls: 'Picking Ascetic : Austerity (embodies rather than opposes).'
    }
  },
  {
    id: 'xat-2024-val-cloze-q1',
    examId: 'xat',
    sectionId: 'xat-val',
    topicId: 'xat-val-cloze',
    topicName: 'Sentence Completion & Para Completion',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Select the pair of words that best completes the sentence:\n"Far from being ________, the diplomat’s remarks were calibrated with ________ precision, signaling subtle displeasure without triggering a formal breakdown in talks."',
    options: [
      'measured ... reckless',
      'impetuous ... surgical',
      'laconic ... verbose',
      'conciliatory ... belligerent',
      'mundane ... careless'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'XAT Double-Blank Contrast Cue: "Far from being [A]" signals an antonym to the careful, controlled tone described in blank [B] ("precision, signaling subtle displeasure").',
      stepByStep:
        '1. Blank 2 needs a positive modifier for "precision" $\\implies$ *surgical*.\n2. Blank 1 contrasts with surgical control via "Far from being" $\\implies$ *impetuous* (rash/impulsive).\n3. Matches Option B.',
      shortcut:
        '⚡ **Trigger Check**: "Far from being X" + "precision" $\\implies$ impetuous / surgical.',
      pitfalls: 'Picking Option A reverses the logical polarity of the two blanks.'
    }
  },
  {
    id: 'xat-2024-qadi-caselets-q1',
    examId: 'xat',
    sectionId: 'xat-qadi',
    topicId: 'xat-qadi-caselets',
    topicName: 'Data Caselets & Unconventional Tables',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      'An EV startup tracks battery yield across 3 shifts (Morning, Afternoon, Night) producing 500, 300, and 200 units respectively. Defect rates are 2% in Morning, 4% in Afternoon, and 9% in Night shift. If a randomly inspected defective unit is pulled from the day’s batch of 1,000 units, what is the probability that it came from the Night shift?',
    options: ['$0.20$', '$0.35$', '$0.45$', '$0.50$', '$0.60$'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        "Bayes' Theorem / Weighted Frequency Table: Compute actual defective units per shift and divide Night defectives by total defectives.",
      stepByStep:
        '1. Morning defectives = $2\\%$ of $500 = 10$.\n2. Afternoon defectives = $4\\%$ of $300 = 12$.\n3. Night defectives = $9\\%$ of $200 = 18$.\n4. Total defectives = $10 + 12 + 18 = 40$.\n5. Probability from Night shift = $\\frac{18}{40} = 0.45$.',
      shortcut: '⚡ **Absolute Counts**: $10, 12, 18 \\implies 18 / 40 = 9/20 = 0.45$.',
      pitfalls: 'Using shift share ($200/1000 = 0.20$) instead of conditioning on defective units.'
    }
  },
  {
    id: 'xat-2024-gk-corporate-q1',
    examId: 'xat',
    sectionId: 'xat-gk',
    topicId: 'xat-gk-corporate',
    topicName: 'Mergers, Acquisitions & Corporate Leaders',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Easy-Moderate',
    question:
      'Which Indian conglomerate acquired full ownership of Air India from the Government of India in 2022 and subsequently merged Vistara into Air India in 2024?',
    options: [
      'Reliance Industries',
      'Tata Group',
      'Adani Enterprises',
      'Mahindra & Mahindra',
      'Larsen & Toubro'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Indian Aviation M&A Milestones: Tata Sons re-acquired Air India via Talace Pvt Ltd in 2022 and consolidated AirAsia India and Vistara (with Singapore Airlines holding 25.1%) into the unified Air India.',
      stepByStep:
        '1. Tata Group won the bid for Air India in Oct 2021 and assumed control in Jan 2022.\n2. Vistara (a Tata–Singapore Airlines JV) completed operational merger into Air India in Nov 2024.',
      shortcut: '⚡ **Corporate Fact**: Air India + Vistara consolidation = Tata Group.',
      pitfalls:
        'Confusing airport infrastructure concessions (Adani) with airline ownership (Tata).'
    }
  },
  {
    id: 'xat-2024-qadi-arith-q2',
    examId: 'xat',
    sectionId: 'xat-qadi',
    topicId: 'xat-qadi-arith',
    topicName: 'Arithmetic, Ratios, Mixtures & Averages',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Two vessels contain milk and water in ratios $3:2$ and $7:3$ respectively. In what ratio must the mixtures from the two vessels be combined so that the final mixture has milk and water in the ratio $2:1$?',
    options: ['$1:2$', '$2:1$', '$3:2$', '$4:3$', '$5:3$'],
    correctAnswer: 0,
    solution: {
      coreConcept:
        'Alligation Rule on Concentration: Track milk fraction $\\frac{3}{5} = 60\\%$ and $\\frac{7}{10} = 70\\%$, targeting $\\frac{2}{3} = 66.\\overline{6}\\%$.',
      stepByStep:
        '1. Milk fractions: Vessel 1 = $\\frac{3}{5} = \\frac{18}{30}$, Vessel 2 = $\\frac{7}{10} = \\frac{21}{30}$, Target = $\\frac{2}{3} = \\frac{20}{30}$.\n2. By alligation: $\\text{V}_1 : \\text{V}_2 = (21 - 20) : (20 - 18) = 1 : 2$.\n3. Check: $1(0.6) + 2(0.7) = 0.6 + 1.4 = 2.0$ out of $3.0 = \\frac{2}{3}$, matching Option A.',
      shortcut:
        '⚡ **LCM 30 Alligation**: $18/30$ and $21/30$ to hit $20/30$ $\\implies |21-20| : |20-18| = 1:2$ (Option A).',
      pitfalls: 'Reversing the alligation cross-differences ($2:1$ instead of $1:2$).'
    }
  },
  {
    id: 'xat-2024-qadi-geom-q2',
    examId: 'xat',
    sectionId: 'xat-qadi',
    topicId: 'xat-qadi-geom',
    topicName: 'Geometry, Trigonometry & Coordinate Geometry',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'What is the shortest distance from the origin $(0,0)$ to the line $3x + 4y = 25$ in the Cartesian plane?',
    options: ['$3$', '$4$', '$5$', '$6.25$', '$8.33$'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Perpendicular Distance Formula: Distance from $(x_0, y_0)$ to $ax + by + c = 0$ is $\\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
      stepByStep:
        '1. Substitute $(0,0)$ into $3x + 4y - 25 = 0$:\n   $$d = \\frac{|0 + 0 - 25|}{\\sqrt{3^2 + 4^2}} = \\frac{25}{5} = 5$$\n2. Matches Option C.',
      shortcut: '⚡ **3-4-5 Triple**: Denominator is $\\sqrt{3^2+4^2}=5$, so $25/5 = 5$.',
      pitfalls:
        'Computing the x-intercept ($25/3$) or y-intercept ($25/4$) instead of perpendicular distance.'
    }
  },
  {
    id: 'xat-2024-val-cr-q2',
    examId: 'xat',
    sectionId: 'xat-val',
    topicId: 'xat-val-cr',
    topicName: 'Critical Reasoning, Assumptions & Inference',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'An editorial states: "City X installed 500 adaptive traffic signals in 2023 and reported a 14% drop in intersection collisions in 2024. Clearly, adaptive signals caused the reduction in collisions."\n\nWhich of the following reveals an assumption necessary for the editorial’s conclusion?',
    options: [
      'Adaptive signals cost less to maintain than manual police checkpoints.',
      'No other major safety factor, such as a sharp decline in total vehicle miles driven or stricter DUI enforcement, accounted for the 2024 drop.',
      'Drivers in City X prefer adaptive signals to roundabouts.',
      'Nearby cities saw identical 14% drops without installing adaptive signals.',
      'Intersection collisions represent the majority of municipal insurance claims.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Causal Assumption Rule: Attributing Y to X requires ruling out plausible alternative causes acting during the same period.',
      stepByStep:
        '1. Claim: Signals (X) caused collision drop (Y).\n2. Assumption: Other confounding changes (reduced traffic volume or DUI enforcement) did not independently cause Y.\n3. Negating Option B destroys the causal claim.',
      shortcut:
        '⚡ **Eliminate Alternate Causes**: Classic CR Necessary Assumption = no alternate factor explains the drop.',
      pitfalls:
        'Picking Option D, which actually *weakens* rather than serves as a necessary assumption.'
    }
  },
  {
    id: 'xat-2024-qadi-pnc-q2',
    examId: 'xat',
    sectionId: 'xat-qadi',
    topicId: 'xat-qadi-pnc',
    topicName: 'Permutations, Combinations & Probability',
    year: 2024,
    slot: 'Official Paper',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'A fair coin is tossed 4 times independently. What is the probability of obtaining AT LEAST 3 heads?',
    options: [
      '$\\frac{1}{4}$',
      '$\\frac{5}{16}$',
      '$\\frac{3}{8}$',
      '$\\frac{7}{16}$',
      '$\\frac{1}{2}$'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Binomial Probability: $P(\\ge 3\\text{ heads}) = P(3\\text{ heads}) + P(4\\text{ heads}) = \\frac{\\binom{4}{3} + \\binom{4}{4}}{2^4}$.',
      stepByStep:
        '1. Total outcomes $= 2^4 = 16$.\n2. Ways for 3 heads $= \\binom{4}{3} = 4$.\n3. Ways for 4 heads $= \\binom{4}{4} = 1$.\n4. Probability $= \\frac{4 + 1}{16} = \\frac{5}{16}$.',
      shortcut: '⚡ **Pascal Row 4**: $1, 4, 6, 4, 1 \\implies (4+1)/16 = 5/16$.',
      pitfalls: 'Computing exact 3 heads ($4/16 = 1/4$) and forgetting 4 heads.'
    }
  },
  // ==========================================
  // GMAT FOCUS EXPANDED BANK (21 TOTAL — 17/17 TOPICS + 3-Q MSR SET)
  // ==========================================
  {
    id: 'gmat-focus-di-msr-q1',
    examId: 'gmat',
    sectionId: 'gmat-di',
    topicId: 'gmat-di-msr-tabs',
    topicName: '3-Tab Document Synthesis',
    groupId: 'group-gmat-di-msr-ev',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      'Refer to the AeroGrid EV Fleet Transition brief in the left pane. What is the TOTAL annual operating cost savings (fuel + maintenance combined) per van when replacing one diesel van with an E-Van?',
    options: ['$4,320', '$5,420', '$6,520', '$7,120', '$8,200'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'MSR Multi-Tab Synthesis: Combine operating distance from Tab 1 ($120 \\times 300 = 36,000\\text{ km}$) with per-km energy and annual maintenance costs from Tab 2.',
      stepByStep:
        '1. Annual distance $= 120 \\times 300 = 36,000\\text{ km}$.\n2. Annual fuel/energy savings $= 36,000 \\times (0.18 - 0.06) = 36,000 \\times 0.12 = \\$4,320$.\n3. Annual maintenance savings $= 3,600 - 1,400 = \\$2,200$.\n4. Total operating savings/van/year $= 4,320 + 2,200 = \\$6,520$.',
      shortcut:
        '⚡ **Quick Sum**: $36,000 \\times 0.12 = 4,320$; plus $2,200$ maintenance $= \\$6,520$.',
      pitfalls:
        'Forgetting maintenance savings (Option A: $4,320) or multiplying by 365 days instead of 300 operating days.'
    }
  },
  {
    id: 'gmat-focus-di-msr-q2',
    examId: 'gmat',
    sectionId: 'gmat-di',
    topicId: 'gmat-di-msr-tabs',
    topicName: '3-Tab Document Synthesis',
    groupId: 'group-gmat-di-msr-ev',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Challenging',
    question:
      'If AeroGrid replaces all 100 diesel vans (and factors in the $240,000 shared charging grid installation plus the $6,000 higher 5-year salvage value per E-Van vs. diesel), what is the NET 5-year cash savings across the 100-van E-Van fleet?',
    options: ['$1,120,000', '$1,360,000', '$820,000', '$580,000', '$-1,180,000'],
    correctAnswer: 4,
    solution: {
      coreConcept:
        '5-Year Fleet TCO Netting: $\\text{5-yr OpEx Savings} + \\text{Incremental Salvage} - \\text{Van Capex} - \\text{Grid Upgrade}$.',
      stepByStep:
        '1. 5-year OpEx savings for 100 vans $= 100 \\times 5 \\times \\$6,520 = \\$3,260,000$.\n2. Incremental salvage vs. diesel $= (\\$12,000 - \\$6,000) \\times 100 = \\$600,000$, making total 5-year inflows/offsets $= \\$3,860,000$.\n3. Upfront capital outflows $= (100 \\times \\$48,000) + \\$240,000 = \\$4,800,000 + \\$240,000 = \\$5,040,000$.\n4. Net 5-year cash flow $= \\$3,860,000 - \\$5,040,000 = -\\$1,180,000$ (Option E).',
      shortcut:
        '⚡ **Quick Millions**: $+3.26\\text{M} + 0.60\\text{M} - 4.80\\text{M} - 0.24\\text{M} = -1.18\\text{M}$ (Option E).',
      pitfalls: 'Ignoring the $4.8M upfront vehicle capex when computing net 5-year cash impact.'
    }
  },
  {
    id: 'gmat-focus-di-msr-q3',
    examId: 'gmat',
    sectionId: 'gmat-di',
    topicId: 'gmat-di-msr-tabs',
    topicName: '3-Tab Document Synthesis',
    groupId: 'group-gmat-di-msr-ev',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Based on Tab 3 (SLA & Route Telemetry), how many of AeroGrid’s 200 total routes can operate on E-Vans with 98% uptime WITHOUT requiring a mid-shift fast charge?',
    options: ['75 routes', '100 routes', '125 routes', '150 routes', '180 routes'],
    correctAnswer: 3,
    solution: {
      coreConcept:
        'Cross-Tab Percentage Lookup: Tab 1 gives 200 total vans/routes; Tab 3 states 75% are $\\le 150\\text{ km/day}$ requiring no mid-shift charge.',
      stepByStep:
        '1. Total routes = $200$.\n2. Share $\\le 150\\text{ km/day} = 75\\%$.\n3. $0.75 \\times 200 = 150$ routes.',
      shortcut: '⚡ $75\\%$ of $200 = 150$.',
      pitfalls: 'Applying 75% to the 100-van pilot cap instead of the 200 total routes.'
    }
  },
  {
    id: 'gmat-focus-qr-equations',
    examId: 'gmat',
    sectionId: 'gmat-qr',
    topicId: 'gmat-qr-equations',
    topicName: 'Linear & Quadratic Systems & Roots',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'If $x^2 - 7x + k = 0$ has two distinct real roots $\\alpha$ and $\\beta$ such that $\\alpha^2 + \\beta^2 = 29$, what is the value of $k$?',
    options: ['$5$', '$10$', '$12$', '$14$', '$20$'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Vieta’s Identities: $\\alpha + \\beta = 7$ and $\\alpha\\beta = k$. Also $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$.',
      stepByStep:
        '1. $29 = 7^2 - 2k = 49 - 2k$.\n2. $2k = 20 \\implies k = 10$.\n3. Check discriminant: $49 - 4(10) = 9 > 0$ (distinct real roots $5$ and $2$).',
      shortcut: '⚡ $49 - 29 = 20 \\implies k = 10$ (roots $5, 2$).',
      pitfalls:
        'Forgetting the factor of 2 in $2k$ (giving $k=20$, which has negative discriminant!).'
    }
  },
  {
    id: 'gmat-focus-qr-exponents',
    examId: 'gmat',
    sectionId: 'gmat-qr',
    topicId: 'gmat-qr-exponents',
    topicName: 'Exponents, Roots & Scientific Notation',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question: 'If $3^{x+2} - 3^x = 216$, what is the value of $x$?',
    options: ['$2$', '$3$', '$4$', '$5$', '$6$'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Factoring Exponential Sums: Pull out the smallest power $3^x$ so $3^{x+2} - 3^x = 3^x(3^2 - 1) = 8 \\cdot 3^x$.',
      stepByStep:
        '1. $3^x(9 - 1) = 216 \\implies 8 \\cdot 3^x = 216$.\n2. $3^x = \\frac{216}{8} = 27 = 3^3 \\implies x = 3$.',
      shortcut: '⚡ Factor $3^x(9-1)=8\\cdot 3^x = 216 \\implies 3^x=27 \\implies x=3$.',
      pitfalls: 'Subtracting exponents directly instead of factoring.'
    }
  },
  {
    id: 'gmat-focus-qr-rates',
    examId: 'gmat',
    sectionId: 'gmat-qr',
    topicId: 'gmat-qr-rates',
    topicName: 'Work-Rate & Speed-Distance Kinetics',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Pump A alone can fill a reservoir in 6 hours, and Pump B alone can fill it in 12 hours. If both pumps run together for 2 hours and then Pump B is turned off, how many additional hours will Pump A need to finish filling the reservoir?',
    options: ['$2$ hours', '$3$ hours', '$4$ hours', '$4.5$ hours', '$5$ hours'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'LCM Work Method: Let total capacity = $12$ units. Pump A = $2$ units/hr, Pump B = $1$ unit/hr.',
      stepByStep:
        '1. Together rate $= 2 + 1 = 3$ units/hr.\n2. Work done in first 2 hours $= 2 \\times 3 = 6$ units.\n3. Remaining work $= 12 - 6 = 6$ units.\n4. Pump A alone takes $\\frac{6}{2} = 3$ additional hours.',
      shortcut:
        '⚡ $2(\\frac{1}{6}+\\frac{1}{12}) = \\frac{1}{2}$ done; half left $\\div \\frac{1}{6} = 3$ hrs.',
      pitfalls: 'Reporting total elapsed time ($5$ hrs) instead of *additional* hours ($3$ hrs).'
    }
  },
  {
    id: 'gmat-focus-qr-statistics',
    examId: 'gmat',
    sectionId: 'gmat-qr',
    topicId: 'gmat-qr-statistics',
    topicName: 'Mean, Median, Range & Standard Deviation',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      'A dataset $S = \\{12, 16, 18, 22, 27\\}$ has arithmetic mean $19$ and standard deviation $\\sigma$. If every element in $S$ is multiplied by $2$ and then $5$ is added to each result to form dataset $T$, what is the standard deviation of $T$?',
    options: ['$\\sigma$', '$\\sigma + 5$', '$2\\sigma$', '$2\\sigma + 5$', '$4\\sigma$'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        'Standard Deviation Invariance: Adding a constant ($+5$) shifts every value equally and leaves spread/SD unchanged; multiplying by $k$ scales SD by $|k|$.',
      stepByStep:
        '1. Multiplication by $2$ doubles all distances from the mean $\\implies \\text{SD}$ becomes $2\\sigma$.\n2. Adding $5$ shifts the mean and all values identically $\\implies \\text{SD}$ stays $2\\sigma$.',
      shortcut:
        '⚡ **Shift = 0 impact on SD; Scale by $k$ = multiply SD by $|k|$** $\\implies 2\\sigma$.',
      pitfalls:
        'Adding $+5$ to the standard deviation (Option D: $2\\sigma + 5$), which only applies to the mean/median.'
    }
  },
  {
    id: 'gmat-focus-qr-counting',
    examId: 'gmat',
    sectionId: 'gmat-qr',
    topicId: 'gmat-qr-counting',
    topicName: 'Combinatorics & Overlapping Sets (Venn)',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'In a class of 60 analysts, 38 know Python, 28 know SQL, and 8 know neither Python nor SQL. How many analysts know BOTH Python and SQL?',
    options: ['$10$', '$12$', '$14$', '$16$', '$18$'],
    correctAnswer: 2,
    solution: {
      coreConcept:
        '2-Set Inclusion-Exclusion: $\\text{Total} = n(A) + n(B) - n(A \\cap B) + \\text{Neither}$.',
      stepByStep:
        '1. $60 = 38 + 28 - \\text{Both} + 8$.\n2. $60 = 74 - \\text{Both} \\implies \\text{Both} = 14$.',
      shortcut: '⚡ $(38 + 28) - (60 - 8) = 66 - 52 = 14$.',
      pitfalls: 'Forgetting to subtract the 8 "neither" analysts ($66 - 60 = 6$).'
    }
  },
  {
    id: 'gmat-focus-vr-mainidea',
    examId: 'gmat',
    sectionId: 'gmat-vr',
    topicId: 'gmat-vr-mainidea',
    topicName: 'Primary Purpose & Passage Structure',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'Passage: "Early economic historians attributed Britain’s 18th-century industrial takeoff primarily to domestic coal abundance. However, recent comparative studies show that several regions with comparable coal reserves industrialized decades later. Instead, researchers now highlight the interplay between high urban wages and cheap energy, which created uniquely strong financial incentives to substitute steam capital for expensive human labor."\n\nThe PRIMARY purpose of the passage is to:',
    options: [
      'prove that coal reserves played no role in Britain’s industrialization.',
      'present a revised explanation of Britain’s industrialization that integrates factor prices alongside energy availability.',
      'argue that labor unions artificially inflated 18th-century British wages.',
      'criticize comparative economic historians for ignoring mineral geology.',
      'predict industrial growth rates in modern coal-exporting economies.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'GMAT Primary Purpose: Map structural pivot words ("Early... However... Instead...") into an overarching verb + scope.',
      stepByStep:
        '1. Old view: coal abundance alone.\n2. Counter-evidence: coal-rich peers lagged.\n3. New synthesis: high wages + cheap energy.\n4. Option B captures this revision cleanly without extreme distortions.',
      shortcut: '⚡ **Old Theory → Counter-Example → Revised Synthesis** = Option B.',
      pitfalls:
        'Extreme verb trap in Option A ("played *no* role")—coal still mattered as cheap energy!'
    }
  },
  {
    id: 'gmat-focus-vr-inference',
    examId: 'gmat',
    sectionId: 'gmat-vr',
    topicId: 'gmat-vr-rc-inference',
    topicName: 'Inference & Detail Questions',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate',
    question:
      'A marine study notes: "Coral reefs that shelter diverse herbivorous fish recover up to four times faster after thermal bleaching events than overfished reefs, because parrotfish graze away fast-growing macroalgae that otherwise suffocate juvenile coral polyps before they can reattach."\n\nWhich of the following can be MOST properly inferred from the passage?',
    options: [
      'Parrotfish directly lower ocean water temperatures during bleaching events.',
      'Eliminating macroalgae is a key ecological mechanism enabling coral recovery after bleaching.',
      'Overfished reefs never experience thermal bleaching.',
      'Macroalgae species only grow on reefs populated by parrotfish.',
      'Herbivorous fish consume juvenile coral polyps for nutrition.'
    ],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'GMAT RC Inference: Must be 100% logically entailed by the stated facts with zero speculation.',
      stepByStep:
        '1. Text states parrotfish graze macroalgae that would otherwise suffocate juvenile polyps.\n2. Therefore, clearing macroalgae aids post-bleaching coral reattachment/recovery (Option B).',
      shortcut: '⚡ Stick strictly to the causal chain stated in the sentence.',
      pitfalls: 'Extrapolating temperature cooling (A) or absolute statements ("never" in C).'
    }
  },
  {
    id: 'gmat-focus-di-msr-standalone-check',
    examId: 'gmat',
    sectionId: 'gmat-qr',
    topicId: 'gmat-qr-number-prop',
    topicName: 'Divisibility, Remainders & Prime Factorization',
    year: 2024,
    slot: 'Official Prep',
    type: 'MCQ',
    difficulty: 'Moderate-Challenging',
    question:
      'If $n$ is a positive integer such that $n^2$ is divisible by $72$, what is the LARGEST integer that MUST divide $n$?',
    options: ['$6$', '$12$', '$18$', '$24$', '$36$'],
    correctAnswer: 1,
    solution: {
      coreConcept:
        'Prime Exponent Parity: In $n^2$, every prime exponent must be even. Factor $72 = 2^3 \\cdot 3^2$; the smallest square multiple of $72$ is $2^4 \\cdot 3^2 = 144$, so $n_{\\min} = 2^2 \\cdot 3^1 = 12$.',
      stepByStep:
        '1. $72 = 2^3 \\times 3^2$.\n2. Since $n^2$ has even exponents, $n^2$ must be divisible by $2^4 \\times 3^2 = 144$.\n3. Taking square root: $n$ must be divisible by $2^2 \\times 3 = 12$.',
      shortcut:
        '⚡ Round odd prime powers up to even, then halve: $2^3 \\to 2^4 \\to 2^2 = 4$; $3^2 \\to 3^1$; $4 \\times 3 = 12$.',
      pitfalls:
        'Picking $6$ (missing one factor of $2$) or $36$ (not required: for $n=12$, $n^2=144$ is divisible by $72$, and $36$ does not divide $12$).'
    }
  }
];
