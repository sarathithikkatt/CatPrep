import React from 'react';
import { ChevronDown } from 'lucide-react';
import { EXAMS_CONFIG } from '../../data/examsData';

/**
 * Dropdown switcher for selecting the active target exam (CAT, XAT, GMAT, etc.).
 */
export const ExamSelector = ({ activeExamId, onSelectExam }) => {
  return (
    <div className="relative group min-w-0">
      <label className="hidden sm:block text-[10px] font-semibold uppercase tracking-wider text-slate-400 -mb-0.5">
        Active Target
      </label>
      <div className="relative inline-flex items-center">
        <select
          aria-label="Active Target Exam"
          value={activeExamId}
          onChange={(e) => onSelectExam(e.target.value)}
          className="appearance-none pl-1.5 sm:pl-2.5 pr-5 sm:pr-8 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs sm:text-sm w-[64px] sm:w-auto sm:max-w-none truncate cursor-pointer border border-transparent focus:border-indigo-500 focus:outline-none transition-all"
        >
          {EXAMS_CONFIG.map((exam) => (
            <option key={exam.id} value={exam.id}>
              {exam.name}
            </option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 absolute right-1.5 sm:right-2 pointer-events-none" />
      </div>
    </div>
  );
};
