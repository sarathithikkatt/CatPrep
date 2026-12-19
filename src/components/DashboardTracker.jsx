import React, { useState, useMemo } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { EXAMS_CONFIG } from '../data/examsData';
import { QUESTIONS_BANK } from '../data/questionsData';
import { getDueMistakeIds, getTodayDateStr } from '../services/srsScheduler';
import {
  calculateRollingVelocity,
  getDisplayStreak,
  updateStreakOnActivity
} from '../services/activityMetrics';
import { ExamHeroBanner } from './dashboard/ExamHeroBanner';
import { DailyMetricsGrid } from './dashboard/DailyMetricsGrid';
import { DailyTargetEditor } from './dashboard/DailyTargetEditor';
import { SyllabusBurndownCard } from './dashboard/SyllabusBurndownCard';
import { VelocityForecastCard } from './dashboard/VelocityForecastCard';
import { SectionTimingCard } from './dashboard/SectionTimingCard';
import { ActivityHeatmapCard } from './dashboard/ActivityHeatmapCard';
import { ActivePlanWidget } from './dashboard/ActivePlanWidget';

/**
 * DashboardTracker Page:
 * Top-level dashboard view orchestrating daily targets, configurable exam countdown,
 * SRS mistake re-test alerts, section timing telemetry, burndown, velocity, and study plan widget.
 */
