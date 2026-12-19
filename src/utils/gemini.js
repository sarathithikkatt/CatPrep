// Gemini Vision & Multimodal API Integration for CAT/XAT/GMAT Question Extraction & 4-Tier Solutions

const API_KEY_STORAGE = 'CATPREP_GEMINI_API_KEY';

export const getGeminiApiKey = () => {
  return localStorage.getItem(API_KEY_STORAGE) || '';
};

export const saveGeminiApiKey = (key) => {
  if (!key) {
    localStorage.removeItem(API_KEY_STORAGE);
  } else {
    localStorage.setItem(API_KEY_STORAGE, key.trim());
  }
};

const GEMINI_BASE_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

/**
 * Shared JSON request runner for Gemini 2.5 Flash prompts (text or multimodal).
 */
const callGeminiJson = async ({
  apiKey,
  parts,
  temperature = 0.2,
  emptyMessage = 'Gemini returned an empty response.',
  parseErrorMessage = 'Could not parse structured Gemini output.'
}) => {
  const response = await fetch(`${GEMINI_BASE_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: {
        temperature,
        responseMimeType: 'application/json'
      }
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Gemini API Error (HTTP ${response.status})`);
  }

  const responseJson = await response.json();
  const rawContent = responseJson.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawContent) {
    throw new Error(emptyMessage);
  }

  const cleanedText = rawContent
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/, '')
    .replace(/\s*```$/, '')
    .trim();

  try {
    return JSON.parse(cleanedText);
  } catch (err) {
    console.error('Failed to parse Gemini output:', err, rawContent);
    throw new Error(`${parseErrorMessage} Raw response: ${rawContent.slice(0, 150)}`);
  }
};

export const testGeminiApiKey = async (apiKey) => {
  if (!apiKey) throw new Error('API key is empty');

  const response = await fetch(`${GEMINI_BASE_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: 'Reply with the word "PONG" if you can hear me.' }]
        }
      ]
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || `HTTP ${response.status}: Failed to authenticate Gemini API`
    );
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return text.trim();
};

export const analyzeQuestionScreenshot = async ({
  imageBase64,
  mimeType = 'image/png',
  questionHint = '',
  examId = 'cat'
}) => {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      'Gemini API key is not configured. Please open AI Settings to add your free key.'
    );
  }

  // Strip prefix if present in base64 data url
  const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');

  const promptText = `
You are an expert 99.9+ percentile mentor for competitive management exams (CAT, XAT, GMAT Focus).
Analyze this question screenshot from an aptitude test mock or past paper.

Return a STRICT, RAW JSON object (no markdown code blocks, no backticks, no preamble) matching this schema:
{
  "sectionId": "qa" | "dilr" | "varc" | "xat-dm" | "xat-val" | "xat-qadi" | "gmat-qr" | "gmat-vr" | "gmat-di",
  "topicId": "matching topic id like qa-percentages, qa-timework, qa-algebra, dilr-arrangements, varc-parajumbles, etc.",
  "topicName": "Human readable topic name",
  "difficulty": "Easy" | "Moderate" | "Challenging",
  "type": "MCQ" | "TITA",
  "question": "The complete question statement with LaTeX math formatted inside single dollar signs for inline ($x^2$) and double dollar signs ($$\\\\frac{a}{b}$$) for block equations.",
  "options": ["Option A text", "Option B text", "Option C text", "Option D text"], // empty array if TITA
  "correctAnswer": 0, // 0-based index for MCQ, or string/number value if TITA
  "solution": {
    "coreConcept": "First principles, fundamental theorems, or core rules used.",
    "stepByStep": "Rigorous step-by-step mathematical or logical solution with KaTeX equations.",
    "shortcut": "Exam speed pro-shortcut: option elimination, extreme value substitutions, symmetry, or boundary checks.",
    "pitfalls": "Common misreadings, arithmetic trap options, or flawed assumptions to watch out for."
  }
}

Exam target context: ${examId.toUpperCase()}.
${questionHint ? `User notes/hints: ${questionHint}` : ''}
`;

  return callGeminiJson({
    apiKey,
    parts: [
      { text: promptText },
      {
        inlineData: {
          mimeType,
          data: cleanBase64
        }
      }
    ],
    temperature: 0.1,
    emptyMessage: 'Gemini returned an empty response. Please check image clarity.',
    parseErrorMessage: 'Failed to parse AI solution into structured question format.'
  });
};

