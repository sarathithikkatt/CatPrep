import React, { useState, useMemo } from 'react';
import { BarChart2 } from 'lucide-react';
import { EXAMS_CONFIG } from '../data/examsData';
import { useFeedback } from '../context/feedbackContextObject';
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
  const [editingMock, setEditingMock] = useState(null);
  const { confirmAction, toast } = useFeedback();

  const currentExam = useMemo(
    () => EXAMS_CONFIG.find((e) => e.id === activeExamId) || EXAMS_CONFIG[0],
    [activeExamId]
  );

  const examMocks = useMemo(
    () => (userData.mockReports || []).filter((m) => (m.examId || 'cat') === currentExam.id),
    [userData.mockReports, currentExam.id]
  );

  const handleSaveMock = (report) => {
    const existing = userData.mockReports || [];
    const isEditing = existing.some((m) => m.id === report.id);
    const updated = isEditing
      ? existing.map((m) => (m.id === report.id ? report : m))
      : [report, ...existing];
    onUpdateUserData({
      ...userData,
      mockReports: updated
    });
    toast.success(
      isEditing
        ? `${report.name} updated with autopsy capability scores.`
        : `${report.name} scorecard logged.`
    );
    setEditingMock(null);
  };

  const handleOpenCreateModal = () => {
    setEditingMock(null);
    setShowAddModal(true);
  };

  const handleOpenEditModal = (mock) => {
    setEditingMock(mock);
    setShowAddModal(true);
  };

  const handleDeleteMock = async (id) => {
    const accepted = await confirmAction({
      title: 'Delete Mock Report',
      message: 'Delete this mock test report? This action cannot be undone.',
      confirmLabel: 'Delete Report',
      variant: 'danger'
    });
    if (accepted) {
      const updated = (userData.mockReports || []).filter((m) => m.id !== id);
      onUpdateUserData({
        ...userData,
        mockReports: updated
      });
      toast.info('Mock report deleted.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <MockScorecardHeader currentExam={currentExam} onOpenAddModal={handleOpenCreateModal} />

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
          onAction={handleOpenCreateModal}
        />
      ) : (
        <div className="space-y-4">
          {examMocks.map((mock) => (
            <MockReportCard
              key={mock.id}
              mock={mock}
              onEditMock={handleOpenEditModal}
              onDeleteMock={handleDeleteMock}
            />
          ))}
        </div>
      )}

      {/* Schema-Driven Log / Edit Mock Score Modal */}
      <LogMockModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setEditingMock(null);
        }}
        currentExam={currentExam}
        onSaveMock={handleSaveMock}
        editingMock={editingMock}
      />
    </div>
  );
};
