import React from 'react';
import { Video } from 'lucide-react';
import { RESOURCES_BY_EXAM } from './resourcesData';

/**
 * High-yield free video channel recommendations across CAT, XAT, and GMAT Focus.
 */
export const VideoMasterclassesList = ({ selectedExam = 'cat' }) => {
  const data = RESOURCES_BY_EXAM[selectedExam] || RESOURCES_BY_EXAM.cat;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <Video className="w-5 h-5 text-red-600" />
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Recommended Free Video Playlists
        </h3>
      </div>
      <p className="text-xs text-slate-400">{data.mentorsSubtitle}</p>

      <div className="space-y-3">
        {data.mentors.map((mentor, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
                {mentor.name}
              </span>
              <span className={`text-[10px] font-bold ${mentor.specialtyClass}`}>
                {mentor.specialty}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">{mentor.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