/**
 * Batches recent mistakes (topic, root cause, timeSpentSec, notes) into Gemini 2.5 Flash
 * and returns a concise 3-point weekly corrective coaching plan.
 */
export const diagnoseMistakePatterns = async (mistakes = [], examId = 'cat') => {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      'Gemini API key is not configured. Please open AI Settings to add your free key.'
    );
  }

  if (!mistakes || mistakes.length === 0) {
    throw new Error('No mistakes available to diagnose yet.');
  }

  const recentSlice = mistakes.slice(0, 20);
  const promptText = `
You are an elite 99.9+ percentile ${examId.toUpperCase()} performance coach.
Analyze this student's last ${recentSlice.length} errors and mistake log entries:

${JSON.stringify(recentSlice, null, 2)}

Return a STRICT RAW JSON object (no markdown fences) matching:
{
  "summary": "Concise 1-2 sentence diagnosis of their dominant error pattern and pacing behavior.",
  "blindSpots": ["Specific recurring trap 1", "Specific recurring trap 2"],
  "correctivePlan": [
    {
      "title": "Action Point 1 Title",
      "action": "Specific 1-2 sentence tactical drill or rule to fix this week.",
      "targetMetric": "Measurable weekly benchmark (e.g. <90s on Arithmetic)"
    },
    {
      "title": "Action Point 2 Title",
      "action": "Specific 1-2 sentence tactical drill or rule to fix this week.",
      "targetMetric": "Measurable weekly benchmark"
    },
    {
      "title": "Action Point 3 Title",
      "action": "Specific 1-2 sentence tactical drill or rule to fix this week.",
      "targetMetric": "Measurable weekly benchmark"
    }
  ]
}
`;

  return callGeminiJson({
    apiKey,
    parts: [{ text: promptText }],
    temperature: 0.2,
    emptyMessage: 'Gemini returned an empty diagnostic response.',
    parseErrorMessage: 'Could not parse AI diagnostic response.'
  });
};

const stripFinalOptionReveal = (text = '') =>
  String(text)
    .replace(/\s*\(Option [A-E]\)/gi, '')
    .replace(/\bOption [A-E] is correct\.?/gi, '')
    .trim();

/**
 * Generates an offline deterministic Socratic hint from the question metadata and solution notes
 * without revealing the final numerical answer or option choice.
 */
export const buildOfflineSocraticHint = ({ question, hintLevel = 1 }) => {
  const level = Math.max(1, Math.min(3, Number(hintLevel) || 1));
  const topic = question?.topicName || 'Core Aptitude';
  const concept = stripFinalOptionReveal(question?.solution?.coreConcept || '');
  const pitfalls = stripFinalOptionReveal(question?.solution?.pitfalls || '');
  const firstStep = stripFinalOptionReveal(
    (question?.solution?.stepByStep || '').split(/\r?\n/)[0] || ''
  );

  if (level === 1) {
    return {
      source: 'offline',
      level: 1,
      hintTitle: `Hint 1/3 • Problem Framing (${topic})`,
      nudge:
        concept ||
        `Identify the unknown target in ${topic} and write down the given constraints as clean equations or a compact table.`,
      guidingQuestion:
        'What are the core variables or constraints you must track before performing any arithmetic?'
    };
  }

  if (level === 2) {
    return {
      source: 'offline',
      level: 2,
      hintTitle: 'Hint 2/3 • Trap Check & Constraint Linking',
      nudge:
        pitfalls ||
        `Double-check edge cases (units, percent bases, or negations) in ${topic} so you can eliminate at least two distractors.`,
      guidingQuestion:
        'Are there limiting values, ratios, or symmetry checks that narrow down the valid answer range?'
    };
  }

  return {
    source: 'offline',
    level: 3,
    hintTitle: 'Hint 3/3 • Initial Computation Setup',
    nudge:
      firstStep ||
      (question?.type === 'MCQ'
        ? 'Plug the middle option or simplest integer ratio into your Step 1 constraint to test directionality.'
        : 'Express everything in terms of a single variable and simplify one step before solving.'),
    guidingQuestion:
      'Once you execute this opening step cleanly, what value falls out of the primary relation?'
  };
};

