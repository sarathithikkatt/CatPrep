import { getTodayDateStr } from './srsScheduler';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

/**
 * Parses a YYYY-MM-DD date string into UTC epoch milliseconds at midnight.
 */
const parseDateUtcMs = (dateStr) => {
  if (!dateStr || typeof dateStr !== 'string') return NaN;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return NaN;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  return Date.UTC(year, month, day);
};

/**
 * Returns whole calendar day difference (laterDateStr - earlierDateStr).
 */
export const getCalendarDayDiff = (earlierDateStr, laterDateStr) => {
  const earlierMs = parseDateUtcMs(earlierDateStr);
  const laterMs = parseDateUtcMs(laterDateStr);
  if (Number.isNaN(earlierMs) || Number.isNaN(laterMs)) return null;
  return Math.round((laterMs - earlierMs) / MS_PER_DAY);
};

/**
 * Computes exam countdown (days, hours) and formatted today/target labels.
 */
export const computeCountdownParts = (targetDateStr, nowMs = Date.now()) => {
  const effectiveDate = targetDateStr || '2027-11-28';
  const parsedTarget = new Date(`${effectiveDate}T08:30:00`);
  const now = new Date(nowMs);
  const diffMs = Number.isNaN(parsedTarget.getTime()) ? 0 : parsedTarget - now;
  const days = Math.max(0, Math.floor(diffMs / MS_PER_DAY));
  const hours = Math.max(0, Math.floor((diffMs / (1000 * 60 * 60)) % 24));

  const formattedToday = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const formattedTarget = Number.isNaN(parsedTarget.getTime())
    ? effectiveDate
    : parsedTarget.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

  return {
    days,
    hours,
    formattedToday,
    formattedTarget,
    effectiveDate
  };
};

/**
 * Updates streak state when study activity occurs on activityDateStr (YYYY-MM-DD).
 * - Consecutive day (diff === 1): increments currentStreak
 * - Same day (diff === 0): keeps currentStreak (>= 1)
 * - Gap > 1 day or missing history: resets currentStreak to 1
 */
export const updateStreakOnActivity = (prevStreak = {}, activityDateStr = getTodayDateStr()) => {
  const existingHistory = Array.isArray(prevStreak?.history) ? prevStreak.history : [];
  const nextHistory = Array.from(new Set([...existingHistory, activityDateStr])).sort();
  const lastActive = prevStreak?.lastActiveDate;
  const prevCount = Math.max(0, Number(prevStreak?.currentStreak) || 0);

  if (!lastActive) {
    return {
      currentStreak: 1,
      lastActiveDate: activityDateStr,
      history: nextHistory
    };
  }

  const diff = getCalendarDayDiff(lastActive, activityDateStr);
  if (diff === null) {
    return {
      currentStreak: Math.max(1, prevCount),
      lastActiveDate: activityDateStr,
      history: nextHistory
    };
  }

  if (diff === 0) {
    return {
      currentStreak: Math.max(1, prevCount),
      lastActiveDate: lastActive,
      history: nextHistory
    };
  }

  if (diff === 1) {
    return {
      currentStreak: prevCount + 1,
      lastActiveDate: activityDateStr,
      history: nextHistory
    };
  }

  if (diff > 1) {
    return {
      currentStreak: 1,
      lastActiveDate: activityDateStr,
      history: nextHistory
    };
  }

  // Activity recorded for an earlier date than lastActiveDate
  return {
    currentStreak: Math.max(1, prevCount),
    lastActiveDate: lastActive,
    history: nextHistory
  };
};

/**
 * Returns the live streak count for UI display, returning 0 if lastActiveDate is >1 day stale.
 */
export const getDisplayStreak = (streak = {}, todayStr = getTodayDateStr()) => {
  const count = Number(streak?.currentStreak) || 0;
  if (count <= 0) return 0;
  if (!streak?.lastActiveDate) return count;
  const diff = getCalendarDayDiff(streak.lastActiveDate, todayStr);
  if (diff !== null && diff > 1) return 0;
  return count;
};

/**
 * Automatically advances userData.streak when new study activity is recorded today.
 */
