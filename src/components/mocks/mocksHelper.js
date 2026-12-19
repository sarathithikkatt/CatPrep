/**
 * Schema-driven Mock Exam scoring, Panic Delta, and percentile estimator across CAT, XAT, and GMAT Focus.
 */

const round2 = (num) => Math.round((num + Number.EPSILON) * 100) / 100;

/**
 * Computes net score for a single section given an exam's scoringModel.
 * Defaults to standard CAT (+3 / -1 / 0) when scoringModel is omitted.
 */
export const calcSectionScore = (sec, scoringModel = null) => {
  if (!sec) return 0;

  if (scoringModel?.type === 'scaled') {
    const min = scoringModel.sectionMin ?? 60;
    const max = scoringModel.sectionMax ?? 90;
    const rawScaled = Number(sec.scaledScore ?? sec.score ?? min);
    if (Number.isNaN(rawScaled)) return min;
    return Math.max(min, Math.min(max, Math.round(rawScaled)));
  }

  const correctMark = scoringModel?.correct ?? 3;
  const mcqWrong = scoringModel?.mcqWrong ?? -1;
  const titaWrong = scoringModel?.titaWrong ?? 0;

  const raw =
    (sec.correct || 0) * correctMark +
    (sec.incorrectMcq || 0) * mcqWrong +
    (sec.incorrectTita || 0) * titaWrong;

  return round2(raw);
};

/**
 * Computes XAT-style unattempted question penalty beyond the free allowance.
 */
export const calcUnattemptedPenalty = (
  totalQuestions = 0,
  totalAttempted = 0,
  scoringModel = null
) => {
  if (!scoringModel || scoringModel.unattemptedFreeLimit === undefined) {
    return {
      unattempted: Math.max(0, totalQuestions - totalAttempted),
      excessUnattempted: 0,
      penalty: 0
    };
  }

  const unattempted = Math.max(0, totalQuestions - totalAttempted);
  const excessUnattempted = Math.max(0, unattempted - scoringModel.unattemptedFreeLimit);
  const penaltyPerQ = scoringModel.unattemptedPenalty ?? 0;
  const penalty = round2(excessUnattempted * penaltyPerQ);

  return { unattempted, excessUnattempted, penalty };
};

/**
 * Computes GMAT Focus composite score (205 - 805 in steps of 10) from 3 section scaled scores (60 - 90).
 */
export const calcGmatCompositeScore = (sectionScores = [], scoringModel = null) => {
  const minTotal = scoringModel?.minScore ?? 205;
  const maxTotal = scoringModel?.maxScore ?? 805;
  const secMin = scoringModel?.sectionMin ?? 60;
  const secMax = scoringModel?.sectionMax ?? 90;
  const count = Math.max(1, sectionScores.length);

  const clampedSum = sectionScores.reduce((acc, s) => {
    const val = Number.isFinite(Number(s)) ? Number(s) : secMin;
    return acc + Math.max(secMin, Math.min(secMax, val));
  }, 0);

  const minSum = secMin * count;
  const span = Math.max(1, (secMax - secMin) * count);
  const ratio = (clampedSum - minSum) / span;
  const rawComposite = minTotal + ratio * (maxTotal - minTotal);
  const rounded10 = minTotal + Math.round((rawComposite - minTotal) / 10) * 10;
  return Math.max(minTotal, Math.min(maxTotal, rounded10));
};

/**
 * Historical percentile estimator per exam.
 */
export const estimatePercentile = (score, examId = 'cat') => {
  if (examId === 'xat') {
    if (score >= 45) return '99.5+ %ile (XLRI BM/HRM)';
    if (score >= 38) return '98.0+ %ile (XLRI Shortlist)';
    if (score >= 32) return '95.0+ %ile (XIMB / IMT)';
    if (score >= 26) return '90.0+ %ile';
    if (score >= 20) return '82.0+ %ile';
    return '< 80.0 %ile';
  }

  if (examId === 'gmat') {
    if (score >= 735) return '99.9 %ile (Top 0.1% Global)';
    if (score >= 705) return '98.5+ %ile (M7 / ISB Elite)';
    if (score >= 675) return '95.0 %ile (Top 15 Global)';
    if (score >= 645) return '88.0 %ile (Competitive T25)';
    if (score >= 595) return '70.0 %ile';
    return '< 65.0 %ile';
  }

  // CAT default
  if (score >= 95) return '99.5+ %ile (IIM A/B/C tier)';
  if (score >= 82) return '99.0 %ile (Top IIMs tier)';
  if (score >= 70) return '97.5 %ile (IIM L/K/I)';
  if (score >= 58) return '95.0 %ile (New IIMs)';
  if (score >= 46) return '90.0 %ile (Tier 1 Private)';
  if (score >= 35) return '85.0 %ile';
  return '< 80.0 %ile';
};

/**
 * Computes full mock summary (sectional scores, unattempted penalties, composite/total, Panic Delta, accuracy).
 */
export const computeMockSummary = (examConfig, sectionData = {}) => {
  const examId = examConfig?.id || 'cat';
  const scoringModel = examConfig?.scoringModel || {
    type: 'raw',
    maxScore: 198,
    correct: 3,
    mcqWrong: -1,
    titaWrong: 0,
    sections: ['VARC', 'DILR', 'QA']
  };

  const sectionKeys = (scoringModel.sections || Object.keys(sectionData)).map((s) =>
    s.toLowerCase()
  );

  const sectionResults = {};
  let totalAttempted = 0;
  let totalCorrect = 0;
  let totalQuestions = 0;
  let rawSectionScoreSum = 0;
  let totalCapability = 0;
  const scaledSectionScores = [];
  const scaledCapabilityScores = [];

  for (const key of sectionKeys) {
    const sec = sectionData[key] || {};
    const score = calcSectionScore(sec, scoringModel);
    const attempted = sec.attempted || 0;
    const correct = sec.correct || 0;
    const total = sec.total || 0;

    sectionResults[key] = {
      ...sec,
      score
    };

    totalAttempted += attempted;
    totalCorrect += correct;
    totalQuestions += total;

    if (scoringModel.type === 'scaled') {
      scaledSectionScores.push(score);
      const capSec = sec.capabilityMarks ?? score;
      scaledCapabilityScores.push(capSec);
    } else {
      rawSectionScoreSum = round2(rawSectionScoreSum + score);
      totalCapability = round2(totalCapability + (sec.capabilityMarks || 0));
    }
  }

  let totalScore = 0;
  let unattemptedInfo = { unattempted: 0, excessUnattempted: 0, penalty: 0 };

  if (scoringModel.type === 'scaled') {
    totalScore = calcGmatCompositeScore(scaledSectionScores, scoringModel);
    totalCapability = calcGmatCompositeScore(scaledCapabilityScores, scoringModel);
  } else {
    unattemptedInfo = calcUnattemptedPenalty(totalQuestions, totalAttempted, scoringModel);
    totalScore = round2(rawSectionScoreSum + unattemptedInfo.penalty);
  }

  const panicDelta = round2(Math.max(0, totalCapability - totalScore));
  const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  return {
    examId,
    scoringType: scoringModel.type,
    maxScore: scoringModel.maxScore,
    sectionResults,
    totalScore,
    totalAttempted,
    totalCorrect,
    totalQuestions,
    totalCapability,
    panicDelta,
    unattemptedInfo,
    accuracy,
    percentileEstimate: estimatePercentile(totalScore, examId)
  };
};
