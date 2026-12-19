import React from 'react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, fireEvent, cleanup, act } from '@testing-library/react';
import { EXAMS_CONFIG } from '../data/examsData';
import { QUESTIONS_BANK } from '../data/questionsData';
import {
  buildFullBackupPayload,
  importUserDataJSON,
  getDefaultUserData
} from '../services/storageService';
import { DOMAIN_FIELD_GROUPS } from '../utils/cloudSync';
import { blobToBase64, base64ToBlob } from '../services/db';
import { useStudyPlans } from '../hooks/useStudyPlans';
import {
  generateIcsCalendarContent,
  buildSrsReviewEvents,
  buildStudyScheduleEvents
} from '../utils/icsExport';
import { buildOfflineSocraticHint, getSocraticHint } from '../utils/gemini';
import { FeedbackProvider } from '../context/FeedbackContext';
import { QuestionDiagram } from '../components/practice/QuestionDiagram';
import { QuestionCard } from '../components/practice/QuestionCard';
import { MistakeNotebook } from '../components/MistakeNotebook';
import { FlashcardModal } from '../components/syllabus/FlashcardModal';
import { StudyPlanner } from '../components/StudyPlanner';

vi.mock('canvas-confetti', () => ({
  default: vi.fn()
}));

const StudyPlanHarness = () => {
  const { activeTrackId, activeTrackState } = useStudyPlans();
  return (
    <div>
      <span data-testid="track-id">{activeTrackId}</span>
      <span data-testid="completed-count">{activeTrackState.completedTaskIds.length}</span>
    </div>
  );
};

