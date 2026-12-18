import React, { useMemo } from 'react';
import { Timer, CheckCircle2, XCircle } from 'lucide-react';
import { formatDuration, getTriageMeta } from '../../hooks/useQuestionTimer';

/**
 * Surfaces average time per section (Correct vs. Incorrect) on DashboardTracker
 * along with ABC triage pacing color indicators.
 */
export const SectionTimingCard = ({ currentExam, questionAttempts = {}, allQuestions = [] }) => {
  const sectionStats = useMemo(() => {
    const questionLookup = new Map(allQuestions.map((q) => [q.id, q]));

    return currentExam.sections.map((sec) => {
      let correctSum = 0;
      let correctCount = 0;
      let incorrectSum = 0;
      let incorrectCount = 0;

      for (const [qid, attempt] of Object.entries(questionAttempts)) {
        const q = questionLookup.get(qid);
        if (!q || q.sectionId !== sec.id) continue;
        if (q.examId && q.examId !== currentExam.id) continue;
        const secVal = Number(attempt?.timeSpentSec || 0);
        if (secVal <= 0) continue;

        if (attempt.isCorrect) {
          correctSum += secVal;
          correctCount += 1;
        } else {
          incorrectSum += secVal;
          incorrectCount += 1;
        }
      }

      const avgCorrect = correctCount > 0 ? Math.round(correctSum / correctCount) : null;
      const avgIncorrect = incorrectCount > 0 ? Math.round(incorrectSum / incorrectCount) : null;

      return {
        id: sec.id,
        shortName: sec.shortName,
        name: sec.name,
        avgCorrect,
        correctCount,
        avgIncorrect,
        incorrectCount
      };
    });
  }, [currentExam, questionAttempts, allQuestions]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <Timer className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Section Pacing & ABC Triage Telemetry
            </h2>
            <p className="text-xs text-slate-400">
              Average time per question (Correct vs. Incorrect) • &lt;90s A-List • 90–150s B-List •
              &gt;150s Skip Alert
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {sectionStats.map((stat) => {
          const correctTriage = stat.avgCorrect !== null ? getTriageMeta(stat.avgCorrect) : null;
          const incorrectTriage =
            stat.avgIncorrect !== null ? getTriageMeta(stat.avgIncorrect) : null;

          return (
            <div
              key={stat.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-800 dark:text-slate-100">
                  {stat.shortName}
                </span>
                <span className="text-[11px] text-slate-400">
                  {stat.correctCount + stat.incorrectCount} timed
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Correct
                </span>
                {stat.avgCorrect !== null ? (
                  <span
                    className={`px-2 py-0.5 rounded-md border text-[11px] font-extrabold tabular-nums ${correctTriage.colorClass}`}
                  >
                    {formatDuration(stat.avgCorrect)}
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400 font-semibold">—</span>
                )}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-semibold">
                  <XCircle className="w-3.5 h-3.5" />
                  Incorrect
                </span>
                {stat.avgIncorrect !== null ? (
                  <span
                    className={`px-2 py-0.5 rounded-md border text-[11px] font-extrabold tabular-nums ${incorrectTriage.colorClass}`}
                  >
                    {formatDuration(stat.avgIncorrect)}
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400 font-semibold">—</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