/**
 * Provides progressive 3-step Socratic coaching hints for a practice question.
 * Uses Gemini 2.5 Flash when an API key is configured, falling back to structured offline hints otherwise.
 */
export const getSocraticHint = async ({ question, hintLevel = 1, examId = 'cat' }) => {
  if (!question) {
    throw new Error('Question payload is required for Socratic coaching.');
  }

  const level = Math.max(1, Math.min(3, Number(hintLevel) || 1));
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return buildOfflineSocraticHint({ question, hintLevel: level });
  }

  const levelDirectives = {
    1: 'Stage 1 (Framing): Point out the underlying concept, entities, or setup structure without solving.',
    2: 'Stage 2 (Strategy/Relation): Suggest the key relationship, elimination rule, or common trap to avoid.',
    3: 'Stage 3 (Next Move): Give the opening algebraic or logical deduction step, stopping BEFORE the final computation.'
  };

  const promptText = `
You are a Socratic ${examId.toUpperCase()} tutor helping a student solve a question WITHOUT spoiling the answer.
CRITICAL RULE: Do NOT reveal the correct option letter or the final numerical/text answer.

Question (${question.type}, ${question.topicName}):
${question.question}
${question.options?.length ? `Options: ${question.options.join(' | ')}` : ''}

Tutor Stage Requested: ${levelDirectives[level]}

Return a STRICT RAW JSON object:
{
  "hintTitle": "Short title for Hint ${level}/3",
  "nudge": "Concise 1-2 sentence conceptual or setup nudge (with $LaTeX$ where helpful, never giving the final answer).",
  "guidingQuestion": "One targeted Socratic question prompting the student's next mental step."
}
`;

  const parsed = await callGeminiJson({
    apiKey,
    parts: [{ text: promptText }],
    temperature: 0.25,
    emptyMessage: 'Gemini returned an empty Socratic hint.',
    parseErrorMessage: 'Could not parse Socratic hint response.'
  });

  return {
    source: 'gemini',
    level,
    hintTitle: parsed.hintTitle || `Hint ${level}/3`,
    nudge: parsed.nudge || '',
    guidingQuestion: parsed.guidingQuestion || ''
  };
};

const inferQuestionSection = (qid = '', attempt = {}, customSectionById = {}) => {
  if (attempt?.sectionId) return String(attempt.sectionId).toUpperCase();
  if (customSectionById[qid]) return String(customSectionById[qid]).toUpperCase();
  const token = String(qid).toLowerCase();
  if (token.includes('-qa-')) return 'QA';
  if (token.includes('-dilr-')) return 'DILR';
  if (token.includes('-varc-')) return 'VARC';
  if (token.includes('-qadi-')) return 'QADI';
  if (token.includes('-valr-')) return 'VALR';
  if (token.includes('-dm-')) return 'DM';
  if (token.includes('-qr-')) return 'QR';
  if (token.includes('-vr-')) return 'VR';
  if (token.includes('-di-')) return 'DI';
  return 'GENERAL';
};

/**
 * Summarizes user attempt accuracy, time pacing, mistake reasons, and recent mocks for schedule planning.
 */
