import React from 'react';
import { Calendar, Trash2, Pencil } from 'lucide-react';
import { SectionScoreCard } from './SectionScoreCard';

const SECTION_STYLE_PALETTE = [
  {
    bg: 'bg-purple-50/60 dark:bg-purple-950/30',
    border: 'border-purple-200 dark:border-purple-900/40',
    textTitle: 'text-purple-700 dark:text-purple-300',
    textScore: 'text-purple-900 dark:text-purple-200'
  },
  {
    bg: 'bg-emerald-50/60 dark:bg-emerald-950/30',
    border: 'border-emerald-200 dark:border-emerald-900/40',
    textTitle: 'text-emerald-700 dark:text-emerald-300',
    textScore: 'text-emerald-900 dark:text-emerald-200'
  },
  {
    bg: 'bg-blue-50/60 dark:bg-blue-950/30',
    border: 'border-blue-200 dark:border-blue-900/40',
    textTitle: 'text-blue-700 dark:text-blue-300',
    textScore: 'text-blue-900 dark:text-blue-200'
  }
];

/**
 * Report card for a single logged mock test across CAT, XAT, and GMAT Focus.
 */
export const MockReportCard = ({ mock, onEditMock, onDeleteMock }) => {
  const sectionEntries = Object.entries(mock.sections || {});
  const isScaled = mock.scoringType === 'scaled' || mock.examId === 'gmat';
  const unitLabel = isScaled ? 'pts' : 'Marks';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4 hover:border-indigo-300 dark:hover:border-indigo-800 transition">
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="min-w-12 h-10 px-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-black text-sm tabular-nums">
            {mock.totalScore}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {mock.name}
              </h3>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {mock.platform}
              </span>
              {mock.examId && (
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300">
                  {mock.examId}
                </span>
              )}
            </div>
            <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
              <Calendar className="w-3.5 h-3.5" />
              {mock.date} • {mock.percentileEstimate}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Overall Accuracy</span>
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
              {mock.accuracy}%
            </span>
          </div>
          {onEditMock && (
            <button
              type="button"
              onClick={() => onEditMock(mock)}
              title="Edit mock & update Untimed Capability autopsy"
              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-lg transition cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onDeleteMock(mock.id)}
            title="Delete mock test"
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Section Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {sectionEntries.map(([secKey, data], idx) => (
          <SectionScoreCard
            key={secKey}
            sectionKey={secKey}
            sectionName={secKey.toUpperCase()}
            data={data}
            isScaled={isScaled}
            styles={SECTION_STYLE_PALETTE[idx % SECTION_STYLE_PALETTE.length]}
          />
        ))}
      </div>

      {/* Capability Gap & Unattempted Penalty Footnote */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1 px-1 text-slate-500">
        <span>
          Untimed Capability:{' '}
          <strong className="text-slate-800 dark:text-slate-200">
            {mock.totalCapability} {unitLabel}
          </strong>
          {mock.unattemptedInfo?.penalty < 0 && (
            <span className="ml-2 text-rose-500 font-semibold">
              (Unattempted Penalty: {mock.unattemptedInfo.penalty})
            </span>
          )}
        </span>
        <span className="font-semibold text-amber-600 dark:text-amber-400">
          Panic Delta: -{mock.panicDelta} {unitLabel} lost to time pressure
        </span>
      </div>
    </div>
  );
};
