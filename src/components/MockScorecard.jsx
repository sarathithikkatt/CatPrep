import React, { useState, useMemo } from 'react';
import { BarChart2 } from 'lucide-react';
import { EXAMS_CONFIG } from '../data/examsData';
import { EmptyState } from './common/EmptyState';
import { MockScorecardHeader } from './mocks/MockScorecardHeader';
import { PanicDeltaInsightCard } from './mocks/PanicDeltaInsightCard';
import { MockTrendChart } from './mocks/MockTrendChart';
import { MockReportCard } from './mocks/MockReportCard';
import { LogMockModal } from './mocks/LogMockModal';

/**
 * MockScorecard Page:
 * Schema-driven multi-exam mock tracker (CAT, XAT, GMAT Focus) with Panic Delta trendlines.
 */
export const MockScorecard = ({ activeExamId = 'cat', userData, onUpdateUserData }) => {
  const [showAddModal, setShowAddModal] = useState(false);

  const currentExam = useMemo(
    () => EXAMS_CONFIG.find((e) => e.id === activeExamId) || EXAMS_CONFIG[0],
    [activeExamId]
  );

  const examMocks = useMemo(
    () => (userData.mockReports || []).filter((m) => (m.examId || 'cat') === currentExam.id),
    [userData.mockReports, currentExam.id]
  );

  const handleSaveMock = (newReport) => {
    const updated = [newReport, ...(userData.mockReports || [])];
    onUpdateUserData({
      ...userData,
      mockReports: updated
    });
  };

  const handleDeleteMock = (id) => {
    if (confirm('Delete this mock test report?')) {
      const updated = (userData.mockReports || []).filter((m) => m.id !== id);
      onUpdateUserData({
        ...userData,
        mockReports: updated
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <MockScorecardHeader
        currentExam={currentExam}
        onOpenAddModal={() => setShowAddModal(true)}
      />

      {/* Diagnostics Insight Card: What is Capability Score? */}
      <PanicDeltaInsightCard />

      {/* Dual-Line Timed vs. Untimed Capability Trendline */}
      <MockTrendChart mocks={examMocks} currentExam={currentExam} />

      {/* Mock Tests List */}
      {examMocks.length === 0 ? (
        <EmptyState
          icon={BarChart2}
          title={`No ${currentExam.id.toUpperCase()} Mock Tests Logged Yet`}
          description={`Record your ${currentExam.name} mocks to plot Timed vs. Capability trendlines, track percentiles, and shrink your Panic Delta.`}
          actionLabel={`Log First ${currentExam.id.toUpperCase()} Mock`}
          onAction={() => setShowAddModal(true)}
        />
      ) : (
        <div className="space-y-4">
          {examMocks.map((mock) => (
            <MockReportCard key={mock.id} mock={mock} onDeleteMock={handleDeleteMock} />
          ))}
        </div>
      )}

      {/* Schema-Driven Log Mock Score Modal */}
      <LogMockModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        currentExam={currentExam}
        onSaveMock={handleSaveMock}
      />
    </div>
  );
};