export const summarizeStudyTelemetry = (userData = {}, examId = 'cat') => {
  const attempts = Object.entries(userData.questionAttempts || {});
  const customSectionById = {};
  (userData.customQuestions || []).forEach((q) => {
    if (q?.id && q?.sectionId) customSectionById[q.id] = q.sectionId;
  });

  const sectionBuckets = {};

  attempts.forEach(([qid, attempt]) => {
    const inferredExam = qid.startsWith('xat-') ? 'xat' : qid.startsWith('gmat-') ? 'gmat' : 'cat';
    if (inferredExam !== examId) return;

    const section = inferQuestionSection(qid, attempt, customSectionById);
    if (!sectionBuckets[section]) {
      sectionBuckets[section] = { attempted: 0, correct: 0, totalSec: 0 };
    }
    sectionBuckets[section].attempted += 1;
    if (attempt.isCorrect) sectionBuckets[section].correct += 1;
    sectionBuckets[section].totalSec += Number(attempt.timeSpentSec) || 0;
  });

  const sectionSummary = Object.entries(sectionBuckets).map(([section, stat]) => ({
    section,
    attempted: stat.attempted,
    accuracyPct: stat.attempted > 0 ? Math.round((stat.correct / stat.attempted) * 100) : 0,
    avgTimeSec: stat.attempted > 0 ? Math.round(stat.totalSec / stat.attempted) : 0
  }));

  const mistakeReasonCounts = {};
  Object.values(userData.bookmarkedQuestions || userData.mistakeLogs || {}).forEach((log) => {
    const reason = log?.reason || 'General Review';
    mistakeReasonCounts[reason] = (mistakeReasonCounts[reason] || 0) + 1;
  });

  const recentMocks = (userData.mockReports || [])
    .filter((m) => (m.examId || 'cat') === examId)
    .slice(0, 5)
    .map((m) => ({ name: m.name, totalScore: m.totalScore, percentile: m.percentile }));

  return {
    examId,
    dailyTarget: userData.dailyTarget || 10,
    sectionSummary,
    topMistakeReasons: Object.entries(mistakeReasonCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([reason, count]) => ({ reason, count })),
    recentMocks
  };
};

const normalizePlannerPillar = (raw = '') => {
  const key = String(raw).trim().toLowerCase();
  const map = {
    r: 'revise',
    revise: 'revise',
    e: 'enhance',
    enhance: 'enhance',
    s: 'strategize',
    strategize: 'strategize',
    t: 'test',
    test: 'test'
  };
  return map[key] || 'enhance';
};

const normalizePlannerSection = (raw = '') => {
  const key = String(raw).trim().toLowerCase();
  if (key.includes('qa') || key.includes('qadi') || key.includes('qr')) return 'qa';
  if (key.includes('di') || key.includes('dm')) return 'dilr';
  if (key.includes('va') || key.includes('vr')) return 'varc';
  if (key.includes('mock')) return 'mock';
  return 'mixed';
};

/**
 * Deterministic adaptive schedule builder when offline or before AI call.
 */
