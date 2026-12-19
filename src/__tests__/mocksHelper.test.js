import { describe, it, expect } from 'vitest';
import { EXAMS_CONFIG } from '../data/examsData';
import {
  calcSectionScore,
  calcUnattemptedPenalty,
  calcGmatCompositeScore,
  computeMockSummary,
  estimatePercentile
} from '../components/mocks/mocksHelper';

describe('mocksHelper', () => {
  const catExam = EXAMS_CONFIG.find((e) => e.id === 'cat');
  const xatExam = EXAMS_CONFIG.find((e) => e.id === 'xat');
  const gmatExam = EXAMS_CONFIG.find((e) => e.id === 'gmat');

  it('computes CAT raw scores (+3 / -1 / 0) and Panic Delta', () => {
    const summary = computeMockSummary(catExam, {
      varc: {
        total: 24,
        attempted: 18,
        correct: 13,
        incorrectMcq: 4,
        incorrectTita: 1,
        capabilityMarks: 45
      },
      dilr: {
        total: 20,
        attempted: 12,
        correct: 9,
        incorrectMcq: 3,
        incorrectTita: 0,
        capabilityMarks: 36
      },
      qa: {
        total: 22,
        attempted: 14,
        correct: 11,
        incorrectMcq: 2,
        incorrectTita: 1,
        capabilityMarks: 42
      }
    });

    // VARC: 13*3 - 4 = 35; DILR: 9*3 - 3 = 24; QA: 11*3 - 2 = 31 => 90
    expect(summary.sectionResults.varc.score).toBe(35);
    expect(summary.sectionResults.dilr.score).toBe(24);
    expect(summary.sectionResults.qa.score).toBe(31);
    expect(summary.totalScore).toBe(90);
    expect(summary.totalCapability).toBe(123);
    expect(summary.panicDelta).toBe(33);
    expect(summary.accuracy).toBe(75); // 33 / 44
    expect(summary.percentileEstimate).toContain('99.0');
  });

  it('computes XAT scoring with unattempted penalty beyond 8 free skips', () => {
    // 75 total questions; 55 attempted -> 20 unattempted -> 12 excess -> -1.2 penalty
    const summary = computeMockSummary(xatExam, {
      valr: { total: 26, attempted: 20, correct: 15, incorrectMcq: 5, capabilityMarks: 18 },
      dm: { total: 21, attempted: 18, correct: 14, incorrectMcq: 4, capabilityMarks: 16 },
      qadi: { total: 28, attempted: 17, correct: 13, incorrectMcq: 4, capabilityMarks: 17 }
    });

    // Section raw: VALR = 15 - 1.25 = 13.75; DM = 14 - 1 = 13; QADI = 13 - 1 = 12 => 38.75
    expect(summary.sectionResults.valr.score).toBe(13.75);
    expect(summary.sectionResults.dm.score).toBe(13);
    expect(summary.sectionResults.qadi.score).toBe(12);
    expect(summary.unattemptedInfo.unattempted).toBe(20);
    expect(summary.unattemptedInfo.excessUnattempted).toBe(12);
    expect(summary.unattemptedInfo.penalty).toBe(-1.2);
    expect(summary.totalScore).toBe(37.55);
    expect(summary.totalCapability).toBe(51);
    expect(summary.panicDelta).toBe(13.45);
  });

  it('does not penalize XAT unattempted questions within the 8-question allowance', () => {
    const res = calcUnattemptedPenalty(75, 67, xatExam.scoringModel);
    expect(res).toEqual({ unattempted: 8, excessUnattempted: 0, penalty: 0 });
  });

  it('computes GMAT Focus scaled composite score (205-805) and Panic Delta', () => {
    expect(calcGmatCompositeScore([60, 60, 60], gmatExam.scoringModel)).toBe(205);
    expect(calcGmatCompositeScore([90, 90, 90], gmatExam.scoringModel)).toBe(805);
    expect(calcGmatCompositeScore([85, 85, 85], gmatExam.scoringModel)).toBe(705);

    const summary = computeMockSummary(gmatExam, {
      qr: { total: 21, attempted: 21, correct: 17, scaledScore: 84, capabilityMarks: 87 },
      vr: { total: 23, attempted: 23, correct: 18, scaledScore: 83, capabilityMarks: 86 },
      di: { total: 20, attempted: 20, correct: 15, scaledScore: 82, capabilityMarks: 85 }
    });

    expect(calcSectionScore({ scaledScore: 95 }, gmatExam.scoringModel)).toBe(90);
    expect(summary.totalScore).toBe(665);
    expect(summary.totalCapability).toBe(725);
    expect(summary.panicDelta).toBe(60);
    expect(estimatePercentile(715, 'gmat')).toContain('M7');
  });
});
