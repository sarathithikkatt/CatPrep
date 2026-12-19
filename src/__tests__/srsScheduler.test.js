import { describe, it, expect } from 'vitest';
import {
  calculateNextSrsState,
  isDueForReview,
  getNotebookQuestionIds,
  getDueMistakeIds,
  getSrsBadgeInfo
} from '../services/srsScheduler';

describe('srsScheduler', () => {
  const fixedNow = new Date('2026-12-04T10:00:00Z');

  it('advances through 3d -> 7d -> 21d -> Mastered on consecutive correct re-tests', () => {
    const s1 = calculateNextSrsState({}, true, fixedNow);
    expect(s1.srsStage).toBe(1);
    expect(s1.intervalDays).toBe(3);
    expect(s1.nextReviewDate).toBe('2026-12-07');
    expect(s1.status).toBe('scheduled');

    const s2 = calculateNextSrsState(s1, true, new Date('2026-12-07T10:00:00Z'));
    expect(s2.srsStage).toBe(2);
    expect(s2.intervalDays).toBe(7);
    expect(s2.nextReviewDate).toBe('2026-12-14');

    const s3 = calculateNextSrsState(s2, true, new Date('2026-12-14T10:00:00Z'));
    expect(s3.srsStage).toBe(3);
    expect(s3.intervalDays).toBe(21);
    expect(s3.nextReviewDate).toBe('2027-01-04');

    const s4 = calculateNextSrsState(s3, true, new Date('2027-01-04T10:00:00Z'));
    expect(s4.srsStage).toBe(4);
    expect(s4.status).toBe('mastered');
    expect(s4.nextReviewDate).toBeNull();
  });

  it('resets back to Stage 0 (+1 day) on any incorrect blind re-test', () => {
    const stage2 = { count: 2, srsStage: 2, isCorrect: true, nextReviewDate: '2026-12-10' };
    const failed = calculateNextSrsState(stage2, false, fixedNow);
    expect(failed.srsStage).toBe(0);
    expect(failed.status).toBe('failed');
    expect(failed.intervalDays).toBe(1);
    expect(failed.nextReviewDate).toBe('2026-12-05');
    expect(failed.count).toBe(3);
  });

  it('accurately identifies items due for review and builds badge metadata', () => {
    expect(isDueForReview(undefined, '2026-12-04')).toBe(true);
    expect(isDueForReview({ srsStage: 1, nextReviewDate: '2026-12-04' }, '2026-12-04')).toBe(true);
    expect(isDueForReview({ srsStage: 1, nextReviewDate: '2026-12-07' }, '2026-12-04')).toBe(false);
    expect(
      isDueForReview({ srsStage: 4, status: 'mastered', nextReviewDate: null }, '2026-12-04')
    ).toBe(false);

    const dueIds = getDueMistakeIds(
      {
        bookmarkedQuestions: { q1: {}, q2: {} },
        questionAttempts: { q3: { isCorrect: false }, q4: { isCorrect: true } },
        retestAttempts: {
          q1: { srsStage: 1, status: 'scheduled', nextReviewDate: '2026-12-07' },
          q2: { srsStage: 4, status: 'mastered', nextReviewDate: null }
        }
      },
      '2026-12-04'
    );
    expect(dueIds).toEqual(['q3']);

    expect(
      getSrsBadgeInfo({ srsStage: 4, status: 'mastered', count: 4 }, '2026-12-04').isMastered
    ).toBe(true);
  });

  it('scopes notebook and due mistake IDs by active exam when questions are provided', () => {
    const questions = [
      { id: 'cat-1', examId: 'cat' },
      { id: 'xat-1', examId: 'xat' },
      { id: 'gmat-1', examId: 'gmat' }
    ];
    const userData = {
      bookmarkedQuestions: { 'cat-1': {}, 'xat-1': {} },
      questionAttempts: { 'gmat-1': { isCorrect: false } },
      retestAttempts: {}
    };

    expect(getNotebookQuestionIds(userData)).toEqual(['cat-1', 'xat-1', 'gmat-1']);
    expect(getNotebookQuestionIds(userData, { examId: 'cat', questions })).toEqual(['cat-1']);
    expect(getDueMistakeIds(userData, '2026-12-04', { examId: 'xat', questions })).toEqual([
      'xat-1'
    ]);
    expect(getDueMistakeIds(userData, '2026-12-04', { examId: 'gmat', questions })).toEqual([
      'gmat-1'
    ]);
  });
});