export const buildOfflineScheduleRecommendations = ({
  userData = {},
  examId = 'cat',
  activeWeeklyPlan = []
}) => {
  const telemetry = summarizeStudyTelemetry(userData, examId);
  const existingTitles = new Set(
    activeWeeklyPlan.flatMap((day) => (day.tasks || []).map((t) => t.title.toLowerCase()))
  );

  const sortedSections = [...telemetry.sectionSummary].sort(
    (a, b) => a.accuracyPct - b.accuracyPct || b.avgTimeSec - a.avgTimeSec
  );
  const weakestSection = sortedSections[0];
  const topReason = telemetry.topMistakeReasons[0]?.reason || 'Concept Gap';

  const dayMeta = {
    mon: 'Monday',
    wed: 'Wednesday',
    fri: 'Friday'
  };

  const primarySec = normalizePlannerSection(weakestSection?.section || '');

  const candidateTasks = [
    {
      dayId: 'mon',
      dayLabel: dayMeta.mon,
      title: `Targeted ${weakestSection ? weakestSection.section : examId.toUpperCase()} Repair Block`,
      pillar: 'revise',
      section: primarySec,
      minutes: 45,
      reason: weakestSection
        ? `Lowest accuracy (${weakestSection.accuracyPct}% over ${weakestSection.attempted} Qs, avg ${weakestSection.avgTimeSec}s/Q).`
        : 'Establish baseline timed accuracy early in the week.'
    },
    {
      dayId: 'wed',
      dayLabel: dayMeta.wed,
      title: `Fix "${topReason}" Error-Log Sprint`,
      pillar: 'enhance',
      section: 'mixed',
      minutes: 30,
      reason: `Targets your #1 logged mistake pattern (${topReason}) using SRS blind re-tests.`
    },
    {
      dayId: 'fri',
      dayLabel: dayMeta.fri,
      title: `40m Section Pacing Drill (${primarySec.toUpperCase()})`,
      pillar: 'strategize',
      section: primarySec,
      minutes: 40,
      reason: 'Enforces Green (<90s) vs. Skip (>150s) discipline under exam timer pressure.'
    }
  ].filter((item) => !existingTitles.has(item.title.toLowerCase()));

  return {
    source: 'offline',
    summary: weakestSection
      ? `Prioritize ${weakestSection.section} (${weakestSection.accuracyPct}% accuracy) and eliminate "${topReason}" traps this week.`
      : `Balanced weekly R-E-S-T reinforcement targeting "${topReason}" error patterns.`,
    priorityFocus: [
      weakestSection ? `Boost ${weakestSection.section} accuracy` : 'Build baseline accuracy',
      `Reduce "${topReason}" mistakes`
    ],
    suggestedChanges: candidateTasks
  };
};

/**
 * Generates adaptive weekly study planner tasks tailored to section timing, accuracy, and mistake patterns.
 * Uses Gemini 2.5 Flash when an API key is set, with deterministic telemetry fallback otherwise.
 */
export const generateAdaptiveScheduleAdvice = async ({
  userData = {},
  examId = 'cat',
  activeWeeklyPlan = []
}) => {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return buildOfflineScheduleRecommendations({ userData, examId, activeWeeklyPlan });
  }

  const telemetry = summarizeStudyTelemetry(userData, examId);
  const promptText = `
You are an elite ${examId.toUpperCase()} study strategist using the weekly R-E-S-T framework:
revise = Revise fundamentals, enhance = Enhance via timed sets/mistakes, strategize = Strategize question selection, test = Test in mocks.

Student Telemetry:
${JSON.stringify(telemetry, null, 2)}

Recommend 2 to 3 concrete supplemental weekly tasks to inject into their Monday-Sunday planner.
Valid dayId values: "mon", "tue", "wed", "thu", "fri", "sat", "sun".
Valid pillar values: "revise", "enhance", "strategize", "test".
Valid section values: "qa", "dilr", "varc", "mock", "mixed".

Return a STRICT RAW JSON object:
{
  "summary": "1-2 sentence adaptive strategy note grounded in the telemetry above.",
  "priorityFocus": ["Priority focus 1", "Priority focus 2"],
  "suggestedChanges": [
    {
      "dayId": "wed",
      "dayLabel": "Wednesday",
      "title": "Short actionable task title",
      "pillar": "enhance",
      "section": "qa",
      "minutes": 45,
      "reason": "Why this closes the biggest telemetry gap."
    }
  ]
}
`;

  const parsed = await callGeminiJson({
    apiKey,
    parts: [{ text: promptText }],
    temperature: 0.25,
    emptyMessage: 'Gemini returned an empty adaptive schedule plan.',
    parseErrorMessage: 'Could not parse AI schedule recommendations.'
  });

  const normalizedChanges = (
    Array.isArray(parsed.suggestedChanges) ? parsed.suggestedChanges : []
  ).map((item) => ({
    ...item,
    pillar: normalizePlannerPillar(item.pillar),
    section: normalizePlannerSection(item.section)
  }));

  return {
    source: 'gemini',
    summary: parsed.summary || 'Adaptive weekly focus generated from your telemetry.',
    priorityFocus: Array.isArray(parsed.priorityFocus) ? parsed.priorityFocus : [],
    suggestedChanges: normalizedChanges
  };
};
