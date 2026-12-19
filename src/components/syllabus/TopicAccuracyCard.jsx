import React, { useMemo, useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { computeTopicPerformanceRows } from './syllabusHelpers';
import { formatDuration } from '../../hooks/useQuestionTimer';

/**
 * Per-topic accuracy & average time telemetry matrix inside SyllabusManager.
 */
export const TopicAccuracyCard = ({
  currentExam,
  allQuestions = [],
  questionAttempts = {},
  onPracticeTopic
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const rows = useMemo(
    () => computeTopicPerformanceRows(currentExam, allQuestions, questionAttempts),
    [currentExam, allQuestions, questionAttempts]
  );

  if (rows.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-sm font-black text-slate-900 dark:text-white">
              Topic Accuracy & Pacing Matrix ({rows.length} Practiced Topics)
            </h2>
            <p className="text-[11px] text-slate-400">
              Sorted weakest-accuracy first so low-accuracy high-ROI topics surface immediately
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-slate-100 dark:border-slate-800 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 font-bold">
              <tr>
                <th className="px-3 sm:px-5 py-2 sm:py-2.5">Topic</th>
                <th className="px-2 sm:px-3 py-2 sm:py-2.5">Section</th>
                <th className="px-2 sm:px-3 py-2 sm:py-2.5">Solved</th>
                <th className="px-2 sm:px-3 py-2 sm:py-2.5">Accuracy</th>
                <th className="px-2 sm:px-3 py-2 sm:py-2.5 whitespace-nowrap">Avg Time</th>
                <th className="px-3 sm:px-5 py-2 sm:py-2.5 text-right">Drill</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((row) => (
                <tr key={row.topicId} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="px-3 sm:px-5 py-2 sm:py-2.5 font-bold text-slate-800 dark:text-slate-200">
                    {row.topicTitle}
                  </td>
                  <td className="px-2 sm:px-3 py-2 sm:py-2.5">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-bold text-[10px] text-slate-600 dark:text-slate-300">
                      {row.sectionShortName}
                    </span>
                  </td>
                  <td className="px-2 sm:px-3 py-2 sm:py-2.5 tabular-nums text-slate-600 dark:text-slate-300">
                    {row.correct}/{row.attempted}
                  </td>
                  <td className="px-2 sm:px-3 py-2 sm:py-2.5">
                    <span
                      className={`font-black tabular-nums ${
                        row.accuracy >= 75
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : row.accuracy >= 50
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {row.accuracy}%
                    </span>
                  </td>
                  <td className="px-2 sm:px-3 py-2 sm:py-2.5 tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {row.avgTimeSec > 0 ? formatDuration(row.avgTimeSec) : '—'}
                  </td>
                  <td className="px-3 sm:px-5 py-2 sm:py-2.5 text-right">
                    {onPracticeTopic && (
                      <button
                        type="button"
                        onClick={() => onPracticeTopic(row.topicId)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        <span>Practice</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