describe('Phase C & Phase D Core Features, Curriculum Parity, Sync & Exports', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('maintains 100% curriculum question + lecture parity and verified XAT/GMAT answer keys', () => {
    EXAMS_CONFIG.forEach((exam) => {
      const examQuestions = QUESTIONS_BANK.filter((q) => q.examId === exam.id);
      exam.sections.forEach((sec) => {
        sec.modules.forEach((mod) => {
          mod.topics.forEach((topic) => {
            expect(topic.lectures?.length || 0).toBeGreaterThanOrEqual(1);
            const topicQs = examQuestions.filter((q) => q.topicId === topic.id);
            expect(topicQs.length).toBeGreaterThanOrEqual(1);
          });
        });
      });
    });

    const xatArithQ2 = QUESTIONS_BANK.find((q) => q.id === 'xat-2024-qadi-arith-q2');
    const gmatMsrQ2 = QUESTIONS_BANK.find((q) => q.id === 'gmat-focus-di-msr-q2');
    expect(xatArithQ2.correctAnswer).toBe(0);
    expect(gmatMsrQ2.correctAnswer).toBe(4);
  });

  it('hydrates useStudyPlans live on v2 JSON backup import and maps cloud sync domains', async () => {
    expect(DOMAIN_FIELD_GROUPS.plans).toContain('studyPlans');
    expect(DOMAIN_FIELD_GROUPS.syllabus).toContain('customFlashcards');

    const { getByTestId } = render(<StudyPlanHarness />);
    expect(getByTestId('completed-count').textContent).toBe('0');

    const payload = await buildFullBackupPayload(getDefaultUserData());
    payload.studyPlans = {
      activeTrackId: '1-month',
      tracks: {
        '3-month': { startDate: '2026-08-01', completedTaskIds: [] },
        '1-month': { startDate: '2026-10-01', completedTaskIds: ['1m-p1-1', '1m-p1-2'] },
        '1-week': { startDate: '2026-11-20', completedTaskIds: [] }
      }
    };

    await act(async () => {
      await importUserDataJSON(payload);
    });

    expect(getByTestId('track-id').textContent).toBe('1-month');
    expect(getByTestId('completed-count').textContent).toBe('2');
  });

  it('roundtrips media Blob base64 encoding cleanly for IndexedDB & cloud sync', async () => {
    const sampleBlob = new Blob(['diagram-webp-binary-data'], { type: 'image/webp' });
    const dataUrl = await blobToBase64(sampleBlob);
    expect(dataUrl).toMatch(/^data:image\/webp;base64,/);

    const restored = base64ToBlob(dataUrl);
    expect(restored.type).toBe('image/webp');
    expect(restored.size).toBe(sampleBlob.size);
  });

  it('renders all 6 declarative SVG QuestionDiagram types cleanly', () => {
    const diagrams = [
      { type: 'cone-spheres', title: 'Cone Recast' },
      {
        type: 'bar-chart',
        title: 'Revenue Bars',
        seriesNames: ['Target', 'Actual'],
        categories: [
          { label: 'Q1', values: [40, 80] },
          { label: 'Q2', values: [50, 95] }
        ]
      },
      {
        type: 'pie-chart',
        title: 'Market Share',
        slices: [
          { label: 'Alpha', percent: 60 },
          { label: 'Beta', percent: 40 }
        ]
      },
      {
        type: 'venn-3',
        title: 'Triple Overlap',
        sets: [
          { label: 'A', value: 30 },
          { label: 'B', value: 25 },
          { label: 'C', value: 20 }
        ],
        centerLabel: '5'
      },
      {
        type: 'network-graph',
        title: 'Supply Flow',
        nodes: [
          { id: 'S', x: 40, y: 80, label: 'S' },
          { id: 'T', x: 260, y: 80, label: 'T' }
        ],
        edges: [{ from: 'S', to: 'T', weight: '10' }]
      },
      {
        type: 'cube-grid',
        title: 'Painted Cube',
        size: 3
      }
    ];

    const { getAllByRole } = render(
      <div>
        {diagrams.map((d) => (
          <QuestionDiagram key={d.type} diagram={d} />
        ))}
      </div>
    );

    expect(getAllByRole('img')).toHaveLength(6);
  });

  it('MistakeNotebook scopes exams, converts errors To Flashcard, and FlashcardModal creates custom cards', () => {
    const catQ = QUESTIONS_BANK.find((q) => q.examId === 'cat');
    const xatQ = QUESTIONS_BANK.find((q) => q.examId === 'xat');
    const onUpdateUserData = vi.fn();

    const userData = {
      ...getDefaultUserData(),
      bookmarkedQuestions: {
        [catQ.id]: { reason: 'Concept Gap', notes: 'Watch boundary edge case' },
        [xatQ.id]: { reason: 'Calculation Slip', notes: 'Cross check ratios' }
      },
      retestAttempts: {},
      customFlashcards: []
    };

    const { getByText, getAllByText, getByPlaceholderText, getByRole } = render(
      <FeedbackProvider>
        <MistakeNotebook
          activeExamId="cat"
          userData={userData}
          onUpdateUserData={onUpdateUserData}
          onNavigateToPractice={() => {}}
          onRetestInPractice={() => {}}
        />
      </FeedbackProvider>
    );

    // CAT Only active by default (+1 other exam shown on All Exams pill)
    expect(getByText('All Exams (+1)')).toBeTruthy();

    // Save CAT mistake to custom flashcards
    fireEvent.click(getAllByText('To Flashcard')[0]);
    expect(onUpdateUserData).toHaveBeenCalledTimes(1);
    const createdCard = onUpdateUserData.mock.calls[0][0].customFlashcards[0];
    expect(createdCard.sourceQuestionId).toBe(catQ.id);

    // Switch to All Exams
    fireEvent.click(getByText('All Exams (+1)'));
    expect(getByText('2 Questions')).toBeTruthy();

    cleanup();

    // Render FlashcardModal and add a custom flashcard
    const catExam = EXAMS_CONFIG.find((e) => e.id === 'cat');
    const onAddCustomFlashcard = vi.fn();
    render(
      <FlashcardModal
        isOpen={true}
        onClose={() => {}}
        currentExam={catExam}
        topicProgress={{}}
        customFlashcards={[createdCard]}
        onUpdateTopicProgress={() => {}}
        onAddCustomFlashcard={onAddCustomFlashcard}
        onDeleteCustomFlashcard={() => {}}
      />
    );

    fireEvent.click(getByText('Add Card'));
    fireEvent.change(getByPlaceholderText(/Euler Totient/), {
      target: { value: 'Remainders Binomial Shortcut' }
    });
    fireEvent.change(getByPlaceholderText(/Formula, shortcut, or trap takeaway/), {
      target: { value: '(a + 1)^n ≡ 1 (mod a)' }
    });
    fireEvent.click(getByRole('button', { name: 'Save Flashcard' }));
    expect(onAddCustomFlashcard).toHaveBeenCalledTimes(1);
  });

  it('icsExport generates valid RFC 5545 calendars for SRS reviews and weekly study schedule', () => {
    const sampleQ = QUESTIONS_BANK.find((q) => q.examId === 'cat');
    const srsEvents = buildSrsReviewEvents({
      questions: [sampleQ],
      retestAttempts: {
        [sampleQ.id]: { status: 'due', nextReviewDate: '2026-12-20', intervalDays: 3 }
      },
      todayDateStr: '2026-12-19',
      activeExamId: 'cat'
    });

    expect(srsEvents).toHaveLength(1);
    expect(srsEvents[0].dateStr).toBe('2026-12-20');

    const weeklyEvents = buildStudyScheduleEvents({
      weeklyPlan: [
        {
          dayId: 'mon',
          dayName: 'Monday',
          theme: 'Quant Foundation',
          tasks: [
            {
              id: '1',
              title: 'Arithmetic PYQs',
              pillar: 'enhance',
              section: 'qa',
              minutes: 45,
              completed: false
            }
          ]
        }
      ],
      todayDateStr: '2026-12-19',
      activeExamId: 'cat',
      examTargetDate: '2027-11-28'
    });

    expect(weeklyEvents).toHaveLength(2); // 1 weekday block + 1 exam milestone
    const ics = generateIcsCalendarContent([...srsEvents, ...weeklyEvents], {
      calendarName: 'CAT Prep Schedule'
    });

    expect(ics).toContain('BEGIN:VCALENDAR\r\n');
    expect(ics).toContain('BEGIN:VEVENT\r\n');
    expect(ics).toContain('SRS Mistake Re-test (1 Question)');
    expect(ics).toContain('CAT Exam Target Day');
    expect(ics).toContain('END:VCALENDAR\r\n');
  });

  it('Socratic Hints coach progressively without leaking options, and StudyPlanner injects AI adaptive tasks', async () => {
    const q = QUESTIONS_BANK.find((item) => item.id === 'xat-2024-qadi-arith-q2');
    const hint1 = buildOfflineSocraticHint({ question: q, hintLevel: 1 });
    const hint2 = buildOfflineSocraticHint({ question: q, hintLevel: 2 });
    const hint3 = buildOfflineSocraticHint({ question: q, hintLevel: 3 });

    expect(hint1.nudge).not.toMatch(/Option [A-E]/);
    expect(hint2.level).toBe(2);
    expect(hint3.level).toBe(3);

    const apiHint = await getSocraticHint({ question: q, hintLevel: 1, examId: 'xat' });
    expect(apiHint.source).toBe('offline');

    // Interactive QuestionCard pre-submission hint button
    const { getByText } = render(
      <QuestionCard
        question={q}
        index={0}
        isSubmitted={false}
        onSelectOption={() => {}}
        onInputTita={() => {}}
        onSubmitAnswer={() => {}}
        onRetestQuestion={() => {}}
        onToggleBookmark={() => {}}
      />
    );

    await act(async () => {
      fireEvent.click(getByText('Socratic Hint (1/3)'));
    });
    expect(getByText(/Socratic Coaching Hints \(1\/3\)/)).toBeTruthy();

    cleanup();

    // StudyPlanner -> R-E-S-T Weekly -> AI Adaptive Plan -> Apply task
    const onUpdateUserData = vi.fn();
    const { getByText: getPlannerText, getAllByText } = render(
      <FeedbackProvider>
        <StudyPlanner
          activeExamId="cat"
          userData={getDefaultUserData()}
          onUpdateUserData={onUpdateUserData}
          onNavigateAction={() => {}}
        />
      </FeedbackProvider>
    );

    fireEvent.click(getPlannerText('R-E-S-T Weekly'));
    await act(async () => {
      fireEvent.click(getPlannerText('AI Adaptive Plan'));
    });

    expect(getPlannerText('Adaptive Weekly Schedule Coach')).toBeTruthy();
    fireEvent.click(getAllByText(/Add to /)[0]);
    expect(onUpdateUserData).toHaveBeenCalledTimes(1);
    expect(Array.isArray(onUpdateUserData.mock.calls[0][0].weeklyPlanner)).toBe(true);
  });
});
