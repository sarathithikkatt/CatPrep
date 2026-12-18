import React, { useMemo, useState } from 'react';
import { Sparkles, Calendar, Flame, Pencil, Check } from 'lucide-react';

/**
 * Hero welcome banner with active exam metadata, streak indicator,
 * and configurable per-exam countdown timer.
 */
export const ExamHeroBanner = ({
  currentExam,
  streakCount = 1,
  targetDateStr,
  onUpdateTargetDate
}) => {
  const [isEditingDate, setIsEditingDate] = useState(false);
  const [mountTimeMs] = useState(() => Date.now());

  const effectiveTargetDate = targetDateStr || currentExam.defaultTargetDate || '2027-11-28';

  const { daysUntilExam, hoursUntilExam, formattedToday, formattedTarget } = useMemo(() => {
    const parsedTarget = new Date(`${effectiveTargetDate}T08:30:00`);
    const now = new Date(mountTimeMs);
    const diffMs = Number.isNaN(parsedTarget.getTime()) ? 0 : parsedTarget - now;
    const days = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
    const hours = Math.max(0, Math.floor((diffMs / (1000 * 60 * 60)) % 24));
    const today = now.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    const targetLabel = Number.isNaN(parsedTarget.getTime())
      ? effectiveTargetDate
      : parsedTarget.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        });

    return {
      daysUntilExam: days,
      hoursUntilExam: hours,
      formattedToday: today,
      formattedTarget: targetLabel
    };
  }, [effectiveTargetDate, mountTimeMs]);

  const examCode = currentExam.id.toUpperCase();

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-8 shadow-xl">
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-semibold text-indigo-200 mb-3 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Targeting 99+ Percentile Benchmark</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
            {currentExam.name} Preparation Dashboard
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
            {currentExam.tagline} • Exam Duration: {currentExam.durationMinutes} mins • Total
            Questions: {currentExam.totalQuestions} • Target Net Score: ~
            {currentExam.targetScore99ile}+
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300">
            <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-lg border border-white/5">
              <Calendar className="w-4 h-4 text-indigo-400" />
              <span>Today: {formattedToday}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-lg border border-white/5">
              <Flame className="w-4 h-4 text-orange-400" />
              <span>Streak: {streakCount} consecutive days</span>
            </div>
          </div>
        </div>

        {/* Configurable Exam Countdown Card */}
        <div className="shrink-0 p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center min-w-[220px] shadow-lg">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-200">
              Countdown to {examCode}
            </span>
            {onUpdateTargetDate && (
              <button
                type="button"
                onClick={() => setIsEditingDate((prev) => !prev)}
                title="Customize exam target date"
                className="p-1 rounded-md hover:bg-white/15 text-indigo-200 hover:text-white transition cursor-pointer"
              >
                {isEditingDate ? <Check className="w-3 h-3" /> : <Pencil className="w-3 h-3" />}
              </button>
            )}
          </div>

          <div className="flex items-baseline justify-center gap-1 mb-1">
            <span className="text-4xl font-black text-amber-300 tracking-tight">
              {daysUntilExam}
            </span>
            <span className="text-xs font-bold text-slate-300">Days</span>
            <span className="text-xl font-extrabold text-white ml-1">{hoursUntilExam}</span>
            <span className="text-xs font-medium text-slate-300">Hrs</span>
          </div>

          {isEditingDate && onUpdateTargetDate ? (
            <div className="mt-2">
              <input
                type="date"
                value={effectiveTargetDate}
                onChange={(e) => {
                  if (e.target.value) {
                    onUpdateTargetDate(currentExam.id, e.target.value);
                  }
                }}
                className="w-full px-2 py-1 rounded-lg bg-slate-900/80 border border-white/25 text-xs text-white font-semibold focus:outline-none"
              />
            </div>
          ) : (
            <span className="text-[10px] text-slate-300 block">
              Exam Date: {formattedTarget}
            </span>
          )}
        </div>
      </div>
      <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
};
