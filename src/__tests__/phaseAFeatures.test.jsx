import React from 'react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, fireEvent, cleanup, act } from '@testing-library/react';
import { ThemeProvider } from '../context/ThemeContext';
import { FeedbackProvider } from '../context/FeedbackContext';
import { ThemeToggle } from '../components/header/ThemeToggle';
import { SprintPlansView } from '../components/roadmaps/SprintPlansView';
import { QuestionPractice } from '../components/QuestionPractice';
import { QUESTIONS_BANK } from '../data/questionsData';

vi.mock('canvas-confetti', () => ({
  default: vi.fn()
}));

const createMatchMediaMock = (initialDark = false) => {
  let matches = initialDark;
  const listeners = new Set();
  const mql = {
    get matches() {
      return matches;
    },
    media: '(prefers-color-scheme: dark)',
    addEventListener: (_evt, cb) => listeners.add(cb),
    removeEventListener: (_evt, cb) => listeners.delete(cb),
    dispatchDarkChange: (nextDark) => {
      matches = nextDark;
      listeners.forEach((cb) => cb({ matches: nextDark }));
    }
  };
  return mql;
};

describe('Phase A UI & workflow fixes', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    vi.restoreAllMocks();
  });

  it('ThemeProvider + ThemeToggle cycle System -> Light -> Dark and sync .dark class', () => {
    const mql = createMatchMediaMock(false);
    vi.stubGlobal('matchMedia', () => mql);

    const { getByRole } = render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains('dark')).toBe(false);

    // System responds to OS dark change
    act(() => {
      mql.dispatchDarkChange(true);
    });
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // Cycle: System -> Light -> Dark -> System
    const btn = getByRole('button');
    fireEvent.click(btn);
    expect(localStorage.getItem('CATPREP_THEME_V1')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    fireEvent.click(btn);
    expect(localStorage.getItem('CATPREP_THEME_V1')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    fireEvent.click(btn);
    expect(localStorage.getItem('CATPREP_THEME_V1')).toBe('system');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('SprintPlansView binds countdown to userData.examTargetDates, adapts to XAT, and resets via ConfirmModal', async () => {
    const futureYear = new Date().getFullYear() + 1;
    const onUpdateUserData = vi.fn();

    const { getByText, queryByText } = render(
      <FeedbackProvider>
        <SprintPlansView
          activeExamId="xat"
          userData={{
            examTargetDates: { xat: `${futureYear}-01-03` },
            sprintChecklist: { '3m-p1-1': true }
          }}
          onUpdateUserData={onUpdateUserData}
        />
      </FeedbackProvider>
    );

    expect(getByText('XAT Sprint Roadmaps & Countdown Plans')).toBeTruthy();
    expect(getByText('XAT 210-Min Strategy Adaptation')).toBeTruthy();
    expect(queryByText('0 Days to CAT')).toBeNull();

    fireEvent.click(getByText('Reset'));
    expect(getByText('Reset Sprint Milestones')).toBeTruthy();

    fireEvent.click(getByText('Reset Milestones'));
    await act(async () => {
      await Promise.resolve();
    });

    expect(onUpdateUserData).toHaveBeenCalledWith(
      expect.objectContaining({
        sprintChecklist: {}
      })
    );
  });

  it('QuestionPractice exposes Topic/Year filters and syncs re-tests through calculateNextSrsState', () => {
    const targetQ = QUESTIONS_BANK.find((q) => q.examId === 'cat' && q.type === 'MCQ');
    expect(targetQ).toBeTruthy();

    let latestUserData = {
      dailyLogs: {},
      questionAttempts: {
        [targetQ.id]: {
          isCorrect: false,
          userAnswer: (targetQ.correctAnswer + 1) % targetQ.options.length,
          timestamp: '2026-12-10T10:00:00.000Z',
          timeSpentSec: 45
        }
      },
      bookmarkedQuestions: {},
      retestAttempts: {},
      customQuestions: []
    };

    const onUpdateUserData = vi.fn((next) => {
      latestUserData = next;
    });

    const { container, getAllByText } = render(
      <FeedbackProvider>
        <QuestionPractice
          activeExamId="cat"
          initialTopicFilter={targetQ.topicId}
          userData={latestUserData}
          onUpdateUserData={onUpdateUserData}
        />
      </FeedbackProvider>
    );

    const selects = container.querySelectorAll('main select, select');
    expect(selects.length).toBeGreaterThanOrEqual(5);
    const yearOptions = Array.from(selects[3].querySelectorAll('option')).map((o) => o.value);
    expect(yearOptions).toContain('2026');
    expect(selects[4].value).toBe(targetQ.topicId);

    // Trigger Re-attempt on target question card
    const card = container.querySelector(`#question-card-${targetQ.id}`);
    expect(card).toBeTruthy();
    const retestBtn = Array.from(card.querySelectorAll('button')).find((b) =>
      /Re-attempt/i.test(b.textContent || '')
    );
    expect(retestBtn).toBeTruthy();
    fireEvent.click(retestBtn);

    // Pick correct option & submit
    const correctLabel = String.fromCharCode(65 + targetQ.correctAnswer);
    const optBtn = Array.from(card.querySelectorAll('button')).find((b) => {
      const first = b.firstElementChild;
      return first && (first.textContent || '').trim() === correctLabel;
    });
    expect(optBtn).toBeTruthy();
    fireEvent.click(optBtn);

    const submitBtn = Array.from(card.querySelectorAll('button')).find((b) =>
      /Submit & Evaluate/i.test(b.textContent || '')
    );
    expect(submitBtn).toBeTruthy();
    fireEvent.click(submitBtn);

    expect(onUpdateUserData).toHaveBeenCalled();
    expect(latestUserData.retestAttempts[targetQ.id].srsStage).toBe(1);
    expect(latestUserData.retestAttempts[targetQ.id].intervalDays).toBe(3);
    expect(latestUserData.retestAttempts[targetQ.id].status).toBe('scheduled');
    expect(latestUserData.bookmarkedQuestions[targetQ.id]).toBeTruthy();
    expect(getAllByText(/Sync Re-tests to SRS/i).length).toBeGreaterThanOrEqual(1);
  });
});
