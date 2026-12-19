import React from 'react';
import { RESOURCES_BY_EXAM } from './resourcesData';

/**
 * Header banner for Resources Guide with CAT / XAT / GMAT Focus switcher tabs.
 */
export const ResourcesHeader = ({ selectedExam = 'cat', onSelectExam }) => {
  const data = RESOURCES_BY_EXAM[selectedExam] || RESOURCES_BY_EXAM.cat;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-black text-slate-900 dark:text-white mb-1">
          {data.headerTitle}
        </h1>
        <p className="text-xs text-slate-400">{data.headerSubtitle}</p>
      </div>

      {onSelectExam && (
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold shrink-0 self-start sm:self-auto">
          {Object.values(RESOURCES_BY_EXAM).map((exam) => (
            <button
              key={exam.id}
              type="button"
              onClick={() => onSelectExam(exam.id)}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                selectedExam === exam.id
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {exam.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
