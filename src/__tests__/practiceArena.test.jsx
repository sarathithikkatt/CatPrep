import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import { CatCalculatorModal } from '../components/practice/CatCalculatorModal';
import { SetSplitView } from '../components/practice/SetSplitView';
import { questionGroups, QUESTIONS_BANK } from '../data/questionsData';

describe('Phase 2 Practice Arena components', () => {
  afterEach(() => {
    cleanup();
  });

  it('CatCalculatorModal performs mouse-click arithmetic and ignores keyboard digit input', () => {
    const { getByText, getByTestId, getByRole } = render(
      <CatCalculatorModal isOpen={true} onClose={() => {}} />
    );

    const dialog = getByRole('dialog');
    fireEvent.keyDown(dialog, { key: '9' });
    expect(getByTestId('cat-calc-display').textContent).toBe('0');

    fireEvent.click(getByText('7'));
    fireEvent.click(getByText('*'));
    fireEvent.click(getByText('8'));
    fireEvent.click(getByText('='));
    expect(getByTestId('cat-calc-display').textContent).toBe('56');

    fireEvent.click(getByText('MS'));
    fireEvent.click(getByText('C'));
    expect(getByTestId('cat-calc-display').textContent).toBe('0');
    fireEvent.click(getByText('MR'));
    expect(getByTestId('cat-calc-display').textContent).toBe('56');

    fireEvent.click(getByText('C'));
    fireEvent.click(getByText('8'));
    fireEvent.click(getByText('1'));
    fireEvent.click(getByText('√'));
    expect(getByTestId('cat-calc-display').textContent).toBe('9');
  });

  it('SetSplitView renders 4-Q set passage, table, and switches linked questions', () => {
    const group = questionGroups['group-cat-dilr-bookstore'];
    const setQuestions = QUESTIONS_BANK.filter((q) => q.groupId === group.id);
    expect(setQuestions.length).toBe(4);

    let activatedId = setQuestions[0].id;
    const { getByText, getAllByText, rerender } = render(
      <SetSplitView
        group={group}
        questions={setQuestions}
        activeQuestionId={activatedId}
        onActivateQuestion={(id) => {
          activatedId = id;
        }}
        renderQuestionCard={(q) => <div data-testid="active-q">{q.question}</div>}
      />
    );

    expect(getAllByText(group.title).length).toBeGreaterThanOrEqual(1);
    expect(getByText('Q1 / 4')).toBeTruthy();
    expect(getByText('Genre Total')).toBeTruthy();

    fireEvent.click(getByText('Q2'));
    expect(activatedId).toBe(setQuestions[1].id);

    rerender(
      <SetSplitView
        group={group}
        questions={setQuestions}
        activeQuestionId={activatedId}
        onActivateQuestion={(id) => {
          activatedId = id;
        }}
        renderQuestionCard={(q) => <div data-testid="active-q">{q.question}</div>}
      />
    );
    expect(getByText('Q2 / 4')).toBeTruthy();
    expect(getByText(setQuestions[1].question)).toBeTruthy();
  });
});
