import React, { useMemo } from 'react';
import { CalendarDays } from 'lucide-react';
import { buildActivityHeatmapData } from '../../services/activityMetrics';

const LEVEL_CLASSES = [
  'bg-slate-100 dark:bg-slate-800/80 border-slate-200/70 dark:border-slate-700/60',
  'bg-indigo-200 dark:bg-indigo-900/70 border-indigo-300 dark:border-indigo-700',
  'bg-indigo-400 dark:bg-indigo-700 border-indigo-500 dark:border-indigo-600',
  'bg-indigo-600 dark:bg-indigo-500 border-indigo-700 dark:border-indigo-400',
  'bg-emerald-500 dark:bg-emerald-400 border-emerald-600 dark:border-emerald-300'
];

/**
 * GitHub-style trailing 16-week daily study consistency heatmap.
 */
export const ActivityHeatmapCard = ({ dailyLogs = {}, streakHistory = [], todayStr }) => {
  const heatmap = useMemo(
    () => buildActivityHeatmapData(dailyLogs, streakHistory, todayStr, 16),
    [dailyLogs, streakHistory, todayStr]
  );

  const totalHours = Math.round((heatmap.totalMinutes / 60) * 10) / 10;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Study Consistency Heatmap (Last {heatmap.totalDays} Days)
            </h2>
            <p className="text-xs text-slate-400">
              {heatmap.activeDays} active days • {heatmap.totalQuestions} questions • {totalHours}{' '}
              hrs logged
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
          <span>Less</span>
          {LEVEL_CLASSES.map((cls, idx) => (
            <span key={idx} className={`w-3 h-3 rounded-xs border ${cls}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex gap-1.5 sm:gap-2 min-w-max">
            {heatmap.columns.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-1.5 sm:gap-2">
                {week.map((cell) => (
                  <div
                    key={cell.date}
                    title={`${cell.date}: ${cell.questions} Qs, ${cell.minutes} mins`}
                    aria-label={`${cell.date}: ${cell.questions} questions, ${cell.minutes} minutes`}
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-xs border transition-transform hover:scale-110 ${
                      LEVEL_CLASSES[cell.level] || LEVEL_CLASSES[0]
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 lg:w-80 shrink-0">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Active Days
            </span>
            <span className="text-lg font-black text-slate-900 dark:text-white">
              {heatmap.activeDays}
              <span className="text-xs font-semibold text-slate-400">/{heatmap.totalDays}</span>
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              16w Volume
            </span>
            <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">
              {heatmap.totalQuestions}
              <span className="text-xs font-semibold text-slate-400"> Qs</span>
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Time Logged
            </span>
            <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
              {totalHours}
              <span className="text-xs font-semibold text-slate-400">h</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
