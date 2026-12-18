import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Timer,
  Play,
  X,
  Calculator,
  Flag,
  CheckCircle2,
  XCircle,
  BookmarkPlus,
  ChevronLeft,
  ChevronRight,
  Award
} from 'lucide-react';
import { questionGroups } from '../../data/questionsData';
import { MathText } from '../MathText';
import { QuestionOptions } from './QuestionOptions';
import { QuestionTitaInput } from './QuestionTitaInput';
import { CatCalculatorModal } from './CatCalculatorModal';
import { formatDuration } from '../../hooks/useQuestionTimer';
import { useMediaBlobUrl } from '../../hooks/useMediaBlobUrl';

const SetPassageBox = ({ group }) => {
  const mediaUrl = useMediaBlobUrl(group?.mediaBlobId);
  if (!group) return null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3 max-h-[420px] lg:max-h-[calc(100vh-14rem)] overflow-y-auto">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
        <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
          {group.title}
        </span>
      </div>
      {group.passageMarkdown && (
        <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          <MathText text={group.passageMarkdown} />
        </div>
      )}
      {group.tableData && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 dark:bg-slate-800 font-bold">
              <tr>
                {group.tableData.headers.map((h, i) => (
                  <th key={i} className="px-2.5 py-1.5 border-b border-slate-200 dark:border-slate-700">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {group.tableData.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((cell, ci) => (
                    <td key={ci} className="px-2.5 py-1.5 tabular-nums">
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
        <img
          src={mediaUrl}
          alt={group.title}
          className="w-full h-auto rounded-lg border border-slate-200 dark:border-slate-700"
        />
      )}
    </div>
  );
};

/**
 * Timed Mini-Mock & Sectional Simulator with classic TCS iON question palette,
 * countdown timer, mouse-only CAT calculator, and post-drill Mistake Notebook pipeline.
 */
export const TimedDrillMode = ({
  isOpen,
  onClose,
  currentExam,
  allQuestions = [],
  onCommitDrillResults,
  onSendMistakesToNotebook
}) => {
  const examId = currentExam?.id || 'cat';
  const examQuestions = useMemo(
    () => allQuestions.filter((q) => !q.examId || q.examId === examId),
    [allQuestions, examId]
  );

  const presets = useMemo(() => {
    const sections = currentExam?.sections || [];
    const firstSec = sections[0];
    const dilrSec = sections.find((s) => s.id === 'dilr') || sections[1] || firstSec;

    return [
      {
        id: 'qa-sprint',
        label: `10 ${firstSec?.shortName || 'QA'} Qs / 20 mins`,
        description: 'High-intensity arithmetic & algebra speed drill',
        sectionId: firstSec?.id || 'qa',
        limit: 10,
        durationSec: 20 * 60,
        mode: 'questions'
      },
      {
        id: 'dilr-sets',
        label: `2 ${dilrSec?.shortName || 'DILR'} Sets / 20 mins`,
        description: 'Two full 4-question reasoning sets under clock pressure',
        sectionId: dilrSec?.id || 'dilr',
        limit: 8,
        durationSec: 20 * 60,
        mode: 'sets'
      },
      {
        id: 'sectional-40',
        label: '40-min Sectional Simulator',
        description: 'Full sectional timer with TCS iON palette review workflow',
        sectionId: 'custom',
        limit: 24,
        durationSec: 40 * 60,
        mode: 'sectional'
      }
    ];
  }, [currentExam]);

  const [selectedPresetId, setSelectedPresetId] = useState('qa-sprint');
  const [selectedSectionFor40, setSelectedSectionFor40] = useState(
    currentExam?.sections?.[0]?.id || 'qa'
  );
  const [phase, setPhase] = useState('setup'); // setup | running | summary
  const [drillQuestions, setDrillQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedSet, setMarkedSet] = useState(() => new Set());
  const [visitedSet, setVisitedSet] = useState(() => new Set([0]));
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [totalDurationSec, setTotalDurationSec] = useState(20 * 60);
  const [finalTimings, setFinalTimings] = useState({});
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [mistakesSent, setMistakesSent] = useState(false);

  const [prevOpen, setPrevOpen] = useState(isOpen);
  if (prevOpen !== isOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      setPhase('setup');
      setSelectedSectionFor40(currentExam?.sections?.[0]?.id || 'qa');
      setMistakesSent(false);
      setIsCalcOpen(false);
      setFinalTimings({});
    }
  }

  const perQuestionSecRef = useRef({});
  const lastTickIdxRef = useRef(0);

  const activePreset = presets.find((p) => p.id === selectedPresetId) || presets[0];

  const resolveDrillPool = useCallback(
    (preset) => {
      if (!preset) return [];
      if (preset.mode === 'sets') {
        const grouped = examQuestions.filter((q) => q.sectionId === preset.sectionId && q.groupId);
        const fallback = examQuestions.filter((q) => q.sectionId === preset.sectionId);
        const pool = grouped.length >= 4 ? grouped : fallback;
        return pool.slice(0, preset.limit);
      }

      const targetSec = preset.mode === 'sectional' ? selectedSectionFor40 : preset.sectionId;
      const pool = examQuestions.filter((q) => q.sectionId === targetSec);
      return (pool.length > 0 ? pool : examQuestions).slice(0, preset.limit);
    },
    [examQuestions, selectedSectionFor40]
  );

  const finishDrill = useCallback(() => {
    const capturedTimings = { ...perQuestionSecRef.current };
    setFinalTimings(capturedTimings);
    setPhase('summary');
    setIsCalcOpen(false);
    if (onCommitDrillResults) {
      onCommitDrillResults(drillQuestions, answers, capturedTimings);
    }
  }, [drillQuestions, answers, onCommitDrillResults]);

  // Simulation countdown + per-question time accumulation
  useEffect(() => {
    if (!isOpen || phase !== 'running') return undefined;
    lastTickIdxRef.current = currentIndex;

    const timerId = setInterval(() => {
      const activeQ = drillQuestions[lastTickIdxRef.current];
      if (activeQ) {
        perQuestionSecRef.current[activeQ.id] =
          (perQuestionSecRef.current[activeQ.id] || 0) + 1;
      }

      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          finishDrill();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isOpen, phase, currentIndex, drillQuestions, finishDrill]);

  if (!isOpen) return null;

  const handleStartDrill = () => {
    const pool = resolveDrillPool(activePreset);
    if (pool.length === 0) return;
    setDrillQuestions(pool);
    setCurrentIndex(0);
    setAnswers({});
    setMarkedSet(new Set());
    setVisitedSet(new Set([0]));
    setSecondsLeft(activePreset.durationSec);
    setTotalDurationSec(activePreset.durationSec);
    setFinalTimings({});
    perQuestionSecRef.current = {};
    setMistakesSent(false);
    setPhase('running');
  };

  const navigateToIndex = (nextIdx) => {
    if (nextIdx < 0 || nextIdx >= drillQuestions.length) return;
    setCurrentIndex(nextIdx);
    setVisitedSet((prev) => new Set([...prev, nextIdx]));
  };

  const handleToggleMarkAndNext = () => {
    const qid = drillQuestions[currentIndex]?.id;
    if (qid) {
      setMarkedSet((prev) => {
        const next = new Set(prev);
        if (next.has(qid)) next.delete(qid);
        else next.add(qid);
        return next;
      });
    }
    if (currentIndex < drillQuestions.length - 1) {
      navigateToIndex(currentIndex + 1);
    }
  };

  const handleClearResponse = () => {
    const qid = drillQuestions[currentIndex]?.id;
    if (!qid) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[qid];
      return next;
    });
  };

  const evaluateQuestion = (q, ans) => {
    if (ans === undefined || ans === '') return 'unattempted';
    const isCorrect =
      q.type === 'MCQ'
        ? parseInt(ans, 10) === q.correctAnswer
        : ans.toString().trim().toLowerCase() === q.correctAnswer.toString().trim().toLowerCase();
    return isCorrect ? 'correct' : 'incorrect';
  };

  const summaryStats = (() => {
    if (phase !== 'summary') return null;
    const correctMark = currentExam?.scoringModel?.correct ?? 3;
    const wrongMark = currentExam?.scoringModel?.mcqWrong ?? -1;

    const rows = drillQuestions.map((q) => ({
      q,
      status: evaluateQuestion(q, answers[q.id]),
      timeSpentSec: finalTimings[q.id] || 0
    }));

    const correct = rows.filter((r) => r.status === 'correct').length;
    const incorrect = rows.filter((r) => r.status === 'incorrect').length;
    const unattempted = rows.filter((r) => r.status === 'unattempted').length;
    const wrongIds = rows.filter((r) => r.status === 'incorrect').map((r) => r.q.id);

    const netScore = rows.reduce((acc, r) => {
      if (r.status === 'correct') return acc + correctMark;
      if (r.status === 'incorrect' && r.q.type !== 'TITA') return acc + wrongMark;
      return acc;
    }, 0);

    const attempted = correct + incorrect;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return {
      correct,
      incorrect,
      unattempted,
      netScore: Math.round(netScore * 100) / 100,
      accuracy,
      wrongIds,
      rows,
      timeUsedSec: Math.max(0, totalDurationSec - secondsLeft)
    };
  })();

  const currentQ = drillQuestions[currentIndex];
  const currentGroup = currentQ?.groupId ? questionGroups[currentQ.groupId] : null;

  // TCS iON Palette Counts
  const paletteCounts = (() => {
    let answered = 0;
    let notAnswered = 0;
    let markedOnly = 0;
    let answeredAndMarked = 0;
    let notVisited = 0;

    drillQuestions.forEach((q, idx) => {
      const hasAns = answers[q.id] !== undefined && answers[q.id] !== '';
      const isMarked = markedSet.has(q.id);
      const isVisited = visitedSet.has(idx);

      if (!isVisited) notVisited += 1;
      else if (hasAns && isMarked) answeredAndMarked += 1;
      else if (hasAns) answered += 1;
      else if (isMarked) markedOnly += 1;
      else notAnswered += 1;
    });

    return { answered, notAnswered, markedOnly, answeredAndMarked, notVisited };
  })();

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 dark:bg-slate-950 flex flex-col overflow-y-auto">
      {/* Top Simulator Header */}
      <header className="sticky top-0 z-10 bg-slate-900 text-white px-4 sm:px-6 py-3 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <Timer className="w-5 h-5 text-emerald-400" />
          <div>
            <h2 className="text-sm font-black">
              {currentExam?.id?.toUpperCase()} Timed Mini-Mock Simulator
            </h2>
            <span className="text-[11px] text-slate-400">
              {phase === 'running'
                ? `${activePreset.label} • Question ${currentIndex + 1} of ${drillQuestions.length}`
                : 'TCS iON Question Palette & Exam Timer'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {phase === 'running' && (
            <>
              <div
                className={`px-3 py-1.5 rounded-xl font-mono text-sm font-black tabular-nums border ${
                  secondsLeft <= 60
                    ? 'bg-rose-950/70 border-rose-600 text-rose-300 animate-pulse'
                    : secondsLeft <= 180
                      ? 'bg-amber-950/60 border-amber-600 text-amber-300'
                      : 'bg-slate-800 border-slate-700 text-emerald-300'
                }`}
              >
                {formatDuration(secondsLeft)}
              </div>

              <button
                type="button"
                onClick={() => setIsCalcOpen((prev) => !prev)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-amber-300" />
                <span className="hidden sm:inline">Calculator</span>
              </button>

              <button
                type="button"
                onClick={finishDrill}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Submit Drill
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            title="Exit Simulator"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <div className="max-w-3xl w-full mx-auto p-6 space-y-6 my-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg space-y-5">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Configure Timed Drill
              </h3>
              <p className="text-xs text-slate-400">
                Choose a preset simulation format. Every attempt and per-question timing feeds into
                your analytics & Mistake Notebook.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {presets.map((preset) => {
                const isSelected = selectedPresetId === preset.id;
                const count = resolveDrillPool(preset).length;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedPresetId(preset.id)}
                    className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                    }`}
                  >
                    <span className="text-xs font-black text-slate-900 dark:text-white block mb-1">
                      {preset.label}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-2">
                      {preset.description}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400">
                      {count} Qs Ready
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedPresetId === 'sectional-40' && (
              <div>
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1.5">
                  Select Target Section for 40-min Simulator:
                </label>
                <div className="flex flex-wrap gap-2">
                  {(currentExam?.sections || []).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedSectionFor40(s.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                        selectedSectionFor40 === s.id
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {s.shortName} — {s.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-500 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartDrill}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Start Simulation ({resolveDrillPool(activePreset).length} Qs)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RUNNING PHASE (TCS iON Palette Layout) */}
      {phase === 'running' && currentQ && (
        <div className="max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
          {/* Question & Optional Set Passage Area */}
          <div className="lg:col-span-9 space-y-4">
            <div
              className={`grid grid-cols-1 ${
                currentGroup ? 'md:grid-cols-2' : ''
              } gap-5 items-start`}
            >
              {currentGroup && <SetPassageBox group={currentGroup} />}

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                      Q{currentIndex + 1} / {drillQuestions.length}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {currentQ.topicName}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {currentQ.type}
                  </span>
                </div>

                <div className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  <MathText text={currentQ.question} />
                </div>

                {currentQ.type === 'MCQ' ? (
                  <QuestionOptions
                    options={currentQ.options}
                    correctAnswer={currentQ.correctAnswer}
                    currentAnswer={answers[currentQ.id] ?? ''}
                    isSubmitted={false}
                    onSelectOption={(optIdx) =>
                      setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))
                    }
                  />
                ) : (
                  <QuestionTitaInput
                    currentAnswer={answers[currentQ.id] ?? ''}
                    isSubmitted={false}
                    onChangeAnswer={(val) =>
                      setAnswers((prev) => ({ ...prev, [currentQ.id]: val }))
                    }
                  />
                )}

                {/* Simulator Action Bar */}
                <div className="flex items-center justify-between flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleMarkAndNext}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-xs font-bold cursor-pointer"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>
                        {markedSet.has(currentQ.id) ? 'Unmark & Next' : 'Mark for Review & Next'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearResponse}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Clear Response
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIndex === 0}
                      onClick={() => navigateToIndex(currentIndex - 1)}
                      className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        currentIndex < drillQuestions.length - 1
                          ? navigateToIndex(currentIndex + 1)
                          : finishDrill()
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                    >
                      <span>
                        {currentIndex < drillQuestions.length - 1
                          ? 'Save & Next'
                          : 'Save & Finish'}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TCS iON Question Palette Sidebar */}
          <aside className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 h-fit">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
              TCS iON Question Palette
            </h3>

            {/* Status Legend */}
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">
                  {paletteCounts.answered}
                </span>
                <span className="text-slate-600 dark:text-slate-300">Answered</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold">
                  {paletteCounts.notAnswered}
                </span>
                <span className="text-slate-600 dark:text-slate-300">Not Answered</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-purple-600 text-white flex items-center justify-center text-[10px] font-bold">
                  {paletteCounts.markedOnly}
                </span>
                <span className="text-slate-600 dark:text-slate-300">Marked</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-purple-600 ring-2 ring-emerald-400 text-white flex items-center justify-center text-[10px] font-bold">
                  {paletteCounts.answeredAndMarked}
                </span>
                <span className="text-slate-600 dark:text-slate-300">Ans & Marked</span>
              </div>
              <div className="flex items-center gap-1.5 col-span-2">
                <span className="w-4 h-4 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center text-[10px] font-bold">
                  {paletteCounts.notVisited}
                </span>
                <span className="text-slate-600 dark:text-slate-300">Not Visited</span>
              </div>
            </div>

            {/* Numbered Palette Tiles */}
            <div className="grid grid-cols-5 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              {drillQuestions.map((q, idx) => {
                const hasAns = answers[q.id] !== undefined && answers[q.id] !== '';
                const isMarked = markedSet.has(q.id);
                const isVisited = visitedSet.has(idx);
                const isCurrent = idx === currentIndex;

                let tileClass =
                  'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';

                if (isVisited) {
                  if (hasAns && isMarked) {
                    tileClass = 'bg-purple-600 text-white border-emerald-400 ring-2 ring-emerald-400';
                  } else if (hasAns) {
                    tileClass = 'bg-emerald-600 text-white border-emerald-600';
                  } else if (isMarked) {
                    tileClass = 'bg-purple-600 text-white border-purple-600';
                  } else {
                    tileClass = 'bg-rose-500 text-white border-rose-500';
                  }
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => navigateToIndex(idx)}
                    className={`h-9 rounded-lg border text-xs font-black transition cursor-pointer ${tileClass} ${
                      isCurrent ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* SUMMARY PHASE */}
      {phase === 'summary' && summaryStats && (
        <div className="max-w-4xl w-full mx-auto p-6 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    Mini-Mock Scorecard Summary
                  </h3>
                  <span className="text-xs text-slate-400">
                    Time Used: {formatDuration(summaryStats.timeUsedSec)} • Results recorded to
                    Practice Telemetry
                  </span>
                </div>
              </div>

              {summaryStats.wrongIds.length > 0 && onSendMistakesToNotebook && (
                <button
                  type="button"
                  disabled={mistakesSent}
                  onClick={() => {
                    onSendMistakesToNotebook(summaryStats.wrongIds);
                    setMistakesSent(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  <BookmarkPlus className="w-4 h-4" />
                  <span>
                    {mistakesSent
                      ? `${summaryStats.wrongIds.length} Mistakes Queued in Notebook`
                      : `Bookmark ${summaryStats.wrongIds.length} Mistakes to Notebook`}
                  </span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900">
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 block">
                  Net Score
                </span>
                <span className="text-2xl font-black text-indigo-700 dark:text-indigo-200">
                  {summaryStats.netScore}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 block">
                  Correct
                </span>
                <span className="text-2xl font-black text-emerald-700 dark:text-emerald-200">
                  {summaryStats.correct}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900">
                <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 block">
                  Incorrect
                </span>
                <span className="text-2xl font-black text-rose-700 dark:text-rose-200">
                  {summaryStats.incorrect}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-500 block">Accuracy</span>
                <span className="text-2xl font-black text-slate-800 dark:text-slate-100">
                  {summaryStats.accuracy}%
                </span>
              </div>
            </div>

            {/* Question Breakdown */}
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto border rounded-xl border-slate-200 dark:border-slate-800">
              {summaryStats.rows.map((row, idx) => (
                <div
                  key={row.q.id}
                  className="px-4 py-2.5 flex items-center justify-between text-xs gap-3"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {row.status === 'correct' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : row.status === 'incorrect' ? (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0" />
                    )}
                    <span className="font-bold text-slate-700 dark:text-slate-200 shrink-0">
                      Q{idx + 1}
                    </span>
                    <span className="truncate text-slate-500 dark:text-slate-400">
                      {row.q.topicName}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 tabular-nums">
                    <span className="text-slate-400">{formatDuration(row.timeSpentSec)}</span>
                    <span
                      className={`font-bold capitalize ${
                        row.status === 'correct'
                          ? 'text-emerald-600'
                          : row.status === 'incorrect'
                            ? 'text-rose-600'
                            : 'text-slate-400'
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Run Another Drill
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mouse-Only Calculator inside Simulator */}
      <CatCalculatorModal isOpen={isCalcOpen} onClose={() => setIsCalcOpen(false)} />
    </div>
  );
};
