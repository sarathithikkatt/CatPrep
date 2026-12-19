/**
 * Spaced Repetition System (SRS) Scheduler for Blind Mistake Re-Tests.
 *
 * 4-stage mastery ladder:
 * - Stage 0 -> Correct -> Stage 1 (+3 days)
 * - Stage 1 -> Correct -> Stage 2 (+7 days)
 * - Stage 2 -> Correct -> Stage 3 (+21 days)
 * - Stage 3 -> Correct -> Mastered (no further reviews)
 * - Any Incorrect -> Reset to Stage 0 (+1 day)
 */

export const SRS_STAGE_INTERVALS = {
  0: 3,
  1: 7,
  2: 21
};

export const getTodayDateStr = (now = new Date()) => {
  const d = now instanceof Date ? now : new Date(now);
  return d.toISOString().split('T')[0];
};

export const addDaysToDateStr = (dateInput, days) => {
  const base = dateInput instanceof Date ? new Date(dateInput.getTime()) : new Date(dateInput);
  const utcMidnight = new Date(
    Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate() + days)
  );
  return utcMidnight.toISOString().split('T')[0];
};

/**
 * Computes the next SRS stage, review interval, and next review date after a blind re-test.
 */
export const calculateNextSrsState = (currentState = {}, isCorrect, now = new Date()) => {
  const nowDate = now instanceof Date ? now : new Date(now);
  const nowIso = nowDate.toISOString();
  const prevCount = currentState?.count || 0;

  if (!isCorrect) {
    return {
      count: prevCount + 1,
      srsStage: 0,
      status: 'failed',
      isCorrect: false,
      intervalDays: 1,
      nextReviewDate: addDaysToDateStr(nowDate, 1),
      lastAttemptDate: nowIso,
      lastAttemptStatus: 'failed'
    };
  }

  const currentStage = Number.isInteger(currentState?.srsStage)
    ? Math.max(0, currentState.srsStage)
    : 0;

  if (currentStage >= 3) {
    return {
      count: prevCount + 1,
      srsStage: 4,
      status: 'mastered',
      isCorrect: true,
      intervalDays: 0,
      nextReviewDate: null,
      lastAttemptDate: nowIso,
      lastAttemptStatus: 'mastered'
    };
  }

  const intervalDays = SRS_STAGE_INTERVALS[currentStage] || 3;
  const nextStage = currentStage + 1;

  return {
    count: prevCount + 1,
    srsStage: nextStage,
    status: 'scheduled',
    isCorrect: true,
    intervalDays,
    nextReviewDate: addDaysToDateStr(nowDate, intervalDays),
    lastAttemptDate: nowIso,
    lastAttemptStatus: `stage_${nextStage}`
  };
};

/**
 * Determines whether a notebook item is due for blind re-test on todayStr (YYYY-MM-DD).
 */
export const isDueForReview = (retestRecord, todayStr = getTodayDateStr()) => {
  if (!retestRecord) return true;
  if (retestRecord.status === 'mastered' || (retestRecord.srsStage ?? 0) >= 4) {
    return false;
  }
  if (retestRecord.nextReviewDate) {
    return retestRecord.nextReviewDate <= todayStr;
  }
  if (retestRecord.isCorrect === true && retestRecord.srsStage === undefined) {
    return false;
  }
  return true;
};

/**
 * Filters a list of question IDs to those belonging to examId.
 */
export const filterQuestionIdsByExam = (questionIds = [], allQuestions = [], examId = null) => {
  if (!examId || examId === 'all' || !Array.isArray(allQuestions) || allQuestions.length === 0) {
    return questionIds;
  }
  const examById = new Map(allQuestions.map((q) => [q.id, q.examId || 'cat']));
  return questionIds.filter((qid) => examById.get(qid) === examId);
};

/**
 * Collects unique question IDs that belong in the Mistake Notebook (bookmarked or wrong attempt).
 * Optionally scoped to a specific exam when { examId, questions } are supplied.
 */
export const getNotebookQuestionIds = (userData = {}, options = {}) => {
  const bookmarkedIds = Object.keys(userData.bookmarkedQuestions || {});
  const incorrectIds = Object.keys(userData.questionAttempts || {}).filter(
    (qid) => userData.questionAttempts[qid]?.isCorrect === false
  );
  const uniqueIds = Array.from(new Set([...bookmarkedIds, ...incorrectIds]));
  return filterQuestionIdsByExam(uniqueIds, options.questions, options.examId);
};

/**
 * Returns question IDs currently due for blind re-test.
 */
export const getDueMistakeIds = (userData = {}, todayStr = getTodayDateStr(), options = {}) => {
  const notebookIds = getNotebookQuestionIds(userData, options);
  const retests = userData.retestAttempts || {};
  return notebookIds.filter((qid) => isDueForReview(retests[qid], todayStr));
};

/**
 * Human-readable SRS stage & due badge metadata for UI display.
 */
export const getSrsBadgeInfo = (retestRecord, todayStr = getTodayDateStr()) => {
  if (!retestRecord) {
    return {
      label: 'Due Today • Stage 0',
      isMastered: false,
      isDue: true,
      tone: 'amber'
    };
  }

  if (retestRecord.status === 'mastered' || (retestRecord.srsStage ?? 0) >= 4) {
    return {
      label: `Mastered (${retestRecord.count || 1}x)`,
      isMastered: true,
      isDue: false,
      tone: 'emerald'
    };
  }

  const stage = retestRecord.srsStage ?? 0;
  const due = isDueForReview(retestRecord, todayStr);

  if (due) {
    return {
      label:
        stage === 0 && retestRecord.status === 'failed'
          ? `Reset Stage 0 • Due Today`
          : `Due Today • Stage ${stage}/3`,
      isMastered: false,
      isDue: true,
      tone: retestRecord.status === 'failed' ? 'rose' : 'amber'
    };
  }

  return {
    label: `Stage ${stage}/3 • Next ${retestRecord.nextReviewDate}`,
    isMastered: false,
    isDue: false,
    tone: 'indigo'
  };
};
