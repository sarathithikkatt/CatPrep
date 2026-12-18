import React from 'react';
import { Bookmark, Clock } from 'lucide-react';
import { MathText } from '../MathText';
import { QuestionOptions } from './QuestionOptions';
import { QuestionTitaInput } from './QuestionTitaInput';
import { QuestionActionFooter } from './QuestionActionFooter';
import { SolutionDrawer } from './SolutionDrawer';
import { useQuestionTimer } from '../../hooks/useQuestionTimer';
import { useMediaBlobUrl } from '../../hooks/useMediaBlobUrl';

/**
 * QuestionCard component representing a full practice item with screenshot/WebP diagram,
 * live ABC triage stopwatch, KaTeX question text, interactive MCQ/TITA, and 4-tier solution drawer.
 */
export const QuestionCard = ({
  question,
  index,
  isActive = false,
  isSubmitted,
  isCorrect,
  currentAnswer,
  savedTimeSpentSec = 0,
  isBookmarked,
  isSolutionOpen = true,
  currentSolutionTab = 'step',
  onActivate,
  onSelectOption,
  onInputTita,
  onSubmitAnswer,
  onRetestQuestion,
  onToggleBookmark,
  onToggleSolution,
  onSelectSolutionTab
}) => {
  const qid = question.id;
  const examLabel = question.examId ? question.examId.toUpperCase() : 'CAT';
  const hasAnswer = currentAnswer !== undefined && currentAnswer !== '';

  const mediaUrl = useMediaBlobUrl(question.mediaBlobId);
  const displayImageUrl = mediaUrl || question.imageBase64 || question.imageUrl || '';

  const { elapsedSec, formattedTime, triage, resetTimer } = useQuestionTimer({
    questionId: qid,
    isSubmitted,
    isActive,
    initialElapsedSec: savedTimeSpentSec
  });

  const handleRetestClick = () => {
    resetTimer();
    onRetestQuestion(qid);
  };

  return (
    <div
      id={`question-card-${qid}`}
      onClick={() => onActivate && onActivate(qid)}
      className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all shadow-sm ${
        isSubmitted
          ? isCorrect
            ? 'border-emerald-300 dark:border-emerald-800/80'
            : 'border-rose-300 dark:border-rose-800/80'
          : isActive
            ? 'border-indigo-400 dark:border-indigo-600 ring-2 ring-indigo-500/15'
            : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      {/* Question Header: Badges, ABC Timer Pill & Bookmark */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900">
            Q{index + 1}
          </span>
          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            {examLabel} {question.year} • {question.slot}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {question.topicName}
          </span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            {question.difficulty}
          </span>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
              question.type === 'TITA'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'text-slate-500 bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {question.type === 'TITA'
              ? 'TITA (0 Negative Marks)'
              : question.options?.length === 5
                ? 'MCQ • 5 Options'
                : 'MCQ (+3 / -1)'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Live Per-Question ABC Triage Stopwatch Pill */}
          <div
            title={`${triage.label} • <90s Green, 90-150s Amber, >150s Red`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-extrabold tabular-nums ${triage.colorClass}`}
          >
            <span
              className={`w-2 h-2 rounded-full ${triage.dotClass} ${
                isActive && !isSubmitted ? 'animate-pulse' : ''
              }`}
            />
            <Clock className="w-3.5 h-3.5" />
            <span>{formattedTime}</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(qid);
            }}
            title={isBookmarked ? 'Remove from Mistake Notebook (B)' : 'Save to Mistake Notebook (B)'}
            className={`p-1.5 rounded-lg border transition cursor-pointer ${
              isBookmarked
                ? 'bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-400'
                : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Question Statement & Diagram/Screenshot */}
      <div className="p-6">
        {displayImageUrl && (
          <div className="mb-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 max-w-xl">
            <img
              src={displayImageUrl}
              alt="Question Diagram"
              className="w-full h-auto object-contain bg-slate-50 dark:bg-slate-800 cursor-pointer hover:opacity-95 transition"
              onClick={(e) => {
                e.stopPropagation();
                window.open(displayImageUrl, '_blank');
              }}
            />
            <div className="p-1.5 bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-500 text-center font-semibold">
              {mediaUrl ? 'Cropped WebP Diagram (IndexedDB)' : 'Screenshot attached'} • Click to view full image
            </div>
          </div>
        )}

        <div className="text-sm sm:text-base text-slate-800 dark:text-slate-100 font-medium leading-relaxed mb-6">
          <MathText text={question.question} />
        </div>

        {/* Options / Input */}
        {question.type === 'MCQ' ? (
          <QuestionOptions
            options={question.options}
            correctAnswer={question.correctAnswer}
            currentAnswer={currentAnswer}
            isSubmitted={isSubmitted}
            onSelectOption={(optIdx) => onSelectOption(qid, optIdx)}
          />
        ) : (
          <QuestionTitaInput
            currentAnswer={currentAnswer}
            isSubmitted={isSubmitted}
            onChangeAnswer={(val) => onInputTita(qid, val)}
          />
        )}

        {/* Action Buttons: Submit / Review / Solution Toggle */}
        <QuestionActionFooter
          isSubmitted={isSubmitted}
          isCorrect={isCorrect}
          questionType={question.type}
          hasAnswer={hasAnswer}
          hasSolution={Boolean(question.solution)}
          isSolutionOpen={isSolutionOpen}
          onToggleSolution={() => onToggleSolution && onToggleSolution(qid)}
          onSubmit={() => onSubmitAnswer(question, elapsedSec)}
          onRetest={handleRetestClick}
        />
      </div>

      {/* 4-Tier Solution Drawer */}
      {isSubmitted && isSolutionOpen && question.solution && (
        <SolutionDrawer
          solution={question.solution}
          currentTab={currentSolutionTab}
          onSelectTab={(tab) => onSelectSolutionTab(qid, tab)}
        />
      )}
    </div>
  );
};
