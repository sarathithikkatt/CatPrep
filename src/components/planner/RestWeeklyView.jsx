import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Plus, X, AlertTriangle } from 'lucide-react';
import { DEFAULT_REST_PLAN, getPillarBadge, getSectionBadge } from './plannerConstants';
import { useFeedback } from '../../context/feedbackContextObject';
import { generateAdaptiveScheduleAdvice } from '../../utils/gemini';
import {
  buildStudyScheduleEvents,
  downloadIcsFile,
  generateIcsCalendarContent
} from '../../utils/icsExport';
import { getTodayDateStr } from '../../services/srsScheduler';
import { PlannerHeaderBanner } from './PlannerHeaderBanner';
import { PillarFilterCards } from './PillarFilterCards';
import { PlannerControls } from './PlannerControls';
import { DayScheduleCard } from './DayScheduleCard';
import { AddTaskModal } from './AddTaskModal';

/**
 * RestWeeklyView:
 * 7-Day cyclical schedule pre-configured with coderdevang's R-E-S-T framework
 * (Revise, Enhance, Strategize, Test), with AI adaptive scheduling and .ics calendar export.
 */
export const RestWeeklyView = ({ activeExamId = 'cat', userData, onUpdateUserData }) => {
  const { confirmAction, toast } = useFeedback();
  const [selectedDay, setSelectedDay] = useState('all');
  const [pillarFilter, setPillarFilter] = useState('all');
  const [sectionFilter, setSectionFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [adaptivePlan, setAdaptivePlan] = useState(null);
  const [isGeneratingAdaptive, setIsGeneratingAdaptive] = useState(false);
  const [adaptiveError, setAdaptiveError] = useState('');
  const [appliedTitles, setAppliedTitles] = useState([]);

  const weeklyPlan = userData.weeklyPlanner || DEFAULT_REST_PLAN;

  const savePlan = (updatedPlan) => {
    onUpdateUserData({
      ...userData,
      weeklyPlanner: updatedPlan
    });
  };

  const handleToggleTask = (dayId, taskId) => {
    const updated = weeklyPlan.map((day) => {
      if (day.dayId !== dayId) return day;
      return {
        ...day,
        tasks: day.tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
      };
    });
    savePlan(updated);
  };

  const handleDeleteTask = (dayId, taskId) => {
    const updated = weeklyPlan.map((day) => {
      if (day.dayId !== dayId) return day;
      return {
        ...day,
        tasks: day.tasks.filter((t) => t.id !== taskId)
      };
    });
    savePlan(updated);
  };

  const handleAddTask = ({ dayId, task }) => {
    const updated = weeklyPlan.map((day) => {
      if (day.dayId !== dayId) return day;
      return {
        ...day,
        tasks: [...day.tasks, task]
      };
    });
    savePlan(updated);
  };

  const handleGenerateAdaptivePlan = async () => {
    setIsGeneratingAdaptive(true);
    setAdaptiveError('');
    setAppliedTitles([]);
    try {
      const advice = await generateAdaptiveScheduleAdvice({
        userData,
        examId: activeExamId,
        activeWeeklyPlan: weeklyPlan
      });
      setAdaptivePlan(advice);
    } catch (err) {
      setAdaptiveError(err.message || 'Could not generate adaptive schedule advice.');
    } finally {
      setIsGeneratingAdaptive(false);
    }
  };

  const applyAdaptiveSuggestions = (itemsToApply) => {
    if (!itemsToApply || itemsToApply.length === 0) return;

    const updated = weeklyPlan.map((day) => {
      const dayMatches = itemsToApply.filter((item) => item.dayId === day.dayId);
      if (dayMatches.length === 0) return day;

      const existing = new Set((day.tasks || []).map((t) => t.title.toLowerCase()));
      const additions = dayMatches
        .filter((item) => !existing.has(item.title.toLowerCase()))
        .map((item, idx) => ({
          id: `t-ai-${day.dayId}-${Date.now()}-${idx}`,
          title: item.title,
          section: item.section || 'mixed',
          pillar: item.pillar || 'enhance',
          minutes: Number(item.minutes) || 40,
          completed: false
        }));

      return additions.length > 0 ? { ...day, tasks: [...day.tasks, ...additions] } : day;
    });

    savePlan(updated);
    setAppliedTitles((prev) => [...new Set([...prev, ...itemsToApply.map((i) => i.title)])]);
    toast.success(`Added ${itemsToApply.length} adaptive task(s) to your weekly planner.`);
  };

  const handleExportWeeklyCalendar = () => {
    const events = buildStudyScheduleEvents({
      weeklyPlan,
      todayDateStr: getTodayDateStr(),
      activeExamId,
      examTargetDate: userData?.examTargetDates?.[activeExamId] || ''
    });
    if (events.length === 0) {
      toast.info('No pending weekly tasks found to export.');
      return;
    }
    const ics = generateIcsCalendarContent(events, {
      calendarName: `AptiPrep ${activeExamId.toUpperCase()} Weekly R-E-S-T Plan`
    });
    downloadIcsFile(`aptiprep-weekly-${activeExamId}.ics`, ics);
    toast.success(`Exported ${events.length} calendar event(s) to .ics file.`);
  };

  const handleResetToDefault = async () => {
    const accepted = await confirmAction({
      title: 'Reset Weekly Planner',
      message: 'Reset your weekly study planner back to the recommended R-E-S-T template?',
      confirmLabel: 'Reset Template',
      variant: 'danger'
    });
    if (accepted) {
      savePlan(DEFAULT_REST_PLAN);
      toast.info('Weekly planner restored to R-E-S-T defaults.');
    }
  };

  const handleClearCompleted = async () => {
    const accepted = await confirmAction({
      title: 'Clear Completed Tasks',
      message: 'Clear completed status for all tasks in this week?',
      confirmLabel: 'Clear Completed',
      variant: 'primary'
    });
    if (accepted) {
      const updated = weeklyPlan.map((day) => ({
        ...day,
        tasks: day.tasks.map((t) => ({ ...t, completed: false }))
      }));
      savePlan(updated);
      toast.info('Completed task flags cleared.');
    }
  };

  const handleMarkDayComplete = (dayId) => {
    const updated = weeklyPlan.map((day) => {
      if (day.dayId !== dayId) return day;
      return {
        ...day,
        tasks: day.tasks.map((t) => ({ ...t, completed: true }))
      };
    });
    savePlan(updated);
  };

  // Metrics
  const allTasks = weeklyPlan.flatMap((d) => d.tasks);
  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter((t) => t.completed).length;
  const weeklyProgressPercent =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const totalMinutesPlanned = allTasks.reduce((sum, t) => sum + (t.minutes || 0), 0);
  const completedMinutes = allTasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + (t.minutes || 0), 0);

  const daysToDisplay =
    selectedDay === 'all' ? weeklyPlan : weeklyPlan.filter((d) => d.dayId === selectedDay);

  return (
    <div className="space-y-6">
      {/* Header Banner & Weekly Progress */}
      <PlannerHeaderBanner
        completedTasks={completedTasks}
        totalTasks={totalTasks}
        weeklyProgressPercent={weeklyProgressPercent}
        completedMinutes={completedMinutes}
        totalMinutesPlanned={totalMinutesPlanned}
        onOpenAddModal={() => setShowAddModal(true)}
        onResetToDefault={handleResetToDefault}
        onClearCompleted={handleClearCompleted}
        onGenerateAdaptivePlan={handleGenerateAdaptivePlan}
        isGeneratingAdaptive={isGeneratingAdaptive}
        onExportCalendar={handleExportWeeklyCalendar}
      />

      {/* AI Adaptive Schedule Recommendations Panel */}
      {(adaptivePlan || adaptiveError) && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-purple-200 dark:border-purple-800/80 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <h2 className="text-sm font-black text-slate-900 dark:text-white">
                Adaptive Weekly Schedule Coach
              </h2>
              {adaptivePlan?.source && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                  {adaptivePlan.source === 'gemini'
                    ? 'Gemini 2.5 Flash'
                    : 'Telemetry Offline Coach'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {adaptivePlan?.suggestedChanges?.length > 0 && (
                <button
                  type="button"
                  onClick={() => applyAdaptiveSuggestions(adaptivePlan.suggestedChanges)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Apply All</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setAdaptivePlan(null);
                  setAdaptiveError('');
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                title="Dismiss recommendations"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {adaptiveError ? (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{adaptiveError}</span>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {adaptivePlan.summary}
              </p>

              {adaptivePlan.priorityFocus?.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  {adaptivePlan.priorityFocus.map((focus) => (
                    <span
                      key={focus}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {adaptivePlan.suggestedChanges.map((item) => {
                  const isAdded = appliedTitles.includes(item.title);
                  const pillarBadge = getPillarBadge(item.pillar);
                  const sectionBadge = getSectionBadge(item.section);

                  return (
                    <div
                      key={`${item.dayId}-${item.title}`}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-1.5 flex-wrap">
                          <span className="text-[11px] font-black text-indigo-600 dark:text-indigo-400">
                            {item.dayLabel || item.dayId.toUpperCase()} • {item.minutes}m
                          </span>
                          <div className="flex items-center gap-1">
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${sectionBadge.className}`}
                            >
                              {sectionBadge.label}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${pillarBadge.className}`}
                            >
                              {pillarBadge.label}
                            </span>
                          </div>
                        </div>
                        <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {item.reason}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isAdded}
                        onClick={() => applyAdaptiveSuggestions([item])}
                        className={`w-full py-1.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 transition cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-purple-400'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Added to {item.dayLabel || item.dayId}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to {item.dayLabel || item.dayId}</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* R-E-S-T Pillars Explanation & Filter Bar */}
      <PillarFilterCards pillarFilter={pillarFilter} onSelectPillar={setPillarFilter} />

      {/* Day & Section Controls */}
      <PlannerControls
        weeklyPlan={weeklyPlan}
        totalTasks={totalTasks}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
        sectionFilter={sectionFilter}
        onSelectSection={setSectionFilter}
      />

      {/* Schedule Days Grid */}
      <div className="grid grid-cols-1 gap-6">
        {daysToDisplay.map((day) => (
          <DayScheduleCard
            key={day.dayId}
            day={day}
            pillarFilter={pillarFilter}
            sectionFilter={sectionFilter}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onMarkDayComplete={handleMarkDayComplete}
          />
        ))}
      </div>

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddTask={handleAddTask}
        weeklyPlan={weeklyPlan}
        defaultDayId={selectedDay === 'all' ? 'mon' : selectedDay}
      />
    </div>
  );
};
