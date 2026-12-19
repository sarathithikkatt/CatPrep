import React, { useState, useMemo } from 'react';
import { X } from 'lucide-react';
import { calcSectionScore, computeMockSummary } from './mocksHelper';
import { useFeedback } from '../../context/feedbackContextObject';
import { useEscapeKey } from '../../hooks/useEscapeKey';

const EXAM_PLATFORMS = {
  cat: ['IMS SimCAT', 'TIME AIMCAT', 'CL PRIME', 'Cracku Mocks', 'Sectional Test', 'Other'],
  xat: ['XAT Official PYQ', 'Cracku XAT Mock', 'IMS XAT Test', 'TIME XAT Mock', 'Other'],
  gmat: ['GMAT Official Starter/Practice', 'GMAT Club Test', 'Manhattan Prep', 'Other']
};

const buildInitialSectionState = (examConfig) => {
  const examId = examConfig?.id || 'cat';
  const sections = examConfig?.scoringModel?.sections || ['VARC', 'DILR', 'QA'];

  if (examId === 'xat') {
    const totals = { valr: 26, dm: 21, qadi: 28 };
    const state = {};
    sections.forEach((secName) => {
      const key = secName.toLowerCase();
      state[key] = {
        total: totals[key] || 25,
        attempted: 18,
        correct: 13,
        incorrectMcq: 5,
        incorrectTita: 0,
        capabilityMarks: 16
      };
    });
    return state;
  }

  if (examId === 'gmat') {
    const totals = { qr: 21, vr: 23, di: 20 };
    const state = {};
    sections.forEach((secName) => {
      const key = secName.toLowerCase();
      state[key] = {
        total: totals[key] || 21,
        attempted: totals[key] || 21,
        correct: 16,
        incorrectMcq: 5,
        incorrectTita: 0,
        scaledScore: 82,
        capabilityMarks: 85
      };
    });
    return state;
  }

  // CAT default
  const totals = { varc: 24, dilr: 20, qa: 22 };
  const defaults = {
    varc: {
      total: 24,
      attempted: 18,
      correct: 13,
      incorrectMcq: 4,
      incorrectTita: 1,
      capabilityMarks: 45
    },
    dilr: {
      total: 20,
      attempted: 12,
      correct: 9,
      incorrectMcq: 3,
      incorrectTita: 0,
      capabilityMarks: 36
    },
    qa: {
      total: 22,
      attempted: 14,
      correct: 11,
      incorrectMcq: 2,
      incorrectTita: 1,
      capabilityMarks: 42
    }
  };
  const state = {};
  sections.forEach((secName) => {
    const key = secName.toLowerCase();
    state[key] = defaults[key] || {
      total: totals[key] || 22,
      attempted: 14,
      correct: 10,
      incorrectMcq: 3,
      incorrectTita: 1,
      capabilityMarks: 38
    };
  });
  return state;
};

const buildSectionStateFromMock = (examConfig, editingMock) => {
  const defaults = buildInitialSectionState(examConfig);
  if (!editingMock?.sections) return defaults;
  const merged = { ...defaults };
  for (const [key, baseSec] of Object.entries(defaults)) {
    const existing = editingMock.sections[key];
    if (existing) {
      merged[key] = {
        ...baseSec,
        ...existing
      };
    }
  }
  return merged;
};

/**
 * Schema-driven modal dialog for logging or editing CAT, XAT, and GMAT Focus mock report cards.
 */
