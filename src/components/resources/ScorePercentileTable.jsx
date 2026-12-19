import React from 'react';
import { Award } from 'lucide-react';
import { RESOURCES_BY_EXAM } from './resourcesData';

/**
 * Historical score vs percentile benchmarks table across CAT, XAT, and GMAT Focus.
 */
export const ScorePercentileTable = ({ selectedExam = 'cat' }) => {
  const data = RESOURCES_BY_EXAM[selectedExam] || RESOURCES_BY_EXAM.cat;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-base font-bold text-slate-900 dark:text-white">{data.tableTitle}</h2>
      </div>
      <p className="text-xs text-slate-400 mb-4">{data.tableDescription}</p>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300">
              {data.columns.map((col, idx) => (
                <th key={idx} className="p-3 font-bold">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
            {data.rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                <td className={`p-3 ${row.percentileColor}`}>{row.percentile}</td>
                <td className="p-3 font-black text-slate-900 dark:text-white">
                  {row.overallMarks}
                </td>
                <td className="p-3 font-bold">{row.netQs}</td>
                <td className="p-3">{row.sec1}</td>
                <td className="p-3">{row.sec2}</td>
                <td className="p-3">{row.sec3}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
