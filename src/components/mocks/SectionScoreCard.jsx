import React from 'react';

/**
 * Section result card showing sectional net marks/scaled score, accuracy, correct and incorrect stats.
 */
export const SectionScoreCard = ({ sectionName, data = {}, styles, isScaled = false }) => {
  return (
    <div className={`p-3.5 rounded-xl border ${styles.bg} ${styles.border}`}>
      <div className="flex items-center justify-between mb-1">
        <span className={`text-xs font-bold ${styles.textTitle}`}>{sectionName} Section</span>
        <span className={`text-sm font-black ${styles.textScore}`}>
          {data.score ?? 0} {isScaled ? '/ 90' : 'Marks'}
        </span>
      </div>
      <div className="text-[11px] text-slate-500 dark:text-slate-400">
        {data.correct ?? 0} Correct • {data.incorrectMcq ?? 0} Wrong • {data.attempted ?? 0}/
        {data.total ?? 0} Att.
      </div>
    </div>
  );
};