export const syncDailyActivityStreak = (
  prevData = {},
  nextData = {},
  todayStr = getTodayDateStr()
) => {
  const prevToday = prevData?.dailyLogs?.[todayStr] || {};
  const nextToday = nextData?.dailyLogs?.[todayStr] || {};

  const loggedTodayIncreased =
    (nextToday.questionsSolved || 0) > (prevToday.questionsSolved || 0) ||
    (nextToday.minutesSpent || 0) > (prevToday.minutesSpent || 0);

  const attemptsChanged =
    Object.keys(nextData?.questionAttempts || {}).length >
      Object.keys(prevData?.questionAttempts || {}).length ||
    nextData?.retestAttempts !== prevData?.retestAttempts ||
    (nextData?.mockReports?.length || 0) > (prevData?.mockReports?.length || 0);

  if (!loggedTodayIncreased && !attemptsChanged) {
    return nextData;
  }

  return {
    ...nextData,
    streak: updateStreakOnActivity(nextData?.streak || prevData?.streak, todayStr)
  };
};

/**
 * Computes rolling study velocity (minutes/day) across active days inside the trailing window.
 */
export const calculateRollingVelocity = (
  dailyLogs = {},
  todayStr = getTodayDateStr(),
  windowDays = 14,
  defaultMins = 90
) => {
  const entries = Object.entries(dailyLogs || {});
  const windowMinutes = [];

  for (const [dateStr, log] of entries) {
    const mins = Number(log?.minutesSpent) || 0;
    if (mins <= 0) continue;
    const diff = getCalendarDayDiff(dateStr, todayStr);
    if (diff !== null && diff >= 0 && diff < windowDays) {
      windowMinutes.push(mins);
    }
  }

  if (windowMinutes.length === 0) {
    return {
      avgMinsPerDay: defaultMins,
      activeDaysCount: 0,
      windowDays,
      isBaseline: true
    };
  }

  const totalMins = windowMinutes.reduce((sum, m) => sum + m, 0);
  const rawAvg = Math.round(totalMins / windowMinutes.length);

  return {
    avgMinsPerDay: Math.max(30, rawAvg),
    activeDaysCount: windowMinutes.length,
    windowDays,
    isBaseline: false
  };
};

/**
 * Builds a trailing multi-week GitHub-style daily activity grid combining dailyLogs and streak history.
 */
export const buildActivityHeatmapData = (
  dailyLogs = {},
  streakHistory = [],
  todayStr = getTodayDateStr(),
  weeks = 16
) => {
  const totalDays = Math.max(7, weeks * 7);
  const todayMs = parseDateUtcMs(todayStr);
  const baseMs = Number.isNaN(todayMs) ? Date.now() : todayMs;
  const historySet = new Set(Array.isArray(streakHistory) ? streakHistory : []);

  const days = [];
  let activeDays = 0;
  let totalMinutes = 0;
  let totalQuestions = 0;

  for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
    const d = new Date(baseMs - offset * MS_PER_DAY);
    const dateStr = d.toISOString().split('T')[0];
    const log = dailyLogs?.[dateStr] || {};
    const questions = Number(log.questionsSolved) || 0;
    const minutes = Number(log.minutesSpent) || 0;
    const hasActivity = questions > 0 || minutes > 0 || historySet.has(dateStr);

    // Weighted activity score -> 0..4 intensity level
    const score = minutes + questions * 3;
    let level = 0;
    if (score >= 150) level = 4;
    else if (score >= 90) level = 3;
    else if (score >= 45) level = 2;
    else if (score > 0 || hasActivity) level = 1;

    if (hasActivity && (questions > 0 || minutes > 0)) {
      activeDays += 1;
    } else if (historySet.has(dateStr) && score === 0) {
      activeDays += 1;
    }
    totalMinutes += minutes;
    totalQuestions += questions;

    days.push({
      date: dateStr,
      questions,
      minutes,
      level
    });
  }

  // Group into 7-row columns (weeks)
  const columns = [];
  for (let i = 0; i < days.length; i += 7) {
    columns.push(days.slice(i, i + 7));
  }

  return {
    days,
    columns,
    activeDays,
    totalMinutes,
    totalQuestions,
    totalDays
  };
};
