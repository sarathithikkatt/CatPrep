import React, { useState } from 'react';
import { ResourcesHeader } from './resources/ResourcesHeader';
import { ScorePercentileTable } from './resources/ScorePercentileTable';
import { PastPapersRepository } from './resources/PastPapersRepository';
import { VideoMasterclassesList } from './resources/VideoMasterclassesList';
import { ExamExtensibilityCards } from './resources/ExamExtensibilityCards';

/**
 * ResourcesGuide Page:
 * Curated authentic past paper repositories, video lectures,
 * historical score vs percentile cutoffs across CAT / XAT / GMAT Focus,
 * and multi-exam extensibility blueprint.
 */
export const ResourcesGuide = ({ activeExamId = 'cat' }) => {
  const [selectedExam, setSelectedExam] = useState(activeExamId);
  const [prevExamId, setPrevExamId] = useState(activeExamId);

  if (prevExamId !== activeExamId) {
    setPrevExamId(activeExamId);
    setSelectedExam(activeExamId);
  }

  return (
    <div className="space-y-6">
      {/* Header Banner with Multi-Exam Tabs */}
      <ResourcesHeader selectedExam={selectedExam} onSelectExam={setSelectedExam} />

      {/* 1. Score vs Percentile Benchmarks */}
      <ScorePercentileTable selectedExam={selectedExam} />

      {/* 2. Official Past Papers & Free Video Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PastPapersRepository selectedExam={selectedExam} />
        <VideoMasterclassesList selectedExam={selectedExam} />
      </div>

      {/* 3. Multi-Exam Extensibility Blueprint */}
      <ExamExtensibilityCards />
    </div>
  );
};
