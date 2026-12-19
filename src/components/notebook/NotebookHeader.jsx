import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  RotateCcw,
  Clock,
  Sparkles,
  Loader2,
  CalendarPlus
} from 'lucide-react';
import { MISTAKE_REASONS } from './notebookConstants';

/**
 * Header banner for MistakeNotebook with SRS Due counter, .ics export, Start Drill CTA,
 * AI Mistake Pattern Coach trigger, and root-cause filter buttons.
 */
export const NotebookHeader = ({
  activeExamId = 'cat',
  examScope = 'active',
  onChangeExamScope,
  otherExamCount = 0,
  totalCount = 0,
  dueCount = 0,
  masteredCount = 0,
  activeReasonFilter,
  onSelectReasonFilter,
  onStartDrill,
  onExportCalendar,
  onDiagnosePatterns,
  isDiagnosing = false
}) => {
  const examCode = activeExamId.toUpperCase();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Bookmark className="w-5 h-5 text-amber-500 fill-amber-500" />
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              Mistake & Revision Notebook
            </h1>
          </div>
          <p className="text-xs text-slate-400">
            Spaced-repetition blind re-tests (3d → 7d → 21d) to turn recurring traps into true
            mastery.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {onChangeExamScope && (
            <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold">
              <button
                type="button"
                onClick={() => onChangeExamScope('active')}
                className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                  examScope === 'active'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {examCode} Only
              </button>
              <button
                type="button"
                onClick={() => onChangeExamScope('all')}
                className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                  examScope === 'all'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                All Exams
                {otherExamCount > 0 && examScope === 'active' ? ` (+${otherExamCount})` : ''}
              </button>
            </div>
          )}

          <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            {totalCount} Questions
          </span>

          {masteredCount > 0 && (
            <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{masteredCount} Mastered</span>
            </span>
          )}

          {onDiagnosePatterns && totalCount > 0 && (
            <button
              type="button"
              disabled={isDiagnosing}
              onClick={onDiagnosePatterns}
              className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition cursor-pointer"
            >
              {isDiagnosing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              )}
              <span>{isDiagnosing ? 'Diagnosing...' : 'Diagnose My Weaknesses'}</span>
            </button>
          )}

          {onExportCalendar && totalCount > 0 && (
            <button
              type="button"
              onClick={onExportCalendar}
              title="Download SRS re-test reminders as .ics calendar file"
              className="px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              <span>Export SRS .ics</span>
            </button>
          )}

          {totalCount > 0 && (
            <button
              type="button"
              onClick={onStartDrill}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Start Re-test Drill</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter by SRS Due Status & Root Cause */}
      <div className="flex items-center gap-2 pt-4 overflow-x-auto text-xs">
        <span className="text-slate-400 font-bold shrink-0">Filter:</span>
        <button
          type="button"
          onClick={() => onSelectReasonFilter('all')}
          className={`px-3 py-1 rounded-lg font-bold transition shrink-0 cursor-pointer ${
            activeReasonFilter === 'all'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          All Errors ({totalCount})
        </button>

        <button
          type="button"
          onClick={() => onSelectReasonFilter('due')}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border font-bold transition shrink-0 cursor-pointer ${
            activeReasonFilter === 'due'
              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
              : 'border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/50'
          }`}
        >
          <Clock className="w-3 h-3" />
          <span>Due Today ({dueCount})</span>
        </button>

        {MISTAKE_REASONS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => onSelectReasonFilter(r.label)}
            className={`px-2.5 py-1 rounded-lg border font-semibold shrink-0 transition cursor-pointer ${
              activeReasonFilter === r.label
                ? `${r.color} font-bold ring-2 ring-indigo-500/20`
                : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
};
