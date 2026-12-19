/**
 * Helper returning label and Tailwind classes for topic mastery statuses.
 */
export const getTopicStatusBadge = (status) => {
  switch (status) {
    case 'completed':
      return {
        label: 'Mastered',
        className:
          'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
      };
    case 'in_progress':
      return {
        label: 'In Progress',
        className:
          'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800'
      };
    case 'revision':
      return {
        label: 'Revision Due',
        className:
          'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800'
      };
    default:
      return {
        label: 'Not Started',
        className:
          'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
      };
  }
};

/**
 * Computes per-topic accuracy and average solve time across an exam's syllabus topics.
 */
export const computeTopicPerformanceRows = (
  examConfig,
  allQuestions = [],
  questionAttempts = {}
) => {
  if (!examConfig) return [];
  const examId = examConfig.id || 'cat';
  const topicStats = new Map();

  for (const q of allQuestions) {
    if (q.examId && q.examId !== examId) continue;
    const attempt = questionAttempts?.[q.id];
    if (!attempt || !q.topicId) continue;

    const current = topicStats.get(q.topicId) || {
      attempted: 0,
      correct: 0,
      totalSec: 0,
      timedCount: 0
    };
    current.attempted += 1;
    if (attempt.isCorrect) current.correct += 1;
    if (attempt.timeSpentSec > 0) {
      current.totalSec += attempt.timeSpentSec;
      current.timedCount += 1;
    }
    topicStats.set(q.topicId, current);
  }

  const rows = [];
  for (const sec of examConfig.sections || []) {
    for (const mod of sec.modules || []) {
      for (const top of mod.topics || []) {
        const st = topicStats.get(top.id);
        if (!st || st.attempted === 0) continue;
        const accuracy = Math.round((st.correct / st.attempted) * 100);
        const avgTimeSec = st.timedCount > 0 ? Math.round(st.totalSec / st.timedCount) : 0;
        rows.push({
          topicId: top.id,
          topicTitle: top.title,
          sectionId: sec.id,
          sectionShortName: sec.shortName,
          attempted: st.attempted,
          correct: st.correct,
          accuracy,
          avgTimeSec
        });
      }
    }
  }

  return rows.sort((a, b) => a.accuracy - b.accuracy || b.attempted - a.attempted);
};