export const DashboardTracker = ({
  activeExamId,
  userData,
  onUpdateUserData,
  onNavigateToPractice,
  onNavigateToPlanner,
  onNavigateToNotebookDue,
  onNavigateAction
}) => {
  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const [targetQsInput, setTargetQsInput] = useState(userData.dailyTarget?.questions || 25);
  const [targetMinsInput, setTargetMinsInput] = useState(userData.dailyTarget?.minutes || 120);

  const currentExam = EXAMS_CONFIG.find((e) => e.id === activeExamId) || EXAMS_CONFIG[0];
  const [today] = useState(() => getTodayDateStr());
  const todayLog = userData.dailyLogs?.[today] || {
    questionsSolved: 0,
    correctCount: 0,
    incorrectCount: 0,
    minutesSpent: 0
  };

  const targetQs = userData.dailyTarget?.questions || 25;
  const targetMins = userData.dailyTarget?.minutes || 120;

  const todayAccuracy =
    todayLog.questionsSolved > 0
      ? Math.round((todayLog.correctCount / todayLog.questionsSolved) * 100)
      : 0;

  const allQuestions = useMemo(
    () => [...QUESTIONS_BANK, ...(userData.customQuestions || [])],
    [userData.customQuestions]
  );

  const dueMistakeIds = useMemo(
    () => getDueMistakeIds(userData, today, { examId: activeExamId, questions: allQuestions }),
    [userData, today, activeExamId, allQuestions]
  );
  const allDueMistakeIds = useMemo(() => getDueMistakeIds(userData, today), [userData, today]);
  const otherExamDueCount = Math.max(0, allDueMistakeIds.length - dueMistakeIds.length);
  const displayStreak = getDisplayStreak(userData.streak, today);

  // Calculate Syllabus Metrics across modules & topics
  let totalTopics = 0;
  let masteredTopics = 0;
  let inProgressTopics = 0;
  let totalEstimatedHours = 0;
  const sectionProgressMap = {};

  currentExam.sections.forEach((sec) => {
    let secTotal = 0;
    let secMastered = 0;
    sec.modules.forEach((mod) => {
      totalEstimatedHours += mod.estimatedHours || 0;
      mod.topics.forEach((top) => {
        totalTopics += 1;
        secTotal += 1;
        const progress = userData.topicProgress?.[top.id];
        if (progress?.status === 'completed') {
          masteredTopics += 1;
          secMastered += 1;
        } else if (progress?.status === 'in_progress') {
          inProgressTopics += 1;
        }
      });
    });
    sectionProgressMap[sec.id] = {
      name: sec.shortName,
      total: secTotal,
      mastered: secMastered,
      percent: secTotal > 0 ? Math.round((secMastered / secTotal) * 100) : 0
    };
  });

  const overallSyllabusPercent =
    totalTopics > 0 ? Math.round((masteredTopics / totalTopics) * 100) : 0;

  // Quick add study minutes handler
  const handleAddMinutes = (additionalMinutes) => {
    const updatedLogs = { ...userData.dailyLogs };
    const current = updatedLogs[today] || {
      questionsSolved: 0,
      correctCount: 0,
      incorrectCount: 0,
      minutesSpent: 0
    };

    updatedLogs[today] = {
      ...current,
      minutesSpent: (current.minutesSpent || 0) + additionalMinutes
    };

    onUpdateUserData({
      ...userData,
      dailyLogs: updatedLogs,
      streak: updateStreakOnActivity(userData.streak, today)
    });
  };

  // Save custom daily target
  const handleSaveTarget = () => {
    onUpdateUserData({
      ...userData,
      dailyTarget: {
        questions: parseInt(targetQsInput, 10) || 25,
        minutes: parseInt(targetMinsInput, 10) || 120
      }
    });
    setIsEditingTarget(false);
  };

  // Save custom per-exam target date
  const handleUpdateTargetDate = (examId, newDateStr) => {
    onUpdateUserData({
      ...userData,
      examTargetDates: {
        ...(userData.examTargetDates || {}),
        [examId]: newDateStr
      }
    });
  };

  // Remaining days estimate based on rolling 14-day study velocity
  const { avgMinsPerDay, activeDaysCount, windowDays } = useMemo(
    () => calculateRollingVelocity(userData.dailyLogs, today, 14, 90),
    [userData.dailyLogs, today]
  );
  const totalRemainingHours = Math.round(totalEstimatedHours * (1 - overallSyllabusPercent / 100));
  const estimatedDaysToFinish = Math.max(1, Math.round((totalRemainingHours * 60) / avgMinsPerDay));

  return (
    <div className="space-y-6">
      {/* Welcome Banner & Configurable Exam Countdown */}
      <ExamHeroBanner
        currentExam={currentExam}
        streakCount={displayStreak}
        targetDateStr={userData.examTargetDates?.[currentExam.id] || currentExam.defaultTargetDate}
        onUpdateTargetDate={handleUpdateTargetDate}
      />

      {/* SRS Blind Re-Test Quick-Launch Alert Card */}
      {(dueMistakeIds.length > 0 || otherExamDueCount > 0) && (
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-amber-950 dark:text-amber-200">
                {dueMistakeIds.length > 0 ? (
                  <>
                    {dueMistakeIds.length} {currentExam.id.toUpperCase()}{' '}
                    {dueMistakeIds.length === 1 ? 'Mistake' : 'Mistakes'} Due for Blind Re-Test
                  </>
                ) : (
                  <>
                    {otherExamDueCount} {otherExamDueCount === 1 ? 'Mistake' : 'Mistakes'} Due in
                    Other Exams
                  </>
                )}
              </h3>
              <p className="text-xs text-amber-800/80 dark:text-amber-300/80">
                Spaced repetition (3d → 7d → 21d) keeps high-trap concepts sharp without solution
                spoilers.
                {dueMistakeIds.length > 0 && otherExamDueCount > 0
                  ? ` (+${otherExamDueCount} due in other exams)`
                  : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateToNotebookDue(dueMistakeIds.length === 0 ? 'all' : 'active')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-sm transition cursor-pointer shrink-0"
          >
            <span>Review Due Mistakes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Primary Metrics Grid: Questions, Time Invested, Accuracy */}
      <DailyMetricsGrid
        todayLog={todayLog}
        targetQs={targetQs}
        targetMins={targetMins}
        accuracy={todayAccuracy}
        isEditingTarget={isEditingTarget}
        onToggleEditTarget={() => setIsEditingTarget(!isEditingTarget)}
        onAddMinutes={handleAddMinutes}
      />

      {/* Active Multi-Track Study Plan Widget */}
      <ActivePlanWidget
        onNavigateToPlanner={onNavigateToPlanner}
        onNavigateAction={onNavigateAction}
      />

      {/* Target Customizer Form (Toggleable) */}
      {isEditingTarget && (
        <DailyTargetEditor
          targetQsInput={targetQsInput}
          setTargetQsInput={setTargetQsInput}
          targetMinsInput={targetMinsInput}
          setTargetMinsInput={setTargetMinsInput}
          onSaveTarget={handleSaveTarget}
        />
      )}

      {/* Section Pacing & ABC Triage Telemetry */}
      <SectionTimingCard
        currentExam={currentExam}
        questionAttempts={userData.questionAttempts || {}}
        allQuestions={allQuestions}
      />

      {/* Middle Row: Overall Syllabus Burndown & Velocity Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SyllabusBurndownCard
          sectionsCount={currentExam.sections.length}
          overallSyllabusPercent={overallSyllabusPercent}
          totalTopics={totalTopics}
          masteredTopics={masteredTopics}
          inProgressTopics={inProgressTopics}
          sectionProgressMap={sectionProgressMap}
        />

        <VelocityForecastCard
          totalEstimatedHours={totalEstimatedHours}
          totalRemainingHours={totalRemainingHours}
          estimatedDaysToFinish={estimatedDaysToFinish}
          avgMinsPerDay={avgMinsPerDay}
          activeDaysCount={activeDaysCount}
          windowDays={windowDays}
          onNavigateToPractice={onNavigateToPractice}
        />
      </div>

      {/* Historical Activity Heatmap */}
      <ActivityHeatmapCard
        dailyLogs={userData.dailyLogs || {}}
        streakHistory={userData.streak?.history || []}
        todayStr={today}
      />
    </div>
  );
};
