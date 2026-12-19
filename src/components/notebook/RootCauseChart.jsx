import React, { useMemo } from 'react';
import { BarChart3 } from 'lucide-react';
import { MISTAKE_REASONS } from './notebookConstants';

const SEGMENT_COLORS = {
  concept: 'bg-purple-500 hover:bg-purple-600',
  calc: 'bg-rose-500 hover:bg-rose-600',
  misread: 'bg-amber-500 hover:bg-amber-600',
  formula: 'bg-blue-500 hover:bg-blue-600',
  panic: 'bg-slate-600 hover:bg-slate-700',
  general: 'bg-indigo-400 hover:bg-indigo-500'
};

/**
 * Interactive horizontal stacked bar visualizing root-cause distribution in MistakeNotebook.
 * Clicking a segment or legend chip toggles filtering to that root cause.
 */
export const RootCauseChart = ({
  questions = [],
  bookmarkedQuestions = {},
  activeReasonFilter,
  onSelectReasonFilter
}) => {
  const { breakdown, total } = useMemo(() => {
    const counts = new Map();
    for (const r of MISTAKE_REASONS) {
      counts.set(r.label, { id: r.id, label: r.label, count: 0 });
    }
    counts.set('General Review', { id: 'general', label: 'General Review', count: 0 });

    for (const q of questions) {
      const reason = bookmarkedQuestions?.[q.id]?.reason || 'General Review';
      if (counts.has(reason)) {
        counts.get(reason).count += 1;
      } else {
        counts.get('General Review').count += 1;
      }
    }

    const list = Array.from(counts.values()).filter((item) => item.count > 0);
    return { breakdown: list, total: questions.length };
  }, [questions, bookmarkedQuestions]);

  if (total === 0) return null;

  const handleToggle = (label) => {
    onSelectReasonFilter(activeReasonFilter === label ? 'all' : label);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Root-Cause Error Distribution
          </h2>
        </div>
        <span className="text-[11px] text-slate-400 font-medium">
          Click any bar segment to filter mistakes
        </span>
      </div>

      {/* Horizontal Stacked Bar */}
      <div className="h-4 w-full rounded-full overflow-hidden flex bg-slate-100 dark:bg-slate-800">
        {breakdown.map((item) => {
          const pct = (item.count / total) * 100;
          const isSelected = activeReasonFilter === item.label;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleToggle(item.label)}
              style={{ width: `${pct}%` }}
              title={`${item.label}: ${item.count} (${Math.round(pct)}%)`}
              className={`h-full transition-all cursor-pointer ${SEGMENT_COLORS[item.id] || 'bg-slate-400'} ${
                activeReasonFilter !== 'all' && !isSelected ? 'opacity-35' : 'opacity-100'
              }`}
            />
          );
        })}
      </div>

      {/* Interactive Legend Chips */}
      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        {breakdown.map((item) => {
          const pct = Math.round((item.count / total) * 100);
          const isSelected = activeReasonFilter === item.label;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleToggle(item.label)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-200 font-bold'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${SEGMENT_COLORS[item.id] || 'bg-slate-400'}`}
              />
              <span>{item.label}</span>
              <span className="font-extrabold tabular-nums">
                {item.count} ({pct}%)
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