export const LogMockModal = ({ isOpen, onClose, currentExam, onSaveMock, editingMock = null }) => {
  const examId = editingMock?.examId || currentExam?.id || 'cat';
  const scoringModel = currentExam?.scoringModel || {
    type: 'raw',
    maxScore: 198,
    correct: 3,
    mcqWrong: -1,
    titaWrong: 0,
    sections: ['VARC', 'DILR', 'QA']
  };
  const platforms = EXAM_PLATFORMS[examId] || EXAM_PLATFORMS.cat;

  const { toast } = useFeedback();
  const [todayStr] = useState(() => new Date().toISOString().split('T')[0]);
  const [mockName, setMockName] = useState(editingMock?.name || '');
  const [formError, setFormError] = useState(null);
  const [platform, setPlatform] = useState(editingMock?.platform || platforms[0]);
  const [dateTaken, setDateTaken] = useState(() => editingMock?.date || todayStr);
  const [sectionData, setSectionData] = useState(() =>
    editingMock
      ? buildSectionStateFromMock(currentExam, editingMock)
      : buildInitialSectionState(currentExam)
  );
  const syncKey = `${isOpen}-${examId}-${editingMock?.id || 'new'}`;
  const [prevSyncKey, setPrevSyncKey] = useState(syncKey);

  if (prevSyncKey !== syncKey) {
    setPrevSyncKey(syncKey);
    if (editingMock) {
      setMockName(editingMock.name || '');
      setPlatform(editingMock.platform || platforms[0]);
      setDateTaken(editingMock.date || todayStr);
      setSectionData(buildSectionStateFromMock(currentExam, editingMock));
    } else {
      setMockName('');
      setPlatform((EXAM_PLATFORMS[examId] || EXAM_PLATFORMS.cat)[0]);
      setSectionData(buildInitialSectionState(currentExam));
    }
    setFormError(null);
  }

  const summary = useMemo(
    () => computeMockSummary(currentExam, sectionData),
    [currentExam, sectionData]
  );

  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  const handleUpdateSection = (secKey, field, val) => {
    let num = Math.max(0, parseInt(val, 10) || 0);
    if (
      scoringModel.type === 'scaled' &&
      (field === 'scaledScore' || field === 'capabilityMarks')
    ) {
      num = Math.max(scoringModel.sectionMin ?? 60, Math.min(scoringModel.sectionMax ?? 90, num));
    }
    setSectionData((prev) => ({
      ...prev,
      [secKey]: {
        ...prev[secKey],
        [field]: num
      }
    }));
  };

  const handleSubmit = () => {
    if (!mockName.trim()) {
      const msg = `Please enter a mock test name (e.g., ${examId.toUpperCase()} Mock 1)`;
      setFormError(msg);
      toast.warning(msg);
      return;
    }
    setFormError(null);

    onSaveMock({
      id: editingMock?.id || `mock-${Date.now()}`,
      examId,
      name: mockName.trim(),
      platform,
      date: dateTaken,
      scoringType: summary.scoringType,
      maxScore: summary.maxScore,
      sections: summary.sectionResults,
      totalScore: summary.totalScore,
      totalAttempted: summary.totalAttempted,
      totalCorrect: summary.totalCorrect,
      totalQuestions: summary.totalQuestions,
      totalCapability: summary.totalCapability,
      panicDelta: summary.panicDelta,
      unattemptedInfo: summary.unattemptedInfo,
      accuracy: summary.accuracy,
      percentileEstimate: summary.percentileEstimate,
      updatedAt: new Date().toISOString()
    });

    if (!editingMock) {
      setMockName('');
    }
    onClose();
  };

  const isScaled = scoringModel.type === 'scaled';
  const hasUnattemptedPenalty = scoringModel.unattemptedFreeLimit !== undefined;
  const hasTita = scoringModel.titaWrong !== undefined && !isScaled && examId === 'cat';

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
      >
        <div className="flex items-center justify-between border-b pb-3 border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {editingMock
                ? `Edit & Update Autopsy: ${editingMock.name}`
                : `Log ${examId.toUpperCase()} Mock Report Card`}
            </h2>
            <span className="text-[11px] text-slate-400">
              {isScaled
                ? `GMAT Focus Scaled Scoring (${scoringModel.minScore}–${scoringModel.maxScore})`
                : hasUnattemptedPenalty
                  ? `XAT Scoring (+${scoringModel.correct} / ${scoringModel.mcqWrong}, ${scoringModel.unattemptedPenalty} per skip > ${scoringModel.unattemptedFreeLimit})`
                  : `CAT Scoring (+${scoringModel.correct} / ${scoringModel.mcqWrong} / 0 TITA)`}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* General Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
              Mock Name
            </label>
            <input
              type="text"
              placeholder={examId === 'cat' ? 'e.g. SimCAT 4' : `${examId.toUpperCase()} Mock 1`}
              value={mockName}
              onChange={(e) => {
                setMockName(e.target.value);
                if (formError) setFormError(null);
              }}
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold"
            />
            {formError && (
              <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1">
                {formError}
              </p>
            )}
          </div>

          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
              Test Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold cursor-pointer"
            >
              {platforms.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
              Date Taken
            </label>
            <input
              type="date"
              value={dateTaken}
              onChange={(e) => setDateTaken(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold"
            />
          </div>
        </div>

        {/* Schema-Driven Sectional Entries */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            {isScaled
              ? 'Sectional Scaled Scores (60–90) & Accuracy'
              : `Sectional Marks Entry (+${scoringModel.correct} correct, ${scoringModel.mcqWrong} wrong)`}
          </span>

          {(scoringModel.sections || []).map((secLabel) => {
            const secKey = secLabel.toLowerCase();
            const sec = sectionData[secKey] || {};
            const currentSecScore = calcSectionScore(sec, scoringModel);

            return (
              <div
                key={secKey}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {secLabel} Section ({sec.total || 0} Qs)
                  </span>
                  <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                    {isScaled
                      ? `Scaled: ${currentSecScore} / 90`
                      : `Net Score: ${currentSecScore} Marks`}
                  </span>
                </div>

                {isScaled ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-0.5">Attempted</span>
                      <input
                        type="number"
                        value={sec.attempted}
                        onChange={(e) => handleUpdateSection(secKey, 'attempted', e.target.value)}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-600 block mb-0.5">Correct</span>
                      <input
                        type="number"
                        value={sec.correct}
                        onChange={(e) => handleUpdateSection(secKey, 'correct', e.target.value)}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-emerald-600"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-indigo-600 block mb-0.5">
                        Scaled (60-90)
                      </span>
                      <input
                        type="number"
                        min={60}
                        max={90}
                        value={sec.scaledScore}
                        onChange={(e) => handleUpdateSection(secKey, 'scaledScore', e.target.value)}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-indigo-600"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-amber-600 block mb-0.5">
                        Untimed Cap. (60-90)
                      </span>
                      <input
                        type="number"
                        min={60}
                        max={90}
                        value={sec.capabilityMarks}
                        onChange={(e) =>
                          handleUpdateSection(secKey, 'capabilityMarks', e.target.value)
                        }
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-amber-600"
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    className={`grid grid-cols-2 ${
                      hasTita ? 'sm:grid-cols-5' : 'sm:grid-cols-4'
                    } gap-2 text-xs`}
                  >
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-0.5">Attempted</span>
                      <input
                        type="number"
                        value={sec.attempted}
                        onChange={(e) => handleUpdateSection(secKey, 'attempted', e.target.value)}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-600 block mb-0.5">
                        Correct (+{scoringModel.correct})
                      </span>
                      <input
                        type="number"
                        value={sec.correct}
                        onChange={(e) => handleUpdateSection(secKey, 'correct', e.target.value)}
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-emerald-600"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-rose-600 block mb-0.5">
                        MCQ Wrong ({scoringModel.mcqWrong})
                      </span>
                      <input
                        type="number"
                        value={sec.incorrectMcq}
                        onChange={(e) =>
                          handleUpdateSection(secKey, 'incorrectMcq', e.target.value)
                        }
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-rose-600"
                      />
                    </div>
                    {hasTita && (
                      <div>
                        <span className="text-[10px] text-amber-600 block mb-0.5">
                          TITA Wrong (0)
                        </span>
                        <input
                          type="number"
                          value={sec.incorrectTita}
                          onChange={(e) =>
                            handleUpdateSection(secKey, 'incorrectTita', e.target.value)
                          }
                          className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-amber-600"
                        />
                      </div>
                    )}
                    <div>
                      <span className="text-[10px] text-indigo-500 block mb-0.5">Untimed Cap.</span>
                      <input
                        type="number"
                        value={sec.capabilityMarks}
                        onChange={(e) =>
                          handleUpdateSection(secKey, 'capabilityMarks', e.target.value)
                        }
                        className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-indigo-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* XAT Unattempted Penalty Info */}
        {hasUnattemptedPenalty && (
          <div className="px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs flex items-center justify-between flex-wrap gap-2">
            <span className="text-amber-900 dark:text-amber-300 font-semibold">
              Unattempted: {summary.unattemptedInfo.unattempted} Qs (First{' '}
              {scoringModel.unattemptedFreeLimit} free, {summary.unattemptedInfo.excessUnattempted}{' '}
              penalized)
            </span>
            <span className="font-extrabold text-rose-600 dark:text-rose-400">
              Skip Penalty: {summary.unattemptedInfo.penalty} Marks
            </span>
          </div>
        )}

        {/* Total Summary Footer */}
        <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 flex items-center justify-between text-xs">
          <div>
            <span className="text-slate-500 block">
              {isScaled ? 'Composite Scaled Score:' : 'Total Timed Score:'}
            </span>
            <span className="text-xl font-black text-indigo-700 dark:text-indigo-300">
              {summary.totalScore} / {scoringModel.maxScore} {isScaled ? 'pts' : 'Marks'}
            </span>
          </div>
          <div className="text-right">
            <span className="text-slate-500 block">Percentile Benchmark:</span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              {summary.percentileEstimate}
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-500 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm cursor-pointer transition"
          >
            {editingMock ? 'Update Scorecard' : 'Save Scorecard'}
          </button>
        </div>
      </div>
    </div>
  );
};
