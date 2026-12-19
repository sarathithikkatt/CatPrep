import { describe, it, expect } from 'vitest';
import {
  computeCountdownParts,
  updateStreakOnActivity,
  getDisplayStreak,
  syncDailyActivityStreak,
  calculateRollingVelocity
} from '../services/activityMetrics';

describe('activityMetrics', () => {
  it('computes dynamic countdown days and hours from target date string', () => {
    const nowMs = new Date('2026-12-19T08:30:00').getTime();
    const res = computeCountdownParts('2026-12-29', nowMs);
    expect(res.days).toBe(10);
    expect(res.hours).toBe(0);
    expect(res.effectiveDate).toBe('2026-12-29');
  });

  it('increments streak on consecutive days, stays idempotent same day, and resets after gaps', () => {
    const day1 = updateStreakOnActivity({}, '2026-12-17');
    expect(day1).toEqual({
      currentStreak: 1,
      lastActiveDate: '2026-12-17',
      history: ['2026-12-17']
    });

    const sameDay = updateStreakOnActivity(day1, '2026-12-17');
    expect(sameDay.currentStreak).toBe(1);
    expect(sameDay.history).toEqual(['2026-12-17']);

    const day2 = updateStreakOnActivity(day1, '2026-12-18');
    expect(day2).toEqual({
      currentStreak: 2,
      lastActiveDate: '2026-12-18',
      history: ['2026-12-17', '2026-12-18']
    });

    const afterGap = updateStreakOnActivity(day2, '2026-12-21');
    expect(afterGap).toEqual({
      currentStreak: 1,
      lastActiveDate: '2026-12-21',
      history: ['2026-12-17', '2026-12-18', '2026-12-21']
    });
  });

  it('reports 0 display streak when lastActiveDate is older than yesterday', () => {
    const streak = { currentStreak: 4, lastActiveDate: '2026-12-16', history: ['2026-12-16'] };
    expect(getDisplayStreak(streak, '2026-12-17')).toBe(4);
    expect(getDisplayStreak(streak, '2026-12-18')).toBe(0);
  });

  it('syncDailyActivityStreak advances streak only when new study activity is recorded', () => {
    const prev = {
      dailyLogs: { '2026-12-19': { questionsSolved: 2, minutesSpent: 30 } },
      questionAttempts: { q1: { isCorrect: true } },
      retestAttempts: {},
      mockReports: [],
      streak: { currentStreak: 3, lastActiveDate: '2026-12-18', history: ['2026-12-18'] }
    };

    const settingsOnly = syncDailyActivityStreak(
      prev,
      { ...prev, activeExamId: 'xat' },
      '2026-12-19'
    );
    expect(settingsOnly.streak.currentStreak).toBe(3);

    const afterMinutes = syncDailyActivityStreak(
      prev,
      {
        ...prev,
        dailyLogs: { '2026-12-19': { questionsSolved: 2, minutesSpent: 60 } }
      },
      '2026-12-19'
    );
    expect(afterMinutes.streak.currentStreak).toBe(4);
    expect(afterMinutes.streak.lastActiveDate).toBe('2026-12-19');
  });

  it('calculates rolling 14-day study velocity across active days and ignores stale logs', () => {
    expect(calculateRollingVelocity({}, '2026-12-19')).toEqual({
      avgMinsPerDay: 90,
      activeDaysCount: 0,
      windowDays: 14,
      isBaseline: true
    });

    const velocity = calculateRollingVelocity(
      {
        '2026-11-20': { minutesSpent: 300 }, // outside 14-day window
        '2026-12-10': { minutesSpent: 60 },
        '2026-12-15': { minutesSpent: 120 },
        '2026-12-19': { minutesSpent: 0 } // inactive today
      },
      '2026-12-19',
      14,
      90
    );

    expect(velocity).toEqual({
      avgMinsPerDay: 90,
      activeDaysCount: 2,
      windowDays: 14,
      isBaseline: false
    });
  });
});
