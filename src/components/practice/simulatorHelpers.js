import { calcGmatCompositeScore, calcUnattemptedPenalty } from '../mocks/mocksHelper';

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * Builds preset drill & full-length mock configurations tailored to the active exam.
 */
export const buildSimulatorPresets = (currentExam) => {
  const examId = currentExam?.id || 'cat';
  const sections = currentExam?.sections || [];
  const firstSec = sections[0];
  const dilrSec = sections.find((s) => s.id === 'dilr') || sections[1] || firstSec;

  const basePresets = [
    {
      id: 'qa-sprint',
      label: `10 ${firstSec?.shortName || 'QA'} Qs / 20 mins`,
      description: 'High-intensity speed drill on core quantitative or verbal problems',
      sectionId: firstSec?.id || 'qa',
      limit: 10,
      durationSec: 20 * 60,
      mode: 'questions',
      lockedSections: false
    },
    {
      id: 'dilr-sets',
      label: `2 ${dilrSec?.shortName || 'DILR'} Sets / 20 mins`,
      description: 'Two multi-question reasoning / data sets under clock pressure',
      sectionId: dilrSec?.id || 'dilr',
      limit: 8,
      durationSec: 20 * 60,
      mode: 'sets',
      lockedSections: false
    },
    {
      id: 'sectional-40',
      label: '40-min Sectional Simulator',
      description: 'Full sectional timer with TCS iON palette review workflow',
      sectionId: 'custom',
      limit: 24,
      durationSec: 40 * 60,
      mode: 'sectional',
      lockedSections: false
    }
  ];

  if (examId === 'xat') {
    basePresets.push({
      id: 'full-mock',
      label: 'Full XAT Mock (210 mins • 4 Sections)',
      description:
        'Sequential VALR → DM → QADI + GK simulator with skip-penalty scoring (-0.1 > 8 skips)',
      mode: 'full-mock',
      lockedSections: true,
      durationSec: 210 * 60,
      sectionsPlanConfig: [
        { sectionId: 'xat-val', label: 'VALR', durationSec: 55 * 60, limit: 26 },
        { sectionId: 'xat-dm', label: 'DM', durationSec: 60 * 60, limit: 21 },
        { sectionId: 'xat-qadi', label: 'QADI', durationSec: 60 * 60, limit: 28 },
        { sectionId: 'xat-gk', label: 'GK', durationSec: 35 * 60, limit: 20 }
      ]
    });
  } else if (examId === 'gmat') {
    basePresets.push({
      id: 'full-mock',
      label: 'Full GMAT Focus Mock (135 mins • 3 Sections)',
      description: 'Locked 45m QR → 45m VR → 45m DI blocks with 205–805 scaled summary',
      mode: 'full-mock',
      lockedSections: true,
      durationSec: 135 * 60,
      sectionsPlanConfig: [
        { sectionId: 'gmat-qr', label: 'QR', durationSec: 45 * 60, limit: 21 },
        { sectionId: 'gmat-vr', label: 'VR', durationSec: 45 * 60, limit: 23 },
        { sectionId: 'gmat-di', label: 'DI', durationSec: 45 * 60, limit: 20 }
      ]
    });
  } else {
    basePresets.push({
      id: 'full-mock',
      label: 'Full CAT Mock (120 mins • 3 Locked Sections)',
      description: 'Official 40m VARC → 40m DILR → 40m QA sequence with strict section lockouts',
      mode: 'full-mock',
      lockedSections: true,
      durationSec: 120 * 60,
      sectionsPlanConfig: [
        { sectionId: 'varc', label: 'VARC', durationSec: 40 * 60, limit: 24 },
        { sectionId: 'dilr', label: 'DILR', durationSec: 40 * 60, limit: 20 },
        { sectionId: 'qa', label: 'QA', durationSec: 40 * 60, limit: 22 }
      ]
    });
  }

  return basePresets;
};

const shuffleArray = (arr, rng = Math.random) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

/**
 * Orders questions (sequential, unattempted-first, or shuffled) while keeping linked groupId sets together.
 */
