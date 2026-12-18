import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  calculateCurrentDay,
  determineActivePhaseId,
  calculateTrackProgress,
  calculatePhaseProgress
} from '../services/planCalculator';

describe('planCalculator', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('computes current day index clamped between 1 and maxDays', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T12:00:00Z'));

    expect(calculateCurrentDay('2026-12-04', 90)).toBe(1);
    expect(calculateCurrentDay('2026-12-01', 90)).toBe(4);
    expect(calculateCurrentDay('2026-12-20', 90)).toBe(1); // future start clamps to 1
    expect(calculateCurrentDay('2025-01-01', 30)).toBe(30); // past start clamps to maxDays
    expect(calculateCurrentDay('', 90)).toBe(1);
  });

  it('determines active phase matching currentDay', () => {
    const phases = [
      { id: 'phase-1', dayStart: 1, dayEnd: 30, tasks: [] },
      { id: 'phase-2', dayStart: 31, dayEnd: 60, tasks: [] },
      { id: 'phase-3', dayStart: 61, dayEnd: 90, tasks: [] }
    ];

    expect(determineActivePhaseId(phases, 1)).toBe('phase-1');
    expect(determineActivePhaseId(phases, 45)).toBe('phase-2');
    expect(determineActivePhaseId(phases, 90)).toBe('phase-3');
    expect(determineActivePhaseId(phases, 120)).toBe('phase-1'); // fallback
    expect(determineActivePhaseId([], 5)).toBeNull();
  });

  it('computes track and phase completion percentages accurately', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-10T08:00:00Z'));

    const trackConfig = {
      id: '1-month',
      totalDays: 30,
      phases: [
        {
          id: 'p1',
          dayStart: 1,
          dayEnd: 15,
          tasks: [{ id: 't1' }, { id: 't2' }]
        },
        {
          id: 'p2',
          dayStart: 16,
          dayEnd: 30,
          tasks: [{ id: 't3' }, { id: 't4' }]
        }
      ]
    };

    const progress = calculateTrackProgress(trackConfig, {
      startDate: '2026-12-01',
      completedTaskIds: ['t1', 't3', 't4']
    });

    expect(progress.totalTasks).toBe(4);
    expect(progress.completedTasks).toBe(3);
    expect(progress.percent).toBe(75);
    expect(progress.currentDay).toBe(10);
    expect(progress.daysRemaining).toBe(20);
    expect(progress.activePhaseId).toBe('p1');

    const p1Progress = calculatePhaseProgress(trackConfig.phases[0], ['t1', 't3']);
    expect(p1Progress).toEqual({ total: 2, completed: 1, percent: 50 });
  });
});
