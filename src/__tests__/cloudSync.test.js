import { describe, it, expect } from 'vitest';
import { stampChangedDomains, mergeCloudAndLocalData } from '../utils/cloudSync';
import { getDefaultUserData } from '../services/storageService';

describe('cloudSync conflict guardrails', () => {
  it('stamps updatedAt only for domains whose fields changed', () => {
    const prev = {
      ...getDefaultUserData(),
      domainUpdatedAt: {
        syllabus: 100,
        mocks: 100,
        mistakes: 100,
        plans: 100,
        daily: 100,
        settings: 100
      }
    };

    const next = {
      ...prev,
      mockReports: [{ id: 'mock-1', totalScore: 88 }]
    };

    const stamped = stampChangedDomains(prev, next, 5000);
    expect(stamped.mocks).toBe(5000);
    expect(stamped.syllabus).toBe(100);
    expect(stamped.mistakes).toBe(100);
    expect(stamped.plans).toBe(100);
  });

  it('merges newer domains from both local offline edits and remote updates without clobbering', () => {
    const base = getDefaultUserData();
    const localData = {
      ...base,
      mockReports: [{ id: 'local-mock', totalScore: 95 }],
      topicProgress: { 'qa-percentages': { status: 'in_progress', confidence: 2 } },
      domainUpdatedAt: {
        syllabus: 1000,
        mocks: 9000, // Local has newer mocks (offline edit)
        mistakes: 3000,
        plans: 1000,
        daily: 2000,
        settings: 2000
      }
    };

    const remoteData = {
      ...base,
      mockReports: [{ id: 'old-remote-mock', totalScore: 70 }],
      topicProgress: { 'qa-percentages': { status: 'completed', confidence: 5 } },
      domainUpdatedAt: {
        syllabus: 8000, // Remote has newer syllabus
        mocks: 2000,
        mistakes: 1500,
        plans: 5000, // Remote has newer plans
        daily: 1000,
        settings: 1000
      }
    };

    const merged = mergeCloudAndLocalData(localData, remoteData);

    expect(merged.mockReports[0].id).toBe('local-mock');
    expect(merged.topicProgress['qa-percentages'].status).toBe('completed');
    expect(merged.domainUpdatedAt.mocks).toBe(9000);
    expect(merged.domainUpdatedAt.syllabus).toBe(8000);
    expect(merged.domainUpdatedAt.plans).toBe(5000);
  });
});