export const orderQuestionsPreservingSets = (
  pool = [],
  { poolOrder = 'sequential', questionAttempts = {}, rng = Math.random } = {}
) => {
  if (poolOrder === 'sequential' || pool.length <= 1) {
    return pool;
  }

  // Partition into units (multi-Q sets stay atomic)
  const units = [];
  const groupUnits = new Map();

  for (const q of pool) {
    if (q.groupId) {
      if (!groupUnits.has(q.groupId)) {
        const unit = {
          questions: [q],
          hasUnattempted: !questionAttempts?.[q.id]
        };
        groupUnits.set(q.groupId, unit);
        units.push(unit);
      } else {
        const existing = groupUnits.get(q.groupId);
        existing.questions.push(q);
        if (!questionAttempts?.[q.id]) existing.hasUnattempted = true;
      }
    } else {
      units.push({
        questions: [q],
        hasUnattempted: !questionAttempts?.[q.id]
      });
    }
  }

  if (poolOrder === 'shuffled') {
    return shuffleArray(units, rng).flatMap((u) => u.questions);
  }

  if (poolOrder === 'unattempted') {
    const unattemptedUnits = units.filter((u) => u.hasUnattempted);
    const attemptedUnits = units.filter((u) => !u.hasUnattempted);
    return [...unattemptedUnits, ...attemptedUnits].flatMap((u) => u.questions);
  }

  return pool;
};

/**
 * Resolves section-wise simulator plan and flattened question list for any preset.
 */
export const resolveSimulatorPlan = ({
  preset,
  examQuestions = [],
  questionAttempts = {},
  selectedSectionFor40 = 'qa',
  selectedTopicId = 'all',
  poolOrder = 'sequential',
  rng = Math.random
}) => {
  if (!preset) return { sectionsPlan: [], allQuestions: [] };

  const topicFiltered =
    selectedTopicId && selectedTopicId !== 'all' && preset.mode !== 'full-mock'
      ? examQuestions.filter((q) => q.topicId === selectedTopicId)
      : examQuestions;

  const basePool = topicFiltered.length > 0 ? topicFiltered : examQuestions;

  if (preset.mode === 'full-mock' && Array.isArray(preset.sectionsPlanConfig)) {
    const sectionsPlan = preset.sectionsPlanConfig
      .map((secCfg) => {
        const secPool = examQuestions.filter((q) => q.sectionId === secCfg.sectionId);
        const ordered = orderQuestionsPreservingSets(secPool, {
          poolOrder,
          questionAttempts,
          rng
        }).slice(0, secCfg.limit);

        return {
          sectionId: secCfg.sectionId,
          label: secCfg.label,
          durationSec: secCfg.durationSec,
          questions: ordered
        };
      })
      .filter((sec) => sec.questions.length > 0);

    return {
      sectionsPlan,
      allQuestions: sectionsPlan.flatMap((s) => s.questions)
    };
  }

  let selectedPool = [];
  if (preset.mode === 'sets') {
    const grouped = basePool.filter((q) => q.sectionId === preset.sectionId && q.groupId);
    const fallback = basePool.filter((q) => q.sectionId === preset.sectionId);
    selectedPool = grouped.length >= 4 ? grouped : fallback.length > 0 ? fallback : basePool;
  } else {
    const targetSec = preset.mode === 'sectional' ? selectedSectionFor40 : preset.sectionId;
    const secPool = basePool.filter((q) => q.sectionId === targetSec);
    selectedPool = secPool.length > 0 ? secPool : basePool;
  }

  const ordered = orderQuestionsPreservingSets(selectedPool, {
    poolOrder,
    questionAttempts,
    rng
  }).slice(0, preset.limit);

  const label =
    preset.mode === 'sectional'
      ? selectedSectionFor40.toUpperCase()
      : preset.label.split(' ')[1] || 'Drill';

  return {
    sectionsPlan:
      ordered.length > 0
        ? [
            {
              sectionId: preset.mode === 'sectional' ? selectedSectionFor40 : preset.sectionId,
              label,
              durationSec: preset.durationSec,
              questions: ordered
            }
          ]
        : [],
    allQuestions: ordered
  };
};

/**
 * Single canonical grader for MCQ (0-based index) and TITA (trimmed case-insensitive text) answers.
 */
export const isAnswerCorrect = (question, answer) => {
  if (!question || answer === undefined || answer === '') return false;
  if (question.type === 'MCQ') {
    return parseInt(answer, 10) === question.correctAnswer;
  }
  return (
    answer.toString().trim().toLowerCase() ===
    question.correctAnswer.toString().trim().toLowerCase()
  );
};

export const evaluateDrillQuestion = (q, ans) => {
  if (ans === undefined || ans === '') return 'unattempted';
  return isAnswerCorrect(q, ans) ? 'correct' : 'incorrect';
};

/**
 * Computes exam-aware simulator summary including section breakdown,
 * XAT unattempted penalty, and GMAT Focus 205-805 scaled estimate.
 */
