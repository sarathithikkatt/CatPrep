/**
 * Multi-exam curated benchmark cutoffs, official past paper archives, and free video mentor channels
 * for CAT, XAT, and GMAT Focus Edition.
 */
export const RESOURCES_BY_EXAM = {
  cat: {
    id: 'cat',
    label: 'CAT',
    headerTitle: 'CAT Preparation Resources & Official Repositories',
    headerSubtitle:
      'Curated authentic previous year papers, top video lectures, reading lists & percentile benchmarks',
    tableTitle: 'Historical Score vs Percentile Reality Check (CAT 2020 - 2024)',
    tableDescription:
      'CAT has 66 questions (Total 198 Marks, +3 for correct, -1 for wrong). Here are the actual raw score cutoffs:',
    columns: [
      'Target Percentile',
      'Overall Raw Marks (out of 198)',
      'Net Correct Questions (out of 66)',
      'VARC Target',
      'DILR Target',
      'QA Target'
    ],
    rows: [
      {
        percentile: '99.5+ Percentile (IIM A/B/C)',
        percentileColor: 'text-indigo-600 dark:text-indigo-400 font-bold',
        overallMarks: '95 - 102 Marks (~50%)',
        netQs: '~32 - 34 Net Qs',
        sec1: '42 - 45 Marks',
        sec2: '30 - 34 Marks',
        sec3: '36 - 40 Marks'
      },
      {
        percentile: '99.0 Percentile (Top Tier IIMs)',
        percentileColor: 'text-indigo-600 dark:text-indigo-400 font-bold',
        overallMarks: '82 - 88 Marks (~43%)',
        netQs: '~28 - 30 Net Qs',
        sec1: '36 - 40 Marks',
        sec2: '25 - 28 Marks',
        sec3: '30 - 33 Marks'
      },
      {
        percentile: '95.0 Percentile (New/Baby IIMs)',
        percentileColor: 'text-slate-700 dark:text-slate-300 font-bold',
        overallMarks: '58 - 64 Marks (~31%)',
        netQs: '~20 - 22 Net Qs',
        sec1: '26 - 30 Marks',
        sec2: '18 - 21 Marks',
        sec3: '20 - 23 Marks'
      },
      {
        percentile: '90.0 Percentile (Top Private B-Schools)',
        percentileColor: 'text-slate-700 dark:text-slate-300 font-bold',
        overallMarks: '46 - 52 Marks (~25%)',
        netQs: '~15 - 18 Net Qs',
        sec1: '20 - 23 Marks',
        sec2: '13 - 16 Marks',
        sec3: '15 - 18 Marks'
      }
    ],
    papersSubtitle:
      'Past year papers from 2017 to 2024 are official and the gold standard for your preparation.',
    repositories: [
      {
        title: '2IIM Question Bank',
        badge: '100% Free / No Login',
        badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
        description:
          'Contains complete slot-wise question papers from CAT 2017 to 2024 with detailed step-by-step and video solutions for every problem.',
        link: 'https://questions.2iim.com/',
        linkLabel: 'Visit questions.2iim.com'
      },
      {
        title: 'IIM Official CAT Portal',
        badge: 'Official Mock & Papers',
        badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
        description:
          'Official convenor portal releasing the actual exam interface, calculator software, and official response sheets every November.',
        link: 'https://iimcat.ac.in',
        linkLabel: 'Visit iimcat.ac.in'
      },
      {
        title: 'Cracku CAT Past Papers & Daily Targets',
        badge: 'Topic-Wise Filtered',
        badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
        description:
          'Archives of CAT papers organized by topic and slot with percentile calculators.',
        link: 'https://cracku.in/cat-previous-papers',
        linkLabel: 'Visit cracku.in'
      }
    ],
    mentorsSubtitle: 'Top mentors praised by CAT 99+ percentilers for deep conceptual rigor.',
    mentors: [
      {
        name: 'Elites Grid (Hunny Sharma)',
        specialty: 'Best for DILR Puzzles',
        specialtyClass: 'text-emerald-600',
        description:
          'Famous for their "100 DILR Sets" marathon covering Games & Tournaments, Matrix matchings, and Venn Maxima-Minima.'
      },
      {
        name: 'Rodha (Ravi Prakash)',
        specialty: 'Best for QA Foundations',
        specialtyClass: 'text-blue-600',
        description:
          'In-depth mathematical concepts for Arithmetic, Algebra, and Geometry from scratch to advanced level.'
      },
      {
        name: 'Bodhee Prep & Gejo Speaks',
        specialty: 'Best for VARC RC & Tone',
        specialtyClass: 'text-purple-600',
        description:
          'Teaches how to deconstruct Aeon essays, identify author assumptions, and eliminate trap choices in Reading Comprehension.'
      },
      {
        name: 'Aeon Essays (aeon.co)',
        specialty: 'Must-Read for RC Mastery',
        specialtyClass: 'text-amber-600',
        description:
          'Read 1 essay every single day on philosophy, anthropology, psychology, and science to build mental stamina.'
      }
    ]
  },
  xat: {
    id: 'xat',
    label: 'XAT',
    headerTitle: 'XAT Preparation Resources & Official Repositories',
    headerSubtitle:
      'Decision Making archives, VALR / QADI cutoffs, skip-penalty guidance & free XAT masterclasses',
    tableTitle: 'Historical Score vs Percentile Cutoffs (XAT Part 1 Scored /75)',
    tableDescription:
      'XAT Part 1 scores 75 questions across VALR, DM, and QADI (+1 / -0.25, with -0.10 per unattempted question beyond 8 free skips). GK is evaluated in the GDPI stage:',
    columns: [
      'Target Percentile',
      'Overall Scored Marks (/75)',
      'Net Accuracy Target',
      'VALR Cutoff',
      'DM Cutoff',
      'QADI Cutoff'
    ],
    rows: [
      {
        percentile: '99.5+ Percentile (XLRI BM Top Tier)',
        percentileColor: 'text-indigo-600 dark:text-indigo-400 font-bold',
        overallMarks: '42 - 46 Marks',
        netQs: '~46 - 50 Net Correct',
        sec1: '13 - 15 Marks',
        sec2: '14 - 16 Marks',
        sec3: '14 - 17 Marks'
      },
      {
        percentile: '96.0 - 98.5 Percentile (XLRI BM / HRM Calls)',
        percentileColor: 'text-indigo-600 dark:text-indigo-400 font-bold',
        overallMarks: '35 - 40 Marks',
        netQs: '~38 - 44 Net Correct',
        sec1: '11 - 13 Marks',
        sec2: '11 - 13 Marks',
        sec3: '11 - 14 Marks'
      },
      {
        percentile: '92.0 - 95.0 Percentile (XIMB / IMT / GIM)',
        percentileColor: 'text-slate-700 dark:text-slate-300 font-bold',
        overallMarks: '29 - 34 Marks',
        netQs: '~32 - 37 Net Correct',
        sec1: '9 - 11 Marks',
        sec2: '9 - 11 Marks',
        sec3: '9 - 11 Marks'
      },
      {
        percentile: '85.0+ Percentile (TAPMI / Great Lakes)',
        percentileColor: 'text-slate-700 dark:text-slate-300 font-bold',
        overallMarks: '23 - 28 Marks',
        netQs: '~25 - 30 Net Correct',
        sec1: '7 - 9 Marks',
        sec2: '7 - 9 Marks',
        sec3: '7 - 9 Marks'
      }
    ],
    papersSubtitle:
      'Official XAT 2018–2025 Decision Making sets are unmatched—coaching mocks rarely replicate XLRI’s ethical nuance.',
    repositories: [
      {
        title: 'XLRI XAT Official Portal',
        badge: 'Official Convenor',
        badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
        description:
          'Official XAT registration portal, information bulletin, and released official mock interface.',
        link: 'https://xatonline.in/',
        linkLabel: 'Visit xatonline.in'
      },
      {
        title: 'Cracku XAT Previous Year Papers',
        badge: '2012–2025 DM + QADI',
        badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
        description:
          'Complete archive of XAT past papers with official keys and detailed explanations for Decision Making and Poem RC.',
        link: 'https://cracku.in/xat-previous-papers',
        linkLabel: 'Visit cracku.in/xat-previous-papers'
      },
      {
        title: '2IIM XAT Decision Making & Quant Archive',
        badge: '100% Free Solutions',
        badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
        description:
          'Curated explanations for XAT Quantitative Aptitude, Data Interpretation caselets, and stakeholder-balanced DM frameworks.',
        link: 'https://online.2iim.com/XAT-question-paper/',
        linkLabel: 'Visit 2IIM XAT Archive'
      }
    ],
    mentorsSubtitle:
      'Recommended free channels for XAT Decision Making ethics, critical reasoning, and poem comprehension.',
    mentors: [
      {
        name: 'Lokesh Sharma / Gejo Speaks',
        specialty: 'Best for DM & Critical Reasoning',
        specialtyClass: 'text-purple-600',
        description:
          'Breaks down XAT Decision Making stakeholder prioritization, ethical vs. pragmatic balance, and elimination of extreme choices.'
      },
      {
        name: 'Cracku XAT DM Marathon (Sayali & Maruti)',
        specialty: 'Past XAT DM Walkthroughs',
        specialtyClass: 'text-emerald-600',
        description:
          'Solves 10+ years of actual XLRI XAT Decision Making sets with clear explanation of official answer key rationales.'
      },
      {
        name: 'Rodha & Anastasis Academy',
        specialty: 'Best for QADI Caselets',
        specialtyClass: 'text-blue-600',
        description:
          'Covers calculation-heavy XAT DI caselets, geometry theorems, and probability traps.'
      },
      {
        name: 'GKToday & Finshots',
        specialty: 'Best for XAT GK & Business News',
        specialtyClass: 'text-amber-600',
        description:
          '15-minute daily business, economy, M&A, and current-affairs digests aligned with XAT Part 2 GK.'
      }
    ]
  },
  gmat: {
    id: 'gmat',
    label: 'GMAT Focus',
    headerTitle: 'GMAT Focus Edition Resources & Official Repositories',
    headerSubtitle:
      'Official GMAC Focus practice exams, 205–805 percentile concordance, and Data Insights prep hubs',
    tableTitle: 'GMAT Focus Edition Score vs Percentile Concordance (205–805)',
    tableDescription:
      'GMAT Focus scales each of its 3 sections (QR, VR, DI) from 60 to 90 and maps the sum to a composite 205–805 score in steps of 10:',
    columns: [
      'Target Percentile',
      'Composite Score (205–805)',
      'Legacy GMAT Equiv.',
      'QR Target (/90)',
      'VR Target (/90)',
      'DI Target (/90)'
    ],
    rows: [
      {
        percentile: '99.9 Percentile (Top 0.1% Global)',
        percentileColor: 'text-indigo-600 dark:text-indigo-400 font-bold',
        overallMarks: '735 - 805',
        netQs: '~760 - 780 Legacy',
        sec1: '86 - 90',
        sec2: '85 - 90',
        sec3: '85 - 90'
      },
      {
        percentile: '98.5+ Percentile (M7 / ISB Elite)',
        percentileColor: 'text-indigo-600 dark:text-indigo-400 font-bold',
        overallMarks: '705 - 725',
        netQs: '~740 - 750 Legacy',
        sec1: '85 - 88',
        sec2: '84 - 87',
        sec3: '82 - 86'
      },
      {
        percentile: '95.0 Percentile (Top 15 Global MBA)',
        percentileColor: 'text-slate-700 dark:text-slate-300 font-bold',
        overallMarks: '675 - 695',
        netQs: '~720 - 730 Legacy',
        sec1: '83 - 85',
        sec2: '82 - 84',
        sec3: '80 - 83'
      },
      {
        percentile: '88.0 Percentile (Competitive Top 25)',
        percentileColor: 'text-slate-700 dark:text-slate-300 font-bold',
        overallMarks: '645 - 665',
        netQs: '~690 - 710 Legacy',
        sec1: '80 - 83',
        sec2: '80 - 82',
        sec3: '78 - 80'
      }
    ],
    papersSubtitle:
      'GMAT Focus adapts per question—always calibrate pacing on the official GMAC Starter Kit before third-party mocks.',
    repositories: [
      {
        title: 'GMAC Official Starter Kit & Exams 1–2',
        badge: 'Official Adaptive Free',
        badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
        description:
          '2 full-length official adaptive GMAT Focus mock exams + 70+ official practice questions straight from GMAC.',
        link: 'https://www.mba.com/exam-prep/gmat-official-starter-kit',
        linkLabel: 'Visit mba.com Starter Kit'
      },
      {
        title: 'GMAT Club Question Bank & Forums',
        badge: 'Official Guide Filtered',
        badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
        description:
          'Largest searchable database of Data Sufficiency, Multi-Source Reasoning, CR, and Quant problems tagged by difficulty.',
        link: 'https://gmatclub.com/forum/',
        linkLabel: 'Visit gmatclub.com'
      },
      {
        title: 'GMAC Score Concordance & Exam Guide',
        badge: 'Official Scoring Docs',
        badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
        description:
          'Official percentile tables, section-review bookmarking rules (max 3 edits per section), and scoring algorithm insights.',
        link: 'https://www.mba.com/exams/gmat-exam/scores/understanding-your-score',
        linkLabel: 'Visit mba.com Scoring Guide'
      }
    ],
    mentorsSubtitle:
      'High-signal GMAT Focus channels covering Data Sufficiency traps, CR pre-thinking, and DI time management.',
    mentors: [
      {
        name: 'GMAT Ninja (Charles Bibbins)',
        specialty: 'Best for Verbal CR/RC & DI',
        specialtyClass: 'text-purple-600',
        description:
          'Gold-standard YouTube series on Critical Reasoning, Reading Comprehension, Data Sufficiency, and Multi-Source Reasoning.'
      },
      {
        name: 'GMAT Club Official Solution Walkthroughs',
        specialty: 'Best for Quant & Data Insights',
        specialtyClass: 'text-blue-600',
        description:
          'Timed playlists on Two-Part Analysis, Table Analysis, Graphics Interpretation, and Number Properties.'
      },
      {
        name: 'Target Test Prep (Free Concept Articles)',
        specialty: 'Quant & Statistics Formulas',
        specialtyClass: 'text-emerald-600',
        description:
          'Crisp reference sheets for standard deviation, overlapping sets, combinatorics, and inequalities.'
      },
      {
        name: 'The Economist & Scientific American',
        specialty: 'RC & MSR Reading Speed',
        specialtyClass: 'text-amber-600',
        description:
          'Builds speed across dense business, policy, and scientific multi-tab passages.'
      }
    ]
  }
};
