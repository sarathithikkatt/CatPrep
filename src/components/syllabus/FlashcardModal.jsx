import React, { useState, useMemo } from 'react';
import {
  Layers,
  RotateCw,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2
} from 'lucide-react';
import { Modal } from '../common/Modal';

/**
 * 5-Minute Formula & Shortcut Flashcard Mode combining syllabus cheatsheets
 * with user-created custom formula notes and saved mistake recall cards.
 */
export const FlashcardModal = ({
  isOpen,
  onClose,
  currentExam,
  topicProgress = {},
  customFlashcards = [],
  onUpdateTopicProgress,
  onAddCustomFlashcard,
  onDeleteCustomFlashcard
}) => {
  const [sectionFilter, setSectionFilter] = useState('all');
  const [onlyRevisionDue, setOnlyRevisionDue] = useState(false);
  const [onlyCustom, setOnlyCustom] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newFormula, setNewFormula] = useState('');
  const [newSectionId, setNewSectionId] = useState(currentExam?.sections?.[0]?.id || 'qa');

  const examId = currentExam?.id || 'cat';

  const deck = useMemo(() => {
    const cards = [];
    const sectionMetaMap = new Map(
      (currentExam?.sections || []).map((s) => [s.id, s.shortName || s.id.toUpperCase()])
    );

    // 1. Personal / Mistake-derived custom flashcards
    for (const custom of customFlashcards) {
      if (custom.examId && custom.examId !== examId) continue;
      if (sectionFilter !== 'all' && custom.sectionId !== sectionFilter) continue;
      cards.push({
        ...custom,
        isCustom: true,
        sectionShortName: sectionMetaMap.get(custom.sectionId) || 'CUSTOM',
        moduleTitle: 'Personal Formula / Mistake Card',
        weightage: 'Personal Card',
        status: 'in_progress'
      });
    }

    if (onlyCustom) return cards;

    // 2. Built-in syllabus keyConcepts deck
    for (const sec of currentExam?.sections || []) {
      if (sectionFilter !== 'all' && sec.id !== sectionFilter) continue;
      for (const mod of sec.modules || []) {
        for (const topic of mod.topics || []) {
          const prog = topicProgress[topic.id];
          if (onlyRevisionDue && prog?.status !== 'revision' && prog?.status !== 'in_progress') {
            continue;
          }
          if (topic.keyConcepts) {
            cards.push({
              ...topic,
              isCustom: false,
              sectionId: sec.id,
              sectionShortName: sec.shortName,
              moduleTitle: mod.title,
              status: prog?.status || 'not_started'
            });
          }
        }
      }
    }
    return cards;
  }, [
    currentExam,
    examId,
    sectionFilter,
    onlyRevisionDue,
    onlyCustom,
    topicProgress,
    customFlashcards
  ]);

  if (!isOpen) return null;

  const safeIdx = deck.length > 0 ? Math.min(cardIndex, deck.length - 1) : 0;
  const activeCard = deck[safeIdx];

  const handleNext = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (deck.length > 0 ? (prev + 1) % deck.length : 0));
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (deck.length > 0 ? (prev - 1 + deck.length) % deck.length : 0));
  };

  const handleRateCard = (status) => {
    if (!activeCard) return;
    if (!activeCard.isCustom && onUpdateTopicProgress) {
      onUpdateTopicProgress(activeCard.id, { status });
    }
    handleNext();
  };

  const handleCreateCustom = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newFormula.trim() || !onAddCustomFlashcard) return;
    onAddCustomFlashcard({
      id: `fc-${Date.now()}`,
      examId,
      sectionId: newSectionId || currentExam?.sections?.[0]?.id || 'qa',
      title: newTitle.trim(),
      keyConcepts: newFormula.trim(),
      subtopics: ['Custom Formula Note'],
      createdAt: new Date().toISOString()
    });
    setNewTitle('');
    setNewFormula('');
    setShowCreateForm(false);
    setCardIndex(0);
    setIsFlipped(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="5-Min Formula & Cheatsheet Flashcards"
      subtitle={`${currentExam?.name || 'Exam'} rapid active-recall & personal formula deck`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4">
        {/* Filter Bar + Create Custom Card CTA */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setSectionFilter('all');
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                sectionFilter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              All Sections
            </button>
            {(currentExam?.sections || []).map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  setSectionFilter(sec.id);
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  sectionFilter === sec.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {sec.shortName}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyRevisionDue}
                onChange={(e) => {
                  setOnlyRevisionDue(e.target.checked);
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className="rounded cursor-pointer"
              />
              <span>Revision / In-Progress Only</span>
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyCustom}
                onChange={(e) => {
                  setOnlyCustom(e.target.checked);
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className="rounded cursor-pointer"
              />
              <span>Custom Only</span>
            </label>

            {onAddCustomFlashcard && (
              <button
                type="button"
                onClick={() => setShowCreateForm((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Card</span>
              </button>
            )}
          </div>
        </div>

        {/* Inline Custom Flashcard Builder */}
        {showCreateForm && onAddCustomFlashcard && (
          <form
            onSubmit={handleCreateCustom}
            className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3 text-xs"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                placeholder="Prompt / Formula Title (e.g. Euler Totient)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
                className="sm:col-span-2 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
              />
              <select
                value={newSectionId}
                onChange={(e) => setNewSectionId(e.target.value)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
              >
                {(currentExam?.sections || []).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortName}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Formula, shortcut, or trap takeaway to recall..."
              value={newFormula}
              onChange={(e) => setNewFormula(e.target.value)}
              required
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold text-slate-500 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer"
              >
                Save Flashcard
              </button>
            </div>
          </form>
        )}

        {/* Active Flashcard */}
        {!activeCard ? (
          <div className="py-10 text-center space-y-2">
            <Layers className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
              No flashcards match this filter
            </p>
            <p className="text-xs text-slate-400">
              Try unchecking filters or click &ldquo;+ Add Card&rdquo; to create your own formula
              card.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
              <span>
                Card {safeIdx + 1} of {deck.length}
              </span>
              <div className="flex items-center gap-2">
                <span>{activeCard.moduleTitle}</span>
                {activeCard.isCustom && onDeleteCustomFlashcard && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomFlashcard(activeCard.id)}
                    title="Delete custom flashcard"
                    className="p-1 rounded text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              aria-pressed={isFlipped}
              className={`w-full text-left min-h-[240px] rounded-2xl p-6 border-2 transition-all cursor-pointer flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                isFlipped
                  ? 'bg-indigo-50/70 dark:bg-indigo-950/30 border-indigo-400 dark:border-indigo-700'
                  : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-indigo-600 text-white">
                  {activeCard.sectionShortName}
                </span>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {activeCard.weightage}
                </span>
              </div>

              {!isFlipped ? (
                <div className="my-6 text-center space-y-2">
                  <h4 className="text-xl font-black text-slate-900 dark:text-white">
                    {activeCard.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Recall core formulas, edge cases, and shortcuts — then tap to flip
                  </p>
                </div>
              ) : (
                <div className="my-4 space-y-3">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mb-1">
                      Formula & Shortcut Cheatsheet
                    </span>
                    <p className="text-sm font-mono text-slate-800 dark:text-slate-100 leading-relaxed bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-100 dark:border-indigo-900 whitespace-pre-wrap">
                      {activeCard.keyConcepts}
                    </p>
                  </div>
                  {activeCard.subtopics?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {activeCard.subtopics.map((st, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                <RotateCw className="w-3.5 h-3.5" />
                <span>{isFlipped ? 'Tap to show topic prompt' : 'Tap to reveal formula'}</span>
              </div>
            </button>

            {/* Footer Navigation & Recall Grading */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleRateCard('revision')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-bold cursor-pointer"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Needs Revision</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRateCard('completed')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Got It</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
