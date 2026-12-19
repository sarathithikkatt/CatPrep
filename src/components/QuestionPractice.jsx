import React, { useState, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';
import confetti from 'canvas-confetti';
import { BookOpen, Keyboard } from 'lucide-react';
import { QUESTIONS_BANK, questionGroups } from '../data/questionsData';
import { EXAMS_CONFIG } from '../data/examsData';
import { calculateNextSrsState, getSrsBadgeInfo, getTodayDateStr } from '../services/srsScheduler';
import { EmptyState } from './common/EmptyState';
import { PracticeFiltersHeader } from './practice/PracticeFiltersHeader';
import { QuestionCard } from './practice/QuestionCard';
import { SetSplitView } from './practice/SetSplitView';
import { AddQuestionModal } from './practice/AddQuestionModal';
import { CatCalculatorModal } from './practice/CatCalculatorModal';
import { isAnswerCorrect } from './practice/simulatorHelpers';

const TimedDrillMode = lazy(() =>
  import('./practice/TimedDrillMode').then((m) => ({ default: m.TimedDrillMode }))
);

/**
 * Resolves today's daily log bucket safely before incrementing solved counts or minutes.
 */
const getOrInitDayLog = (dailyLogs = {}, dateStr) => ({
  questionsSolved: 0,
  correctCount: 0,
  incorrectCount: 0,
  minutesSpent: 0,
  ...(dailyLogs[dateStr] || {})
});

/**
 * QuestionPractice Page:
 * Exam-day practice workspace supporting split-pane RC/DILR sets, per-question ABC triage stopwatch,
 * mouse-only CAT calculator, keyboard shortcuts, Gemini Vision OCR + diagram cropping, and 4-tier solutions.
 */
export const QuestionPractice = ({
  activeExamId,
  initialTopicFilter = 'all',
  retestQuestionId = null,
  onClearRetest,
  onOpenSettings,
  userData,
  onUpdateUserData
}) => {
  const currentExam = useMemo(
    () => EXAMS_CONFIG.find((e) => e.id === activeExamId) || EXAMS_CONFIG[0],
    [activeExamId]
  );

  const [selectedSection, setSelectedSection] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState(initialTopicFilter);
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [userAnswers, setUserAnswers] = useState({});
  const [submittedQuestions, setSubmittedQuestions] = useState({});
  const [retestingQuestions, setRetestingQuestions] = useState({});
  const [activeSolutionTab, setActiveSolutionTab] = useState({});
  const [solutionOpenMap, setSolutionOpenMap] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTimedDrillOpen, setIsTimedDrillOpen] = useState(false);
  const [activeQuestionId, setActiveQuestionId] = useState(null);
  const [syncSrsOnRetest, setSyncSrsOnRetest] = useState(true);
  const [todayStr] = useState(() => getTodayDateStr());

  // Keep track of activeExamId to reset filter when exam changes
  const [prevExamId, setPrevExamId] = useState(activeExamId);
  if (prevExamId !== activeExamId) {
    setPrevExamId(activeExamId);
    setSelectedSection('all');
    setSelectedTopic('all');
    setActiveQuestionId(null);
  }

  // Sync incoming topic deep-link without requiring a full unmount/remount cycle
  const [prevInitialTopic, setPrevInitialTopic] = useState(initialTopicFilter);
  if (prevInitialTopic !== initialTopicFilter) {
    setPrevInitialTopic(initialTopicFilter);
    setSelectedTopic(initialTopicFilter || 'all');
  }

  const allQuestions = useMemo(
    () => [...QUESTIONS_BANK, ...(userData.customQuestions || [])],
    [userData.customQuestions]
  );

  // Sync incoming retestQuestionId during render to avoid cascading set-state-in-effect
  const [prevRetestId, setPrevRetestId] = useState(null);
  if (retestQuestionId && retestQuestionId !== prevRetestId) {
    setPrevRetestId(retestQuestionId);
    const target = allQuestions.find((q) => q.id === retestQuestionId);
    if (target) {
      if (target.sectionId) setSelectedSection(target.sectionId);
      if (target.topicId) setSelectedTopic(target.topicId);
      setSelectedDifficulty('all');
      setSelectedYear('all');
      setStatusFilter('all');
      setUserAnswers((prev) => {
        const updated = { ...prev };
        delete updated[retestQuestionId];
        return updated;
      });
      setSubmittedQuestions((prev) => ({ ...prev, [retestQuestionId]: false }));
      setRetestingQuestions((prev) => ({ ...prev, [retestQuestionId]: true }));
      setActiveQuestionId(retestQuestionId);
    }
  } else if (!retestQuestionId && prevRetestId !== null) {
    setPrevRetestId(null);
  }

  useEffect(() => {
    if (retestQuestionId && onClearRetest) {
      onClearRetest();
    }
  }, [retestQuestionId, onClearRetest]);

  // Re-attempt / Re-test fresh attempt handler
  const handleRetestQuestion = useCallback((qid) => {
    setUserAnswers((prev) => {
      const updated = { ...prev };
      delete updated[qid];
      return updated;
    });
    setSubmittedQuestions((prev) => ({ ...prev, [qid]: false }));
    setRetestingQuestions((prev) => ({ ...prev, [qid]: true }));
    setActiveQuestionId(qid);
  }, []);

  // Handle Option Pick
  const handleSelectOption = useCallback(
    (qid, optionIndexOrVal) => {
      setActiveQuestionId(qid);
      const isRetesting = !!retestingQuestions[qid];
      if (submittedQuestions[qid] && !isRetesting) return;
      setUserAnswers((prev) => ({ ...prev, [qid]: optionIndexOrVal }));
    },
    [retestingQuestions, submittedQuestions]
  );

  // Submit Answer & Evaluate
  const handleSubmitAnswer = useCallback(
    (q, elapsedSec = 0) => {
      const qid = q.id;
      const answer = userAnswers[qid];
      if (answer === undefined || answer === '') return;

      const isCorrect = isAnswerCorrect(q, answer);

      const wasRetesting = !!retestingQuestions[qid];
      setSubmittedQuestions((prev) => ({ ...prev, [qid]: true }));
      setSolutionOpenMap((prev) => ({ ...prev, [qid]: true }));
      if (wasRetesting) {
        setRetestingQuestions((prev) => ({ ...prev, [qid]: false }));
      }

      if (isCorrect) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      }

      const today = new Date().toISOString().split('T')[0];
      const updatedDailyLogs = { ...userData.dailyLogs };
      const currentDayLog = getOrInitDayLog(updatedDailyLogs, today);

      const wasAlreadyAttempted = !!userData.questionAttempts?.[qid];
      if (!wasAlreadyAttempted) {
        updatedDailyLogs[today] = {
          ...currentDayLog,
          questionsSolved: (currentDayLog.questionsSolved || 0) + 1,
          correctCount: (currentDayLog.correctCount || 0) + (isCorrect ? 1 : 0),
          incorrectCount: (currentDayLog.incorrectCount || 0) + (isCorrect ? 0 : 1)
        };
      }

      const updatedAttempts = {
        ...userData.questionAttempts,
        [qid]: {
          isCorrect,
          userAnswer: answer,
          timestamp: new Date().toISOString(),
          timeSpentSec: elapsedSec || userData.questionAttempts?.[qid]?.timeSpentSec || 0
        }
      };

      let updatedRetests = userData.retestAttempts;
      let updatedBookmarks = userData.bookmarkedQuestions;
      if (wasRetesting) {
        if (syncSrsOnRetest) {
          const prevAttemptWrong = userData.questionAttempts?.[qid]?.isCorrect === false;
          const prevSrs = userData.retestAttempts?.[qid];
          updatedRetests = {
            ...(userData.retestAttempts || {}),
            [qid]: calculateNextSrsState(prevSrs, isCorrect)
          };
          // Keep previously missed questions enrolled in Mistake Notebook so they progress through 3d -> 7d -> 21d -> Mastered
          if ((prevAttemptWrong || prevSrs) && !userData.bookmarkedQuestions?.[qid]) {
            updatedBookmarks = {
              ...(userData.bookmarkedQuestions || {}),
              [qid]: {
                date: new Date().toISOString(),
                reason: 'General Review',
                notes: ''
              }
            };
          }
        } else {
          const prevCount = (userData.retestAttempts?.[qid]?.count || 0) + 1;
          updatedRetests = {
            ...userData.retestAttempts,
            [qid]: {
              ...(userData.retestAttempts?.[qid] || {}),
              count: prevCount,
              isCorrect,
              lastAttemptDate: new Date().toISOString()
            }
          };
        }
      }

      onUpdateUserData({
        ...userData,
        dailyLogs: updatedDailyLogs,
        questionAttempts: updatedAttempts,
        ...(updatedBookmarks !== userData.bookmarkedQuestions
          ? { bookmarkedQuestions: updatedBookmarks }
          : {}),
        ...(updatedRetests ? { retestAttempts: updatedRetests } : {})
      });
    },
    [userAnswers, retestingQuestions, syncSrsOnRetest, userData, onUpdateUserData]
  );

  // Toggle Bookmark / Mistake Notebook
  const handleToggleBookmark = useCallback(
    (qid, reason = 'General Review') => {
      const isBookmarked = !!userData.bookmarkedQuestions?.[qid];
      const updatedBookmarks = { ...userData.bookmarkedQuestions };

      if (isBookmarked) {
        delete updatedBookmarks[qid];
      } else {
        updatedBookmarks[qid] = {
          date: new Date().toISOString(),
          reason,
          notes: ''
        };
      }

      onUpdateUserData({
        ...userData,
        bookmarkedQuestions: updatedBookmarks
      });
    },
    [userData, onUpdateUserData]
  );

  const handleToggleSolution = useCallback((qid) => {
    setSolutionOpenMap((prev) => ({
      ...prev,
      [qid]: prev[qid] === undefined ? false : !prev[qid]
    }));
  }, []);

  const handleResetFilters = () => {
    setSelectedSection('all');
    setSelectedTopic('all');
    setSelectedDifficulty('all');
    setSelectedYear('all');
    setStatusFilter('all');
  };

  // Dynamic Topic options scoped by active exam & selected section
  const availableTopics = useMemo(() => {
    const seen = new Map();
    const sections =
      selectedSection === 'all'
        ? currentExam.sections
        : currentExam.sections.filter((s) => s.id === selectedSection);

    for (const sec of sections) {
      for (const mod of sec.modules || []) {
        for (const top of mod.topics || []) {
          if (!seen.has(top.id)) {
            seen.set(top.id, { id: top.id, title: top.title });
          }
        }
      }
    }

    for (const q of allQuestions) {
      if (q.examId && q.examId !== activeExamId) continue;
      if (selectedSection !== 'all' && q.sectionId !== selectedSection) continue;
      if (q.topicId && !seen.has(q.topicId)) {
        seen.set(q.topicId, { id: q.topicId, title: q.topicName || q.topicId });
      }
    }

    return Array.from(seen.values());
  }, [currentExam, selectedSection, allQuestions, activeExamId]);

  // Dynamic Year options (2020-2026 + any custom years in bank)
  const availableYears = useMemo(() => {
    const yearsSet = new Set([2026, 2025, 2024, 2023, 2022, 2021, 2020]);
    for (const q of allQuestions) {
      if (q.examId && q.examId !== activeExamId) continue;
      const yr = parseInt(q.year, 10);
      if (Number.isFinite(yr)) yearsSet.add(yr);
    }
    return Array.from(yearsSet)
      .sort((a, b) => b - a)
      .map(String);
  }, [allQuestions, activeExamId]);

  const handleSelectSection = (nextSec) => {
    setSelectedSection(nextSec);
    if (nextSec !== 'all' && selectedTopic !== 'all') {
      const secObj = currentExam.sections.find((s) => s.id === nextSec);
      const hasTopic = secObj?.modules?.some((m) => m.topics?.some((t) => t.id === selectedTopic));
      if (!hasTopic) setSelectedTopic('all');
    }
  };

  // Filtering questions
  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (q.examId && q.examId !== activeExamId) return false;
      if (selectedSection !== 'all' && q.sectionId !== selectedSection) return false;
      if (selectedTopic !== 'all' && q.topicId !== selectedTopic) return false;
      if (
        selectedDifficulty !== 'all' &&
        q.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()
      )
        return false;
      if (selectedYear !== 'all' && q.year.toString() !== selectedYear) return false;

      const attempt = userData.questionAttempts?.[q.id];
      const isBookmarked = !!userData.bookmarkedQuestions?.[q.id];

      if (statusFilter === 'unattempted' && attempt) return false;
      if (statusFilter === 'correct' && attempt?.isCorrect !== true) return false;
      if (statusFilter === 'incorrect' && attempt?.isCorrect !== false) return false;
      if (statusFilter === 'bookmarked' && !isBookmarked) return false;

      return true;
    });
  }, [
    allQuestions,
    activeExamId,
    selectedSection,
    selectedTopic,
    selectedDifficulty,
    selectedYear,
    statusFilter,
    userData.questionAttempts,
    userData.bookmarkedQuestions
  ]);

  // Group RC / DILR set questions into split-pane items while keeping single questions standalone
  const practiceItems = useMemo(() => {
    const items = [];
    const seenGroups = new Map();

    for (const q of filteredQuestions) {
      const group = q.groupId ? questionGroups[q.groupId] : null;
      if (group) {
        if (!seenGroups.has(q.groupId)) {
          const entry = {
            type: 'set',
            key: q.groupId,
            group,
            questions: [q]
          };
          seenGroups.set(q.groupId, entry);
          items.push(entry);
        } else {
          seenGroups.get(q.groupId).questions.push(q);
        }
      } else {
        items.push({
          type: 'single',
          key: q.id,
          question: q
        });
      }
    }

    return items;
  }, [filteredQuestions]);

  // Visual question sequence for keyboard navigation & active timer
  const orderedQuestions = useMemo(() => {
    return practiceItems.flatMap((item) =>
      item.type === 'set' ? item.questions : [item.question]
    );
  }, [practiceItems]);

  // Ensure activeQuestionId points to a visible question
  const resolvedActiveQuestionId = useMemo(() => {
    if (orderedQuestions.length === 0) return null;
    if (activeQuestionId && orderedQuestions.some((q) => q.id === activeQuestionId)) {
      return activeQuestionId;
    }
    const firstUnsubmitted = orderedQuestions.find(
      (q) => !submittedQuestions[q.id] && !userData.questionAttempts?.[q.id]
    );
    return (firstUnsubmitted || orderedQuestions[0]).id;
  }, [orderedQuestions, activeQuestionId, submittedQuestions, userData.questionAttempts]);

  // Unified submission check shared across keyboard shortcuts and card rendering
  const isQuestionSubmitted = useCallback(
    (qid) =>
      !retestingQuestions[qid] &&
      (Boolean(submittedQuestions[qid]) ||
        (submittedQuestions[qid] !== false && Boolean(userData.questionAttempts?.[qid]))),
    [retestingQuestions, submittedQuestions, userData.questionAttempts]
  );

  // Keyboard-first shortcuts (1-5, Enter, B, S, Left/Right Arrows)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showAddModal || isTimedDrillOpen) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const tag = e.target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        e.target?.isContentEditable
      ) {
        return;
      }

      if (!resolvedActiveQuestionId || orderedQuestions.length === 0) return;
      const activeIdx = orderedQuestions.findIndex((q) => q.id === resolvedActiveQuestionId);
      const activeQ = orderedQuestions[activeIdx];
      if (!activeQ) return;

      const isSubmitted = isQuestionSubmitted(activeQ.id);

      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        const optIndex = parseInt(e.key, 10) - 1;
        if (activeQ.type === 'MCQ' && !isSubmitted && optIndex < (activeQ.options?.length || 0)) {
          e.preventDefault();
          handleSelectOption(activeQ.id, optIndex);
        }
        return;
      }

      if (e.key === 'Enter' && !isSubmitted) {
        const ans = userAnswers[activeQ.id];
        if (ans !== undefined && ans !== '') {
          e.preventDefault();
          handleSubmitAnswer(activeQ);
        }
        return;
      }

      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        handleToggleBookmark(activeQ.id);
        return;
      }

      if (e.key === 's' || e.key === 'S') {
        if (isSubmitted) {
          e.preventDefault();
          handleToggleSolution(activeQ.id);
        }
        return;
      }

      if (e.key === 'ArrowLeft' && activeIdx > 0) {
        e.preventDefault();
        const prevId = orderedQuestions[activeIdx - 1].id;
        setActiveQuestionId(prevId);
        document
          .getElementById(`question-card-${prevId}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      if (e.key === 'ArrowRight' && activeIdx < orderedQuestions.length - 1) {
        e.preventDefault();
        const nextId = orderedQuestions[activeIdx + 1].id;
        setActiveQuestionId(nextId);
        document
          .getElementById(`question-card-${nextId}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showAddModal,
    isTimedDrillOpen,
    resolvedActiveQuestionId,
    orderedQuestions,
    isQuestionSubmitted,
    userAnswers,
    handleSelectOption,
    handleSubmitAnswer,
    handleToggleBookmark,
    handleToggleSolution
  ]);

  const renderQuestionCard = (q, displayIndex) => {
    const qid = q.id;
    const isSubmitted = isQuestionSubmitted(qid);
    const previousAttempt = userData.questionAttempts?.[qid];
    const isBookmarked = !!userData.bookmarkedQuestions?.[qid];
    const savedRetest = userData.retestAttempts?.[qid];
    const srsInfo =
      savedRetest || isBookmarked || previousAttempt?.isCorrect === false
        ? getSrsBadgeInfo(savedRetest, todayStr)
        : null;
    const currentAnswer =
      userAnswers[qid] !== undefined ? userAnswers[qid] : (previousAttempt?.userAnswer ?? '');
    const isCorrect = isSubmitted ? isAnswerCorrect(q, currentAnswer) : null;

    return (
      <QuestionCard
        key={qid}
        question={q}
        index={displayIndex}
        isActive={resolvedActiveQuestionId === qid}
        isSubmitted={isSubmitted}
        isCorrect={isCorrect}
        currentAnswer={currentAnswer}
        savedTimeSpentSec={previousAttempt?.timeSpentSec || 0}
        isBookmarked={isBookmarked}
        srsInfo={srsInfo}
        isSolutionOpen={solutionOpenMap[qid] !== false}
        currentSolutionTab={activeSolutionTab[qid] || 'step'}
        onActivate={setActiveQuestionId}
        onSelectOption={handleSelectOption}
        onInputTita={handleSelectOption}
        onSubmitAnswer={handleSubmitAnswer}
        onRetestQuestion={handleRetestQuestion}
        onToggleBookmark={handleToggleBookmark}
        onToggleSolution={handleToggleSolution}
        onSelectSolutionTab={(id, tab) => setActiveSolutionTab((prev) => ({ ...prev, [id]: tab }))}
      />
    );
  };

  const handleCommitDrillResults = useCallback(
    (drillQuestions = [], answersMap = {}, timingMap = {}) => {
      const today = new Date().toISOString().split('T')[0];
      const updatedDailyLogs = { ...userData.dailyLogs };
      const currentDayLog = getOrInitDayLog(updatedDailyLogs, today);
      const updatedAttempts = { ...(userData.questionAttempts || {}) };
      let addedCount = 0;
      let addedCorrect = 0;
      let addedIncorrect = 0;
      let totalSec = 0;

      for (const q of drillQuestions) {
        const ans = answersMap[q.id];
        totalSec += timingMap[q.id] || 0;
        if (ans === undefined || ans === '') continue;

        const isCorrect = isAnswerCorrect(q, ans);

        if (!updatedAttempts[q.id]) {
          addedCount += 1;
          if (isCorrect) addedCorrect += 1;
          else addedIncorrect += 1;
        }

        updatedAttempts[q.id] = {
          isCorrect,
          userAnswer: ans,
          timestamp: new Date().toISOString(),
          timeSpentSec: timingMap[q.id] || updatedAttempts[q.id]?.timeSpentSec || 0
        };
      }

      updatedDailyLogs[today] = {
        ...currentDayLog,
        questionsSolved: (currentDayLog.questionsSolved || 0) + addedCount,
        correctCount: (currentDayLog.correctCount || 0) + addedCorrect,
        incorrectCount: (currentDayLog.incorrectCount || 0) + addedIncorrect,
        minutesSpent: (currentDayLog.minutesSpent || 0) + Math.round(totalSec / 60)
      };

      onUpdateUserData({
        ...userData,
        dailyLogs: updatedDailyLogs,
        questionAttempts: updatedAttempts
      });
    },
    [userData, onUpdateUserData]
  );

  const handleSendDrillMistakesToNotebook = useCallback(
    (wrongIds = []) => {
      const updatedBookmarks = { ...(userData.bookmarkedQuestions || {}) };
      for (const qid of wrongIds) {
        if (!updatedBookmarks[qid]) {
          updatedBookmarks[qid] = {
            date: new Date().toISOString(),
            reason: 'Time Pressure / Guess',
            notes: 'Flagged from Timed Mini-Mock Simulator'
          };
        }
      }
      onUpdateUserData({
        ...userData,
        bookmarkedQuestions: updatedBookmarks
      });
    },
    [userData, onUpdateUserData]
  );

  let runningStandaloneIndex = 0;

  return (
    <div className="space-y-6">
      {/* Filters Header */}
      <PracticeFiltersHeader
        currentExam={currentExam}
        selectedSection={selectedSection}
        onSelectSection={handleSelectSection}
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
        availableTopics={availableTopics}
        selectedDifficulty={selectedDifficulty}
        onSelectDifficulty={setSelectedDifficulty}
        statusFilter={statusFilter}
        onSelectStatus={setStatusFilter}
        selectedYear={selectedYear}
        onSelectYear={setSelectedYear}
        availableYears={availableYears}
        onResetFilters={handleResetFilters}
        onOpenAddModal={() => setShowAddModal(true)}
        isCalculatorOpen={isCalculatorOpen}
        onToggleCalculator={() => setIsCalculatorOpen((prev) => !prev)}
        onOpenTimedDrill={() => setIsTimedDrillOpen(true)}
      />

      {/* Questions Count, SRS Sync Toggle & Keyboard Shortcuts Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs font-bold text-slate-500">
            Showing {filteredQuestions.length} Questions ({practiceItems.length} Practice Items) for{' '}
            {currentExam.name}
          </span>
          <label
            title="When enabled, re-testing questions in Practice advances your 3d → 7d → 21d Mistake Notebook SRS ladder"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer select-none"
          >
            <input
              type="checkbox"
              checked={syncSrsOnRetest}
              onChange={(e) => setSyncSrsOnRetest(e.target.checked)}
              className="w-3.5 h-3.5 rounded accent-indigo-600 cursor-pointer"
            />
            <span>Sync Re-tests to SRS</span>
          </label>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <Keyboard className="w-3.5 h-3.5 text-indigo-500" />
          <span>Shortcuts:</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
            1-5
          </kbd>
          <span>Pick</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
            Enter
          </kbd>
          <span>Submit</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
            B
          </kbd>
          <span>Bookmark</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
            S
          </kbd>
          <span>Solution</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px]">
            ←/→
          </kbd>
          <span>Navigate</span>
        </div>
      </div>

      {/* Practice Items (Split-Pane Sets + Standalone Cards) */}
      <div className="space-y-6">
        {filteredQuestions.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No Questions Match Your Filter"
            description="Try resetting your section or difficulty filters, or click below to paste mock screenshots with Gemini AI."
            actionLabel="Reset Filters"
            onAction={handleResetFilters}
          />
        ) : (
          practiceItems.map((item) => {
            if (item.type === 'set') {
              const startIdx = runningStandaloneIndex;
              runningStandaloneIndex += item.questions.length;
              return (
                <SetSplitView
                  key={item.key}
                  group={item.group}
                  questions={item.questions}
                  activeQuestionId={resolvedActiveQuestionId}
                  userAttempts={userData.questionAttempts || {}}
                  onActivateQuestion={setActiveQuestionId}
                  renderQuestionCard={(q, setIdx) => renderQuestionCard(q, startIdx + setIdx)}
                />
              );
            }

            const currentIdx = runningStandaloneIndex;
            runningStandaloneIndex += 1;
            return renderQuestionCard(item.question, currentIdx);
          })
        )}
      </div>

      {/* Mouse-Only CAT On-Screen Calculator */}
      <CatCalculatorModal isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />

      {/* Add Custom Question / Screenshot OCR Modal */}
      <AddQuestionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        currentExam={currentExam}
        activeExamId={activeExamId}
        onSaveQuestion={(customQ) => {
          const updatedCustom = [...(userData.customQuestions || []), customQ];
          onUpdateUserData({ ...userData, customQuestions: updatedCustom });
        }}
        onOpenSettings={onOpenSettings}
      />

      {/* Timed Mini-Mock / Full-Length Simulator */}
      {isTimedDrillOpen && (
        <Suspense fallback={null}>
          <TimedDrillMode
            isOpen={isTimedDrillOpen}
            onClose={() => setIsTimedDrillOpen(false)}
            currentExam={currentExam}
            allQuestions={allQuestions}
            questionAttempts={userData.questionAttempts || {}}
            onCommitDrillResults={handleCommitDrillResults}
            onSendMistakesToNotebook={handleSendDrillMistakesToNotebook}
          />
        </Suspense>
      )}
    </div>
  );
};
