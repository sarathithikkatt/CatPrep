import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Sparkles, AlertTriangle, Target } from 'lucide-react';
import { QUESTIONS_BANK } from '../data/questionsData';
import {
  calculateNextSrsState,
  isDueForReview,
  getTodayDateStr,
  getNotebookQuestionIds
} from '../services/srsScheduler';
import { diagnoseMistakePatterns, getGeminiApiKey } from '../utils/gemini';
import {
  buildSrsReviewEvents,
  downloadIcsFile,
  generateIcsCalendarContent
} from '../utils/icsExport';
import { isAnswerCorrect } from './practice/simulatorHelpers';
import { useFeedback } from '../context/feedbackContextObject';
import { EmptyState } from './common/EmptyState';
import { Modal } from './common/Modal';
import { NotebookHeader } from './notebook/NotebookHeader';
import { RootCauseChart } from './notebook/RootCauseChart';
import { NotebookQuestionCard } from './notebook/NotebookQuestionCard';

/**
 * MistakeNotebook Page:
 * Error notebook with SRS blind re-test scheduling (3d -> 7d -> 21d),
 * interactive root-cause distribution chart, AI Mistake Pattern Coach, and blind re-test mode.
 */
export const MistakeNotebook = ({
  activeExamId = 'cat',
  userData,
  onUpdateUserData,
  onNavigateToPractice,
  onRetestInPractice,
  onOpenSettings,
  initialFilter = null,
  initialExamScope = null,
  onClearInitialFilter
}) => {
  const { toast } = useFeedback();
  const [activeReasonFilter, setActiveReasonFilter] = useState(initialFilter || 'all');
  const [examScope, setExamScope] = useState(initialExamScope || 'active');
  const [editingNotesId, setEditingNotesId] = useState(null);
  const [tempNotes, setTempNotes] = useState('');

  // Re-test state per question
  const [activeRetestId, setActiveRetestId] = useState(null);
  const [retestAnswers, setRetestAnswers] = useState({});
  const [retestSubmissions, setRetestSubmissions] = useState({});
  const [activeSolutionTab, setActiveSolutionTab] = useState({});

  // AI Mistake Pattern Coach state
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [coachModalOpen, setCoachModalOpen] = useState(false);
  const [coachingPlan, setCoachingPlan] = useState(null);
  const [coachError, setCoachError] = useState(null);

  const [prevInitialFilter, setPrevInitialFilter] = useState(initialFilter);
  if (prevInitialFilter !== initialFilter) {
    setPrevInitialFilter(initialFilter);
    if (initialFilter) {
      setActiveReasonFilter(initialFilter);
    }
  }

  const [prevInitialScope, setPrevInitialScope] = useState(initialExamScope);
  if (prevInitialScope !== initialExamScope) {
    setPrevInitialScope(initialExamScope);
    if (initialExamScope) {
      setExamScope(initialExamScope);
    }
  }

  useEffect(() => {
    if ((initialFilter || initialExamScope) && onClearInitialFilter) {
      onClearInitialFilter();
    }
  }, [initialFilter, initialExamScope, onClearInitialFilter]);

  const allQuestions = useMemo(
    () => [...QUESTIONS_BANK, ...(userData.customQuestions || [])],
    [userData.customQuestions]
  );

  const allUnionIds = useMemo(() => getNotebookQuestionIds(userData), [userData]);
  const scopedIds = useMemo(
    () =>
      examScope === 'active'
        ? getNotebookQuestionIds(userData, { examId: activeExamId, questions: allQuestions })
        : allUnionIds,
    [examScope, userData, activeExamId, allQuestions, allUnionIds]
  );
  const activeOnlyIds = useMemo(
    () => getNotebookQuestionIds(userData, { examId: activeExamId, questions: allQuestions }),
    [userData, activeExamId, allQuestions]
  );
  const otherExamCount = useMemo(
    () =>
      allQuestions.filter((q) => allUnionIds.includes(q.id) && !activeOnlyIds.includes(q.id))
        .length,
    [allQuestions, allUnionIds, activeOnlyIds]
  );

  const notebookQuestions = useMemo(
    () => allQuestions.filter((q) => scopedIds.includes(q.id)),
    [allQuestions, scopedIds]
  );

  const [todayStr] = useState(() => getTodayDateStr());
  const dueQuestions = useMemo(() => {
    const retests = userData.retestAttempts || {};
    return notebookQuestions.filter((q) => isDueForReview(retests[q.id], todayStr));
  }, [notebookQuestions, userData.retestAttempts, todayStr]);
  const retestAttempts = userData.retestAttempts || {};

  // Save reason tag
  const handleUpdateReason = (qid, reason) => {
    const existing = userData.bookmarkedQuestions?.[qid] || {
      date: new Date().toISOString(),
      reason: 'General Review',
      notes: ''
    };
    onUpdateUserData({
      ...userData,
      bookmarkedQuestions: {
        ...userData.bookmarkedQuestions,
        [qid]: {
          ...existing,
          reason
        }
      }
    });
  };

  // Save personal notes
  const handleSaveNotes = (qid) => {
    const existing = userData.bookmarkedQuestions?.[qid] || {
      date: new Date().toISOString(),
      reason: 'General Review',
      notes: ''
    };
    onUpdateUserData({
      ...userData,
      bookmarkedQuestions: {
        ...userData.bookmarkedQuestions,
        [qid]: {
          ...existing,
          notes: tempNotes
        }
      }
    });
    setEditingNotesId(null);
  };

  // Remove question from mistake notebook
  const handleRemove = (qid) => {
    const updatedBookmarks = { ...userData.bookmarkedQuestions };
    delete updatedBookmarks[qid];

    const updatedAttempts = { ...userData.questionAttempts };
    if (updatedAttempts[qid]) {
      updatedAttempts[qid] = {
        ...updatedAttempts[qid],
        isCorrect: true
      };
    }

    onUpdateUserData({
      ...userData,
      bookmarkedQuestions: updatedBookmarks,
      questionAttempts: updatedAttempts
    });

    if (activeRetestId === qid) {
      setActiveRetestId(null);
    }
  };

  const handleSaveAsFlashcard = (question) => {
    const existing = userData.customFlashcards || [];
    const alreadyExists = existing.some((c) => c.sourceQuestionId === question.id);
    if (alreadyExists) {
      toast.info('This mistake is already saved to your Flashcard deck.');
      return;
    }

    const meta = userData.bookmarkedQuestions?.[question.id] || {};
    const shortcutText =
      question.solution?.shortcut || question.solution?.coreConcept || question.question;
    const noteSuffix = meta.notes ? `\n\nMy Note: ${meta.notes}` : '';

    const newCard = {
      id: `fc-mistake-${question.id}-${Date.now()}`,
      sourceQuestionId: question.id,
      examId: question.examId || activeExamId,
      sectionId: question.sectionId,
      title: `${question.topicName} (${meta.reason || 'Mistake Trap'})`,
      keyConcepts: `${shortcutText.trim()}${noteSuffix}`,
      subtopics: [meta.reason || 'Mistake Review', `${question.difficulty || 'Moderate'}`],
      createdAt: new Date().toISOString()
    };

    onUpdateUserData({
      ...userData,
      customFlashcards: [newCard, ...existing]
    });
    toast.success(`Saved "${question.topicName}" to 5-Min Flashcards!`);
  };

  // Start inline re-test
  const handleStartRetest = (qid) => {
    setActiveRetestId(qid);
    setRetestAnswers((prev) => ({ ...prev, [qid]: undefined }));
    setRetestSubmissions((prev) => {
      const updated = { ...prev };
      delete updated[qid];
      return updated;
    });
  };

  // Submit inline re-test with SRS interval progression
  const handleSubmitRetest = (q) => {
    const qid = q.id;
    const answer = retestAnswers[qid];
    if (answer === undefined || answer === '') return;

    const isCorrect = isAnswerCorrect(q, answer);

    setRetestSubmissions((prev) => ({
      ...prev,
      [qid]: { isCorrect }
    }));

    if (isCorrect) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }

    const existingRetests = userData.retestAttempts || {};
    const nextSrsState = calculateNextSrsState(existingRetests[qid], isCorrect);

    onUpdateUserData({
      ...userData,
      retestAttempts: {
        ...existingRetests,
        [qid]: nextSrsState
      }
    });
  };

  // AI Mistake Pattern Coach Handler
  const handleDiagnosePatterns = async () => {
    if (!getGeminiApiKey()) {
      if (onOpenSettings) {
        onOpenSettings();
      } else {
        toast.warning('Please configure your Gemini API key in Settings first.');
      }
      return;
    }

    setIsDiagnosing(true);
    setCoachError(null);
    setCoachingPlan(null);
    setCoachModalOpen(true);

    try {
      const payload = notebookQuestions.slice(0, 20).map((q) => ({
        topic: q.topicName,
        section: q.sectionId,
        difficulty: q.difficulty,
        rootCause: userData.bookmarkedQuestions?.[q.id]?.reason || 'General Review',
        timeSpentSec: userData.questionAttempts?.[q.id]?.timeSpentSec || null,
        reflectionNotes: userData.bookmarkedQuestions?.[q.id]?.notes || ''
      }));

      const diagnosis = await diagnoseMistakePatterns(payload, activeExamId);
      setCoachingPlan(diagnosis);
    } catch (err) {
      setCoachError(err.message || 'Failed to generate AI diagnostic coaching plan.');
    } finally {
      setIsDiagnosing(false);
    }
  };

  const handleExportSrsCalendar = () => {
    const events = buildSrsReviewEvents({
      retestAttempts,
      questions: notebookQuestions,
      todayDateStr: todayStr,
      activeExamId
    });
    if (events.length === 0) {
      toast.info('All bookmarked mistakes in this view are already mastered.');
      return;
    }
    const ics = generateIcsCalendarContent(events, {
      calendarName: `AptiPrep SRS Reviews (${examScope === 'all' ? 'All Exams' : activeExamId.toUpperCase()})`
    });
    downloadIcsFile(`aptiprep-srs-${examScope === 'all' ? 'all' : activeExamId}.ics`, ics);
    toast.success(`Exported ${events.length} SRS review reminder date(s) to .ics calendar.`);
  };

  // Filter notebook questions
  const filteredQuestions = notebookQuestions.filter((q) => {
    if (activeReasonFilter === 'all') return true;
    if (activeReasonFilter === 'due') return isDueForReview(retestAttempts[q.id], todayStr);
    const reason = userData.bookmarkedQuestions?.[q.id]?.reason || 'General Review';
    return reason === activeReasonFilter;
  });

  const masteredRetestCount = notebookQuestions.filter(
    (q) => retestAttempts[q.id]?.status === 'mastered' || retestAttempts[q.id]?.isCorrect === true
  ).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <NotebookHeader
        activeExamId={activeExamId}
        examScope={examScope}
        onChangeExamScope={setExamScope}
        otherExamCount={otherExamCount}
        totalCount={notebookQuestions.length}
        dueCount={dueQuestions.length}
        masteredCount={masteredRetestCount}
        activeReasonFilter={activeReasonFilter}
        onSelectReasonFilter={setActiveReasonFilter}
        onStartDrill={() => {
          const targetList = dueQuestions.length > 0 ? dueQuestions : notebookQuestions;
          if (targetList.length > 0) handleStartRetest(targetList[0].id);
        }}
        onExportCalendar={handleExportSrsCalendar}
        onDiagnosePatterns={handleDiagnosePatterns}
        isDiagnosing={isDiagnosing}
      />

      {/* Interactive Root-Cause Breakdown Chart */}
      <RootCauseChart
        questions={notebookQuestions}
        bookmarkedQuestions={userData.bookmarkedQuestions || {}}
        activeReasonFilter={activeReasonFilter}
        onSelectReasonFilter={setActiveReasonFilter}
      />

      {/* Notebook Questions List */}
      {filteredQuestions.length === 0 ? (
        <EmptyState
          icon={CheckCircle2}
          title={
            activeReasonFilter === 'all'
              ? examScope === 'active' && otherExamCount > 0
                ? `Zero Unresolved ${activeExamId.toUpperCase()} Errors`
                : 'Zero Unresolved Errors!'
              : activeReasonFilter === 'due'
                ? 'All Caught Up for Today!'
                : `No errors tagged under "${activeReasonFilter}"`
          }
          description={
            activeReasonFilter === 'due'
              ? 'No blind re-tests are due today under your 3d → 7d → 21d spaced repetition schedule.'
              : examScope === 'active' && otherExamCount > 0
                ? `You have ${otherExamCount} logged mistake(s) in other exams. Switch to "All Exams" above or practice more ${activeExamId.toUpperCase()} PYQs.`
                : 'Practice previous year questions in the PYQ tab. Bookmark tough questions or flag incorrect solutions to review and re-test them here.'
          }
          actionLabel={
            activeReasonFilter === 'due'
              ? 'View All Errors'
              : examScope === 'active' && otherExamCount > 0
                ? 'Show All Exams'
                : 'Start Practicing PYQs'
          }
          onAction={
            activeReasonFilter === 'due'
              ? () => setActiveReasonFilter('all')
              : examScope === 'active' && otherExamCount > 0
                ? () => setExamScope('all')
                : onNavigateToPractice
          }
        />
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q) => {
            const qid = q.id;
            return (
              <NotebookQuestionCard
                key={qid}
                question={q}
                meta={userData.bookmarkedQuestions?.[qid] || {}}
                isEditingNotes={editingNotesId === qid}
                tempNotes={tempNotes}
                setTempNotes={setTempNotes}
                isRetesting={activeRetestId === qid}
                retestAnswer={retestAnswers[qid]}
                retestResult={retestSubmissions[qid]}
                savedRetest={retestAttempts[qid]}
                currentSolutionTab={activeSolutionTab[qid] || 'step'}
                onUpdateReason={handleUpdateReason}
                onStartRetest={handleStartRetest}
                onCancelRetest={() => setActiveRetestId(null)}
                onRetestInPractice={onRetestInPractice}
                onSaveAsFlashcard={handleSaveAsFlashcard}
                isSavedAsFlashcard={(userData.customFlashcards || []).some(
                  (c) => c.sourceQuestionId === qid
                )}
                onRemove={handleRemove}
                onSelectRetestOption={(id, optIdx) =>
                  setRetestAnswers((prev) => ({ ...prev, [id]: optIdx }))
                }
                onInputRetestTita={(id, val) =>
                  setRetestAnswers((prev) => ({ ...prev, [id]: val }))
                }
                onSubmitRetest={handleSubmitRetest}
                onResetRetestSubmission={(id) => {
                  setRetestSubmissions((prev) => {
                    const updated = { ...prev };
                    delete updated[id];
                    return updated;
                  });
                  setRetestAnswers((prev) => ({ ...prev, [id]: undefined }));
                }}
                onSelectSolutionTab={(id, tab) =>
                  setActiveSolutionTab((prev) => ({ ...prev, [id]: tab }))
                }
                onStartEditingNotes={(id, currentNotes) => {
                  setEditingNotesId(id);
                  setTempNotes(currentNotes);
                }}
                onCancelEditingNotes={() => setEditingNotesId(null)}
                onSaveNotes={handleSaveNotes}
              />
            );
          })}
        </div>
      )}

      {/* AI Mistake Pattern Coach Modal */}
      <Modal
        isOpen={coachModalOpen}
        onClose={() => setCoachModalOpen(false)}
        title="AI Mistake Pattern Coach"
        subtitle={`Gemini 2.5 Flash diagnostic across ${Math.min(20, notebookQuestions.length)} logged errors`}
        maxWidth="max-w-2xl"
      >
        {isDiagnosing ? (
          <div className="py-10 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-purple-500 animate-pulse mx-auto" />
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Analyzing your topics, pacing & root causes...
            </p>
            <p className="text-xs text-slate-400">
              Synthesizing a targeted 3-point weekly corrective plan
            </p>
          </div>
        ) : coachError ? (
          <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold block">Diagnostic Error</span>
              <span>{coachError}</span>
            </div>
          </div>
        ) : coachingPlan ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
              <span className="font-black uppercase tracking-wider text-purple-700 dark:text-purple-300 block mb-1">
                Executive Diagnosis
              </span>
              {coachingPlan.summary}
            </div>

            {coachingPlan.blindSpots?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {coachingPlan.blindSpots.map((spot, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                  >
                    ⚠️ {spot}
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-2.5">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                3-Point Weekly Corrective Plan
              </span>
              {(coachingPlan.correctivePlan || []).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      {idx + 1}. {item.title}
                    </span>
                    {item.targetMetric && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        {item.targetMetric}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
};
