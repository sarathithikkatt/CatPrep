import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Table2 } from 'lucide-react';
import { MathText } from '../MathText';
import { QuestionDiagram } from './QuestionDiagram';
import { useMediaBlobUrl } from '../../hooks/useMediaBlobUrl';

/**
 * Split-pane practice workspace for linked RC passages and DILR sets.
 * Desktop: sticky scrollable passage/table/diagram on left, question stepper + card on right.
 * Mobile: collapsible "View Passage / Data" drawer at the top.
 */
export const SetSplitView = ({
  group,
  questions = [],
  activeQuestionId,
  userAttempts = {},
  onActivateQuestion,
  renderQuestionCard
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const mediaUrl = useMediaBlobUrl(group?.mediaBlobId);

  if (!group || questions.length === 0) return null;

  const matchedIndex = questions.findIndex((q) => q.id === activeQuestionId);
  const activeIdx = matchedIndex >= 0 ? matchedIndex : 0;
  const activeQuestion = questions[activeIdx];
  const isDILR =
    group.sectionId === 'dilr' || group.sectionId === 'xat-qadi' || group.sectionId === 'gmat-di';

  const handleStep = (nextIndex) => {
    const target = questions[nextIndex];
    if (target && onActivateQuestion) {
      onActivateQuestion(target.id);
    }
  };

  const passageBody = (
    <div className="space-y-4">
      {group.passageMarkdown && (
        <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed space-y-2">
          <MathText text={group.passageMarkdown} />
        </div>
      )}

      {group.tableData && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold">
              <tr>
                {group.tableData.headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="px-3 py-2 border-b border-slate-200 dark:border-slate-700"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {group.tableData.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={
                    rIdx === group.tableData.rows.length - 1
                      ? 'bg-indigo-50/50 dark:bg-indigo-950/30 font-bold'
                      : 'bg-white dark:bg-slate-900'
                  }
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 tabular-nums ${
                        cIdx === 0
                          ? 'font-bold text-slate-800 dark:text-slate-200'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {mediaUrl && (
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
          <img
            src={mediaUrl}
            alt={group.title}
            className="w-full h-auto object-contain bg-slate-50 dark:bg-slate-800"
          />
        </div>
      )}

      {group.diagram && <QuestionDiagram diagram={group.diagram} />}
    </div>
  );

  return (
    <div className="space-y-3">
      {/* Mobile Collapsible Passage / Data Drawer */}
      <div className="md:hidden bg-white dark:bg-slate-900 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen((prev) => !prev)}
          className="w-full px-4 py-3 flex items-center justify-between text-left bg-indigo-50/60 dark:bg-indigo-950/40 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            {isDILR ? (
              <Table2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            )}
            <div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                {mobileDrawerOpen ? 'Hide Passage / Data' : 'View Passage / Data'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate block max-w-[230px]">
                {group.title}
              </span>
            </div>
          </div>
          {mobileDrawerOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>

        {mobileDrawerOpen && (
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 max-h-[60vh] overflow-y-auto">
            {passageBody}
          </div>
        )}
      </div>

      {/* Desktop Split-Pane Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Sticky Scrollable Left Pane (Desktop/Tablet) */}
        <div className="hidden md:block md:col-span-6 lg:col-span-6 md:sticky md:top-24 md:max-h-[calc(100vh-8rem)] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span
                className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                  isDILR
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                }`}
              >
                {isDILR ? 'DILR Set' : 'RC Passage'}
              </span>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {group.title}
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-400 shrink-0">{questions.length} Qs</span>
          </div>

          {passageBody}
        </div>

        {/* Right Pane: Linked Question Stepper + Active QuestionCard */}
        <div className="md:col-span-6 lg:col-span-6 space-y-4">
          {/* Set Question Stepper */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-2 flex-wrap shadow-sm">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-bold text-slate-400 mr-1">Set Questions:</span>
              {questions.map((q, idx) => {
                const attempt = userAttempts[q.id];
                const isSelected = idx === activeIdx;
                let pillStyle =
                  'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';

                if (isSelected) {
                  pillStyle = 'bg-indigo-600 text-white shadow-sm';
                } else if (attempt?.isCorrect === true) {
                  pillStyle =
                    'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800';
                } else if (attempt?.isCorrect === false) {
                  pillStyle =
                    'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-300 dark:border-rose-800';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleStep(idx)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer ${pillStyle}`}
                  >
                    Q{idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500 mr-1">
                Q{activeIdx + 1} / {questions.length}
              </span>
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => handleStep(activeIdx - 1)}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                title="Previous set question"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={activeIdx >= questions.length - 1}
                onClick={() => handleStep(activeIdx + 1)}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                title="Next set question"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Active Question Card */}
          {renderQuestionCard(activeQuestion, activeIdx)}
        </div>
      </div>
    </div>
  );
};
