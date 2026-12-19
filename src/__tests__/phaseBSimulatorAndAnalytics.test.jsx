import React from 'react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import { EXAMS_CONFIG } from '../data/examsData';
import { QUESTIONS_BANK } from '../data/questionsData';
import { FeedbackProvider } from '../context/FeedbackContext';
import {
  buildSimulatorPresets,
  orderQuestionsPreservingSets,
  resolveSimulatorPlan,
  computeSimulatorSummary
} from '../components/practice/simulatorHelpers';
import { TimedDrillMode } from '../components/practice/TimedDrillMode';
import { MockScorecard } from '../components/MockScorecard';
import { ActivityHeatmapCard } from '../components/dashboard/ActivityHeatmapCard';
import { TopicAccuracyCard } from '../components/syllabus/TopicAccuracyCard';
import { ResourcesGuide } from '../components/ResourcesGuide';

describe('Phase B Simulator, Autopsy, Analytics & Multi-Exam Resources', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('simulatorHelpers builds CAT/XAT/GMAT full mocks, preserves groupId atomic sets, and computes XAT/GMAT scoring', () => {
    const catExam = EXAMS_CONFIG.find((e) => e.id === 'cat');
    const xatExam = EXAMS_CONFIG.find((e) => e.id === 'xat');
    const gmatExam = EXAMS_CONFIG.find((e) => e.id === 'gmat');

    const catFull = buildSimulatorPresets(catExam).find((p) => p.id === 'full-mock');
    const xatFull = buildSimulatorPresets(xatExam).find((p) => p.id === 'full-mock');
    const gmatFull = buildSimulatorPresets(gmatExam).find((p) => p.id === 'full-mock');

    expect(catFull.durationSec).toBe(120 * 60);
    expect(catFull.sectionsPlanConfig.map((s) => s.label)).toEqual(['VARC', 'DILR', 'QA']);
    expect(xatFull.durationSec).toBe(210 * 60);
    expect(xatFull.sectionsPlanConfig).toHaveLength(4);
    expect(gmatFull.durationSec).toBe(135 * 60);
    expect(gmatFull.sectionsPlanConfig).toHaveLength(3);

    // Order preservation: multi-question set remains contiguous when shuffled
    const catPool = QUESTIONS_BANK.filter((q) => q.examId === 'cat');
    const shuffled = orderQuestionsPreservingSets(catPool, {
      poolOrder: 'shuffled',
      rng: () => 0.37
    });
    const bookstoreIndices = shuffled
      .map((q, idx) => (q.groupId === 'group-cat-dilr-bookstore' ? idx : -1))
      .filter((idx) => idx !== -1);
    expect(bookstoreIndices).toHaveLength(4);
    expect(bookstoreIndices[3] - bookstoreIndices[0]).toBe(3);

    // Unattempted-first puts attempted question at the end
    const firstQId = catPool[0].id;
    const unattemptedFirst = orderQuestionsPreservingSets(catPool.slice(0, 6), {
      poolOrder: 'unattempted',
      questionAttempts: { [firstQId]: { isCorrect: true } }
    });
    expect(unattemptedFirst[unattemptedFirst.length - 1].id).toBe(firstQId);

    // Full mock resolution & topic filter resolution
    const fullPlan = resolveSimulatorPlan({
      preset: catFull,
      examQuestions: catPool
    });
    expect(fullPlan.sectionsPlan.length).toBe(3);

    // XAT summary: 15 non-GK questions skipped (>8) => -0.7 penalty
    const xatQuestions = Array.from({ length: 15 }, (_, idx) => ({
      id: `xat-q-${idx}`,
      examId: 'xat',
      sectionId: 'xat-val',
      type: 'MCQ',
      correctAnswer: 0
    }));
    const xatSummary = computeSimulatorSummary({
      currentExam: xatExam,
      sectionsPlan: [{ sectionId: 'xat-val', label: 'VALR', questions: xatQuestions }],
      drillQuestions: xatQuestions,
      answers: { 'xat-q-0': 0 }, // 1 correct, 14 unattempted => 6 penalized skips * -0.1 = -0.6; 1 - 0.6 = 0.4
      presetMode: 'full-mock'
    });
    expect(xatSummary.unattemptedPenalty).toBe(-0.6);
    expect(xatSummary.netScore).toBe(0.4);

    // GMAT summary includes 205-805 scaled estimate
    const gmatQuestions = QUESTIONS_BANK.filter((q) => q.examId === 'gmat').slice(0, 6);
    const gmatAnswers = Object.fromEntries(gmatQuestions.map((q) => [q.id, q.correctAnswer]));
    const gmatSummary = computeSimulatorSummary({
      currentExam: gmatExam,
      sectionsPlan: [{ sectionId: 'gmat-qr', label: 'QR', questions: gmatQuestions }],
      drillQuestions: gmatQuestions,
      answers: gmatAnswers,
      presetMode: 'full-mock'
    });
    expect(gmatSummary.scaledScoreEstimate).toBeGreaterThanOrEqual(205);
    expect(gmatSummary.scaledScoreEstimate).toBeLessThanOrEqual(805);
  });

  it('TimedDrillMode launches 120-min locked CAT full mock and advances through locked sections to summary', () => {
    const catExam = EXAMS_CONFIG.find((e) => e.id === 'cat');
    const catQuestions = QUESTIONS_BANK.filter((q) => q.examId === 'cat');
    const onCommitDrillResults = vi.fn();

    const { getByText } = render(
      <TimedDrillMode
        isOpen={true}
        onClose={() => {}}
        currentExam={catExam}
        allQuestions={catQuestions}
        questionAttempts={{}}
        onCommitDrillResults={onCommitDrillResults}
        onSendMistakesToNotebook={() => {}}
      />
    );

    fireEvent.click(getByText('Full CAT Mock (120 mins • 3 Locked Sections)'));
    const startBtn = getByText(/Start Simulation/);
    fireEvent.click(startBtn);

    // Section 1 is active (VARC), upcoming sections locked
    expect(getByText(/VARC Section • Question 1/)).toBeTruthy();

    // Advance Section 1 -> 2 -> 3 -> Finish
    fireEvent.click(getByText(/Submit Section/));
    expect(getByText(/DILR Section • Question 1/)).toBeTruthy();

    fireEvent.click(getByText(/Submit Section/));
    expect(getByText(/QA Section • Question 1/)).toBeTruthy();

    fireEvent.click(getByText('Submit Drill'));
    expect(getByText('CAT Full-Mock Scorecard Summary')).toBeTruthy();
  });

  it('MockScorecard supports editing an existing mock autopsy via LogMockModal', () => {
    const mockReport = {
      id: 'mock-edit-1',
      examId: 'cat',
      name: 'SimCAT 12',
      platform: 'IMS SimCAT',
      date: '2026-10-15',
      scoringType: 'raw',
      maxScore: 198,
      sections: {
        varc: {
          total: 24,
          attempted: 18,
          correct: 12,
          incorrectMcq: 5,
          incorrectTita: 1,
          score: 31,
          capabilityMarks: 40
        },
        dilr: {
          total: 20,
          attempted: 10,
          correct: 8,
          incorrectMcq: 2,
          incorrectTita: 0,
          score: 22,
          capabilityMarks: 30
        },
        qa: {
          total: 22,
          attempted: 14,
          correct: 10,
          incorrectMcq: 3,
          incorrectTita: 1,
          score: 27,
          capabilityMarks: 36
        }
      },
      totalScore: 80,
      totalAttempted: 42,
      totalCorrect: 30,
      totalQuestions: 66,
      totalCapability: 106,
      panicDelta: 26,
      accuracy: 71.4,
      percentileEstimate: '99.0–99.3%ile'
    };

    const onUpdateUserData = vi.fn();
    const { getByTitle, getByText } = render(
      <FeedbackProvider>
        <MockScorecard
          activeExamId="cat"
          userData={{ mockReports: [mockReport] }}
          onUpdateUserData={onUpdateUserData}
        />
      </FeedbackProvider>
    );

    fireEvent.click(getByTitle('Edit mock & update Untimed Capability autopsy'));
    expect(getByText('Edit & Update Autopsy: SimCAT 12')).toBeTruthy();

    fireEvent.click(getByText('Update Scorecard'));
    expect(onUpdateUserData).toHaveBeenCalledTimes(1);
    expect(onUpdateUserData.mock.calls[0][0].mockReports[0].id).toBe('mock-edit-1');
  });

  it('ActivityHeatmapCard, TopicAccuracyCard, and ResourcesGuide render telemetry and multi-exam tabs', () => {
    const todayStr = '2026-12-19';
    const onPracticeTopic = vi.fn();
    const catExam = EXAMS_CONFIG.find((e) => e.id === 'cat');
    const catQs = QUESTIONS_BANK.filter((q) => q.examId === 'cat');
    const firstQ = catQs.find((q) => q.topicId === 'qa-percentages');

    const { getByText, getAllByText } = render(
      <>
        <ActivityHeatmapCard
          todayStr={todayStr}
          dailyLogs={{ [todayStr]: { questionsSolved: 12, minutesSpent: 45 } }}
          streakHistory={[todayStr]}
        />
        <TopicAccuracyCard
          currentExam={catExam}
          allQuestions={catQs}
          questionAttempts={{
            [firstQ.id]: { isCorrect: false, timeSpentSec: 125 }
          }}
          onPracticeTopic={onPracticeTopic}
        />
        <ResourcesGuide activeExamId="cat" />
      </>
    );

    expect(getByText(/Study Consistency Heatmap/)).toBeTruthy();
    expect(getByText(/Topic Accuracy & Pacing Matrix/)).toBeTruthy();

    fireEvent.click(getAllByText('Practice')[0]);
    expect(onPracticeTopic).toHaveBeenCalledWith(firstQ.topicId);

    // Switch exam tab inside ResourcesGuide
    fireEvent.click(getByText('GMAT Focus'));
    expect(getByText('GMAT Focus Edition Resources & Official Repositories')).toBeTruthy();
  });
});
