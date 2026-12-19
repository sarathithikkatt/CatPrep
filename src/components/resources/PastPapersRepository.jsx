import React from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { RESOURCES_BY_EXAM } from './resourcesData';

/**
 * Curated authentic past paper repositories with direct links across CAT, XAT, and GMAT Focus.
 */
export const PastPapersRepository = ({ selectedExam = 'cat' }) => {
  const data = RESOURCES_BY_EXAM[selectedExam] || RESOURCES_BY_EXAM.cat;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-blue-600" />
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Authentic Previous Year Papers & Official Mocks
        </h3>
      </div>
      <p className="text-xs text-slate-400">{data.papersSubtitle}</p>

      <div className="space-y-3">
        {data.repositories.map((repo, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
                {repo.title}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${repo.badgeClass}`}>
                {repo.badge}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mb-2 leading-relaxed">{repo.description}</p>
            <a
              href={repo.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <span>{repo.linkLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
