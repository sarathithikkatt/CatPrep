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
  Award,
  Lock,
  Shuffle
} from 'lucide-react';
import { questionGroups } from '../../data/questionsData';
import { MathText } from '../MathText';
import { QuestionDiagram } from './QuestionDiagram';
import { QuestionOptions } from './QuestionOptions';
import { QuestionTitaInput } from './QuestionTitaInput';
import { CatCalculatorModal } from './CatCalculatorModal';
import { formatDuration } from '../../hooks/useQuestionTimer';
import { useMediaBlobUrl } from '../../hooks/useMediaBlobUrl';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import {
  buildSimulatorPresets,
  resolveSimulatorPlan,
  computeSimulatorSummary
} from './simulatorHelpers';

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
                  <th
                    key={i}
                    className="px-2.5 py-1.5 border-b border-slate-200 dark:border-slate-700"
                  >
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
      {group.diagram && <QuestionDiagram diagram={group.diagram} />}
    </div>
  );
};

/**
 * Timed Mini-Mock & Full-Length Multi-Section Exam Simulator with locked section transitions,
 * TCS iON 5-state palette, shuffled/unattempted builders, CAT calculator, and exam-specific scoring.
 */
export const TimedDrillMode = ({
  isOpen,
  onClose,
  currentExam,
  allQuestions = [],
  questionAttempts = {},
  onCommitDrillResults,
  onSendMistakesToNotebook
}) => {
  const examId = currentExam?.id || 'cat';
  const examQuestions = useMemo(
    () => allQuestions.filter((q) => !q.examId || q.examId === examId),
    [allQuestions, examId]
  );

  const presets = useMemo(() => buildSimulatorPresets(currentExam), [currentExam]);

  const availableTopics = useMemo(() => {
    const seen = new Map();
    for (const sec of currentExam?.sections || []) {
      for (const mod of sec.modules || []) {
        for (const top of mod.topics || []) {
          if (!seen.has(top.id)) {
            seen.set(top.id, { id: top.id, title: top.title, sectionId: sec.id });
          }
        }
      }
    }
    return Array.from(seen.values());
  }, [currentExam]);

  const [selectedPresetId, setSelectedPresetId] = useState('qa-sprint');
  const [selectedSectionFor40, setSelectedSectionFor40] = useState(
    currentExam?.sections?.[0]?.id || 'qa'
  );
  const [selectedTopicId, setSelectedTopicId] = useState('all');
  const [poolOrder, setPoolOrder] = useState('sequential'); // 'sequential' | 'unattempted' | 'shuffled'

  const [phase, setPhase] = useState('setup'); // setup | running | summary
  const [sectionsPlan, setSectionsPlan] = useState([]);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [drillQuestions, setDrillQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedSet, setMarkedSet] = useState(() => new Set());
  const [visitedBySection, setVisitedBySection] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [elapsedTotalSec, setElapsedTotalSec] = useState(0);
  const [finalTimings, setFinalTimings] = useState({});
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [mistakesSent, setMistakesSent] = useState(false);

  const [prevOpen, setPrevOpen] = useState(isOpen);
  if (prevOpen !== isOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      setPhase('setup');
      setSelectedSectionFor40(currentExam?.sections?.[0]?.id || 'qa');
      setSelectedTopicId('all');
      setMistakesSent(false);
      setIsCalcOpen(false);
      setFinalTimings({});
    }
  }

  const perQuestionSecRef = useRef({});
  const activeSectionRef = useRef(0);
  const currentIndexRef = useRef(0);
  const elapsedTotalRef = useRef(0);

  const activePreset = presets.find((p) => p.id === selectedPresetId) || presets[0];

  const activeSection = sectionsPlan[activeSectionIndex] || null;
  const activeSectionQuestions = useMemo(() => activeSection?.questions || [], [activeSection]);

  const finishDrill = useCallback(() => {
    const capturedTimings = { ...perQuestionSecRef.current };
    setFinalTimings(capturedTimings);
    setElapsedTotalSec(elapsedTotalRef.current);
    setPhase('summary');
    setIsCalcOpen(false);
    if (onCommitDrillResults) {
      onCommitDrillResults(drillQuestions, answers, capturedTimings);
    }
  }, [drillQuestions, answers, onCommitDrillResults]);

  const advanceToNextSectionOrFinish = useCallback(() => {
    const curSecIdx = activeSectionRef.current;
    if (curSecIdx < sectionsPlan.length - 1) {
      const nextIdx = curSecIdx + 1;
      const nextSec = sectionsPlan[nextIdx];
      activeSectionRef.current = nextIdx;
      currentIndexRef.current = 0;
      setActiveSectionIndex(nextIdx);
      setCurrentIndex(0);
      setVisitedBySection((prev) => ({
        ...prev,
        [nextIdx]: new Set([0])
      }));
      setSecondsLeft(nextSec.durationSec);
    } else {
      finishDrill();
    }
  }, [sectionsPlan, finishDrill]);

  // Simulation countdown + per-question time accumulation
  useEffect(() => {
    if (!isOpen || phase !== 'running') return undefined;

    const timerId = setInterval(() => {
      const sec = sectionsPlan[activeSectionRef.current];
      const activeQ = sec?.questions?.[currentIndexRef.current];
      if (activeQ) {
        perQuestionSecRef.current[activeQ.id] = (perQuestionSecRef.current[activeQ.id] || 0) + 1;
      }
      elapsedTotalRef.current += 1;

      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          advanceToNextSectionOrFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isOpen, phase, activeSectionIndex, sectionsPlan, advanceToNextSectionOrFinish]);

  // Allow Escape to close setup or summary safely, but block accidental Escape exit during active timed runs
  useEscapeKey(isOpen && phase !== 'running' && !isCalcOpen, onClose);

  if (!isOpen) return null;

  const resolvePreviewCount = (preset) =>
    resolveSimulatorPlan({
      preset,
      examQuestions,
      questionAttempts,
      selectedSectionFor40,
      selectedTopicId,
      poolOrder: 'sequential'
    }).allQuestions.length;

  const handleStartDrill = () => {
    const plan = resolveSimulatorPlan({
      preset: activePreset,
      examQuestions,
      questionAttempts,
      selectedSectionFor40,
      selectedTopicId,
      poolOrder
    });

    if (plan.allQuestions.length === 0 || plan.sectionsPlan.length === 0) return;

    setSectionsPlan(plan.sectionsPlan);
    setActiveSectionIndex(0);
    activeSectionRef.current = 0;
    setDrillQuestions(plan.allQuestions);
    setCurrentIndex(0);
    currentIndexRef.current = 0;
    setAnswers({});
    setMarkedSet(new Set());
    setVisitedBySection({ 0: new Set([0]) });
    setSecondsLeft(plan.sectionsPlan[0].durationSec);
    elapsedTotalRef.current = 0;
    setElapsedTotalSec(0);
    setFinalTimings({});
    perQuestionSecRef.current = {};
    setMistakesSent(false);
    setPhase('running');
  };

  const navigateToIndex = (nextIdx) => {
    if (nextIdx < 0 || nextIdx >= activeSectionQuestions.length) return;
    currentIndexRef.current = nextIdx;
    setCurrentIndex(nextIdx);
    setVisitedBySection((prev) => {
      const existing = prev[activeSectionIndex] || new Set([0]);
      return {
        ...prev,
        [activeSectionIndex]: new Set([...existing, nextIdx])
      };
    });
  };

  const handleToggleMarkAndNext = () => {
    const qid = activeSectionQuestions[currentIndex]?.id;
    if (qid) {
      setMarkedSet((prev) => {
        const next = new Set(prev);
        if (next.has(qid)) next.delete(qid);
        else next.add(qid);
        return next;
      });
    }
    if (currentIndex < activeSectionQuestions.length - 1) {
      navigateToIndex(currentIndex + 1);
    }
  };

  const handleClearResponse = () => {
    const qid = activeSectionQuestions[currentIndex]?.id;
    if (!qid) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[qid];
      return next;
    });
  };

  const summaryStats =
    phase === 'summary'
      ? computeSimulatorSummary({
          currentExam,
          sectionsPlan,
          drillQuestions,
          answers,
          finalTimings,
          timeUsedSec: elapsedTotalSec,
          presetMode: activePreset?.mode
        })
      : null;

  const currentQ = activeSectionQuestions[currentIndex];
  const currentGroup = currentQ?.groupId ? questionGroups[currentQ.groupId] : null;
  const activeVisited = visitedBySection[activeSectionIndex] || new Set([0]);
  const hasMoreLockedSections = activeSectionIndex < sectionsPlan.length - 1;

  // TCS iON Palette Counts scoped to active section
  const paletteCounts = (() => {
    let answered = 0;
    let notAnswered = 0;
    let markedOnly = 0;
    let answeredAndMarked = 0;
    let notVisited = 0;

    activeSectionQuestions.forEach((q, idx) => {
      const hasAns = answers[q.id] !== undefined && answers[q.id] !== '';
      const isMarked = markedSet.has(q.id);
      const isVisited = activeVisited.has(idx);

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
      <header className="sticky top-0 z-10 bg-slate-900 text-white px-4 sm:px-6 py-3 flex items-center justify-between gap-2 border-b border-slate-800">
        <div className="flex items-center gap-2.5 min-w-0">
          <Timer className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="min-w-0">
            <h2 className="text-sm font-black truncate">
              {currentExam?.id?.toUpperCase()} Exam & Drill Simulator
            </h2>
            <span className="text-[11px] text-slate-400 block truncate">
              {phase === 'running' && activeSection
                ? `${activeSection.label} Section • Question ${currentIndex + 1} of ${activeSectionQuestions.length}`
                : 'TCS iON Question Palette & Multi-Section Simulator'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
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

              {hasMoreLockedSections ? (
                <button
                  type="button"
                  onClick={advanceToNextSectionOrFinish}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  Submit Section →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishDrill}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  Submit Drill
                </button>
              )}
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

      {/* Locked Section Stepper Bar (shown during multi-section mocks) */}
      {phase === 'running' && sectionsPlan.length > 1 && (
        <div className="bg-slate-800/95 text-white px-4 sm:px-6 py-2 border-b border-slate-700 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-[11px] font-bold text-slate-400 shrink-0">
            Sequential Sections:
          </span>
          {sectionsPlan.map((sec, idx) => {
            const isCompleted = idx < activeSectionIndex;
            const isActive = idx === activeSectionIndex;
            const isLockedUpcoming = idx > activeSectionIndex;
            return (
              <div
                key={sec.sectionId}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold shrink-0 ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : isCompleted
                      ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/60'
                      : 'bg-slate-900/60 text-slate-400 border border-slate-700'
                }`}
              >
                {(isCompleted || isLockedUpcoming) && <Lock className="w-3 h-3" />}
                <span>
                  {idx + 1}. {sec.label} ({sec.questions.length} Qs)
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <div className="max-w-4xl w-full mx-auto p-6 space-y-6 my-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg space-y-5">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Configure Timed Drill
              </h3>
              <p className="text-xs text-slate-400">
                Choose a mini-sprint, 40-min sectional, or full-length multi-section exam
                simulation. Every attempt and per-question timing feeds into your analytics &
                Mistake Notebook.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {presets.map((preset) => {
                const isSelected = selectedPresetId === preset.id;
                const count = resolvePreviewCount(preset);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedPresetId(preset.id)}
                    className={`p-4 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-black text-slate-900 dark:text-white block mb-1">
                        {preset.label}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-2 leading-relaxed">
                        {preset.description}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 w-fit">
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

            {/* Drill Pool Ordering & Topic Targeting */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                  <Shuffle className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Question Ordering</span>
                </label>
                <select
                  value={poolOrder}
                  onChange={(e) => setPoolOrder(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <option value="sequential">Sequential (Bank Order)</option>
                  <option value="unattempted">Unattempted Questions First</option>
                  <option value="shuffled">Shuffled (Sets Kept Intact)</option>
                </select>
              </div>

              {activePreset?.mode !== 'full-mock' && (
                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">
                    Optional Topic Focus
                  </label>
                  <select
                    value={selectedTopicId}
                    onChange={(e) => setSelectedTopicId(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <option value="all">All Topics in Section</option>
                    {availableTopics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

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
                <span>Start Simulation ({resolvePreviewCount(activePreset)} Qs)</span>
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
                      Q{currentIndex + 1} / {activeSectionQuestions.length}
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

                {currentQ.diagram && <QuestionDiagram diagram={currentQ.diagram} />}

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
                        currentIndex < activeSectionQuestions.length - 1
                          ? navigateToIndex(currentIndex + 1)
                          : advanceToNextSectionOrFinish()
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                    >
                      <span>
                        {currentIndex < activeSectionQuestions.length - 1
                          ? 'Save & Next'
                          : hasMoreLockedSections
                            ? 'Save & Next Section'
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
              {activeSectionQuestions.map((q, idx) => {
                const hasAns = answers[q.id] !== undefined && answers[q.id] !== '';
                const isMarked = markedSet.has(q.id);
                const isVisited = activeVisited.has(idx);
                const isCurrent = idx === currentIndex;

                let tileClass =
                  'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';

                if (isVisited) {
                  if (hasAns && isMarked) {
                    tileClass =
                      'bg-purple-600 text-white border-emerald-400 ring-2 ring-emerald-400';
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
                      isCurrent
                        ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900'
                        : ''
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
                    {activePreset?.mode === 'full-mock'
                      ? `${currentExam?.id?.toUpperCase()} Full-Mock Scorecard Summary`
                      : 'Mini-Mock Scorecard Summary'}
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
                  {summaryStats.scoreLabel}
                </span>
                <span className="text-2xl font-black text-indigo-700 dark:text-indigo-200">
                  {summaryStats.scaledScoreEstimate !== null
                    ? summaryStats.scaledScoreEstimate
                    : summaryStats.netScore}
                </span>
                {summaryStats.unattemptedPenalty < 0 && (
                  <span className="text-[10px] text-rose-500 font-bold block mt-0.5">
                    incl. {summaryStats.unattemptedPenalty} skip penalty
                  </span>
                )}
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

            {/* Sectional Breakdown (for multi-section or single-section clarity) */}
            {summaryStats.sectionBreakdown.length > 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {summaryStats.sectionBreakdown.map((sec) => (
                  <div
                    key={sec.sectionId}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold mb-1">
                      <span className="text-slate-800 dark:text-slate-200">{sec.label}</span>
                      <span className="text-indigo-600 dark:text-indigo-400">
                        {sec.scaledEstimate !== undefined
                          ? `${sec.scaledEstimate} pts`
                          : `${sec.rawScore} marks`}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {sec.correct}✓ / {sec.incorrect}✗ / {sec.unattempted} skip
                    </span>
                  </div>
                ))}
              </div>
            )}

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
