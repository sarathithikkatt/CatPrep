import React from 'react';
import { Plus, RotateCcw, Calculator, Timer } from 'lucide-react';

/**
 * Filter header for QuestionPractice with exam title, Calculator toggle, Mini-Mock launch,
 * Add Question button, and 5-filter control grid.
 */
export const PracticeFiltersHeader = ({
  currentExam,
  selectedSection,
  onSelectSection,
  selectedTopic = 'all',
  onSelectTopic,
  availableTopics = [],
  selectedDifficulty,
  onSelectDifficulty,
  statusFilter,
  onSelectStatus,
  selectedYear,
  onSelectYear,
  availableYears = ['2026', '2025', '2024', '2023', '2022', '2021', '2020'],
  onResetFilters,
  onOpenAddModal,
  isCalculatorOpen,
  onToggleCalculator,
  onOpenTimedDrill
}) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white">
            {currentExam.name} Practice & Solutions
          </h1>
          <p className="text-xs text-slate-400">
            Split-pane RC/DILR sets, ABC triage stopwatch, mouse-only CAT calculator & 4-tier
            solutions
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {onToggleCalculator && (
            <button
              type="button"
              onClick={onToggleCalculator}
              title="Toggle Mouse-Only CAT Calculator"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border font-bold text-xs transition cursor-pointer ${
                isCalculatorOpen
                  ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Calculator</span>
            </button>
          )}

          {onOpenTimedDrill && (
            <button
              type="button"
              onClick={onOpenTimedDrill}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition cursor-pointer"
            >
              <Timer className="w-4 h-4" />
              <span>Timed Mini-Mock</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom / Screenshot</span>
          </button>
        </div>
      </div>

      {/* Filter Controls Row (keep Section/Difficulty/Status/Year as first 4 selects for keyboard/E2E stability) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
        {/* Section Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Section
          </label>
          <select
            value={selectedSection}
            onChange={(e) => onSelectSection(e.target.value)}
            className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="all">All Sections</option>
            {currentExam.sections.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Difficulty
          </label>
          <select
            value={selectedDifficulty}
            onChange={(e) => onSelectDifficulty(e.target.value)}
            className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="challenging">Challenging</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Attempt Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => onSelectStatus(e.target.value)}
            className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="all">All Questions</option>
            <option value="unattempted">Unattempted</option>
            <option value="correct">Solved Correct</option>
            <option value="incorrect">Solved Incorrect</option>
            <option value="bookmarked">Bookmarked</option>
          </select>
        </div>

        {/* Year Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Year
          </label>
          <select
            value={selectedYear}
            onChange={(e) => onSelectYear(e.target.value)}
            className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="all">All Years</option>
            {availableYears.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        {/* Topic Filter */}
        {onSelectTopic && (
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Topic
            </label>
            <select
              value={selectedTopic}
              onChange={(e) => onSelectTopic(e.target.value)}
              className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="all">All Topics</option>
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Reset Filters */}
        <div className="flex items-end">
          <button
            type="button"
            onClick={onResetFilters}
            className="w-full py-1.5 px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
