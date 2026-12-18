import React from 'react';
import { Search, Layers } from 'lucide-react';

/**
 * Top header of SyllabusManager with 5-Min Flashcards launcher and search bar.
 */
export const SyllabusHeader = ({ examName, searchQuery, onSearchChange, onOpenFlashcards }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-xl font-black text-slate-900 dark:text-white">
          {examName} Syllabus & Topic Planner
        </h1>
        <p className="text-xs text-slate-400">
          Structured topic breakdown, historical question weightage & mastery tracking
        </p>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
        {onOpenFlashcards && (
          <button
            type="button"
            onClick={onOpenFlashcards}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer shrink-0"
          >
            <Layers className="w-4 h-4" />
            <span>5-Min Flashcards</span>
          </button>
        )}

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search topics or concepts..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>
      </div>
    </div>
  );
};