export const computeSimulatorSummary = ({
  currentExam,
  sectionsPlan = [],
  drillQuestions = [],
  answers = {},
  finalTimings = {},
  timeUsedSec = 0,
  presetMode = 'questions'
}) => {
  const examId = currentExam?.id || 'cat';
  const scoringModel = currentExam?.scoringModel || {
    type: 'raw',
    correct: 3,
    mcqWrong: -1,
    titaWrong: 0
  };
  const correctMark = scoringModel.correct ?? 3;
  const wrongMark = scoringModel.mcqWrong ?? -1;

  const rows = drillQuestions.map((q) => ({
    q,
    status: evaluateDrillQuestion(q, answers[q.id]),
    timeSpentSec: finalTimings[q.id] || 0
  }));

  const correct = rows.filter((r) => r.status === 'correct').length;
  const incorrect = rows.filter((r) => r.status === 'incorrect').length;
  const unattempted = rows.filter((r) => r.status === 'unattempted').length;
  const wrongIds = rows.filter((r) => r.status === 'incorrect').map((r) => r.q.id);

  // Build sectional breakdown
  const sectionMap = new Map();
  for (const sec of sectionsPlan) {
    sectionMap.set(sec.sectionId, {
      sectionId: sec.sectionId,
      label: sec.label,
      total: 0,
      correct: 0,
      incorrect: 0,
      unattempted: 0,
      rawScore: 0
    });
  }

  for (const r of rows) {
    const sid = r.q.sectionId || 'general';
    if (!sectionMap.has(sid)) {
      sectionMap.set(sid, {
        sectionId: sid,
        label: sid.toUpperCase(),
        total: 0,
        correct: 0,
        incorrect: 0,
        unattempted: 0,
        rawScore: 0
      });
    }
    const entry = sectionMap.get(sid);
    entry.total += 1;
    if (r.status === 'correct') {
      entry.correct += 1;
      entry.rawScore = round2(entry.rawScore + correctMark);
    } else if (r.status === 'incorrect') {
      entry.incorrect += 1;
      if (r.q.type !== 'TITA') {
        entry.rawScore = round2(entry.rawScore + wrongMark);
      }
    } else {
      entry.unattempted += 1;
    }
  }

  const sectionBreakdown = Array.from(sectionMap.values());

  // Compute exam-specific headline score
  let netScore = rows.reduce((acc, r) => {
    if (examId === 'xat' && r.q.sectionId === 'xat-gk') return acc; // GK excluded from Part 1 XAT score
    if (r.status === 'correct') return acc + correctMark;
    if (r.status === 'incorrect' && r.q.type !== 'TITA') return acc + wrongMark;
    return acc;
  }, 0);
  netScore = round2(netScore);

  let unattemptedPenalty = 0;
  let scaledScoreEstimate = null;
  let scoreLabel = 'Net Score';

  if (examId === 'xat' && scoringModel.unattemptedFreeLimit !== undefined) {
    const scoredRows = rows.filter((r) => r.q.sectionId !== 'xat-gk');
    const scoredAttempted = scoredRows.filter((r) => r.status !== 'unattempted').length;
    const freeLimit =
      presetMode === 'full-mock'
        ? scoringModel.unattemptedFreeLimit
        : Math.max(1, Math.round((scoredRows.length / 75) * scoringModel.unattemptedFreeLimit));
    const pen = calcUnattemptedPenalty(scoredRows.length, scoredAttempted, {
      ...scoringModel,
      unattemptedFreeLimit: freeLimit
    });
    unattemptedPenalty = pen.penalty;
    netScore = round2(netScore + unattemptedPenalty);
    scoreLabel = 'XAT Part 1 Score';
  } else if (examId === 'gmat') {
    const secMin = scoringModel.sectionMin ?? 60;
    const secMax = scoringModel.sectionMax ?? 90;
    const secScaled = sectionBreakdown.map((sec) => {
      const ratio = sec.total > 0 ? sec.correct / sec.total : 0;
      const estimated = Math.round(secMin + ratio * (secMax - secMin));
      sec.scaledEstimate = estimated;
      return estimated;
    });
    if (presetMode === 'full-mock' && secScaled.length >= 2) {
      scaledScoreEstimate = calcGmatCompositeScore(secScaled, scoringModel);
      scoreLabel = 'Est. GMAT Scaled';
    } else {
      scaledScoreEstimate = secScaled[0] || secMin;
      scoreLabel = 'Est. Section Scaled';
    }
  }

  const attempted = correct + incorrect;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  return {
    examId,
    correct,
    incorrect,
    unattempted,
    netScore,
    unattemptedPenalty,
    scaledScoreEstimate,
    scoreLabel,
    accuracy,
    wrongIds,
    rows,
    sectionBreakdown,
    timeUsedSec
  };
};
