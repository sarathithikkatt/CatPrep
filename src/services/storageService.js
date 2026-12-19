import { db, isIndexedDBAvailable, blobToBase64, base64ToBlob } from './db';

// Storage Service: Hybrid LocalStorage (lightweight preferences) + IndexedDB via Dexie (heavy collections)

export const STORAGE_KEY = 'CATPREP_USER_DATA_V1';
export const STUDY_PLANS_STORAGE_KEY = 'catprep_study_plans_v1';
export const STUDY_PLANS_UPDATED_EVENT = 'catprep:study-plans-updated';
export const MIGRATION_FLAG_KEY = 'CATPREP_MIGRATED_IDB_V1';

export const DEFAULT_EXAM_TARGET_DATES = {
  cat: '2027-11-28',
  xat: '2027-01-03',
  gmat: '2027-06-15'
};

export const getDefaultUserData = () => {
  const today = new Date().toISOString().split('T')[0];
  return {
    activeExamId: 'cat',
    examTargetDates: { ...DEFAULT_EXAM_TARGET_DATES },
    dailyTarget: {
      questions: 25,
      minutes: 120
    },
    dailyLogs: {
      [today]: {
        date: today,
        questionsSolved: 0,
        correctCount: 0,
        incorrectCount: 0,
        minutesSpent: 0,
        notes: ''
      }
    },
    topicProgress: {
      'qa-percentages': {
        status: 'completed',
        confidence: 4,
        hoursSpent: 8,
        notes: 'Mastered multiplier and successive changes'
      },
      'qa-timework': {
        status: 'in_progress',
        confidence: 3,
        hoursSpent: 4,
        notes: 'Need more practice on alternate days'
      },
      'qa-logs': {
        status: 'completed',
        confidence: 5,
        hoursSpent: 5,
        notes: 'Strong in base change properties'
      },
      'dilr-arrangements': {
        status: 'in_progress',
        confidence: 3,
        hoursSpent: 6,
        notes: 'Circular arrangements need speed'
      },
      'varc-parajumbles': {
        status: 'in_progress',
        confidence: 4,
        hoursSpent: 5,
        notes: 'Look for mandatory pronoun pairs'
      }
    },
    customQuestions: [],
    questionAttempts: {},
    bookmarkedQuestions: {},
    streak: {
      currentStreak: 1,
      lastActiveDate: today,
      history: [today]
    },
    mockReports: [],
    retestAttempts: {},
    customFlashcards: [],
    weeklyPlanner: null,
    sprintChecklist: {},
    studyPlans: getDefaultStudyPlansState(),
    domainUpdatedAt: {
      syllabus: 0,
      mocks: 0,
      mistakes: 0,
      plans: 0,
      daily: 0,
      settings: 0
    }
  };
};

const stripHeavyCollectionsForLocalStorage = (data) => {
  if (!data || typeof data !== 'object') return data;
  const {
    customQuestions: _cq,
    questionAttempts: _qa,
    retestAttempts: _ra,
    mockReports: _mr,
    studyPlans: _sp,
    ...lightweight
  } = data;
  return lightweight;
};

const buildAttemptRecords = (questionAttempts = {}, retestAttempts = {}) => {
  const qids = new Set([...Object.keys(questionAttempts), ...Object.keys(retestAttempts)]);
  const nowIso = new Date().toISOString();
  const records = [];

  for (const qid of qids) {
    const attempt = questionAttempts[qid];
    const retest = retestAttempts[qid];
    let status = 'unattempted';
    if (retest?.status) {
      status = retest.status;
    } else if (attempt) {
      status = attempt.isCorrect ? 'correct' : 'incorrect';
    }

    records.push({
      questionId: qid,
      isCorrect: attempt?.isCorrect ?? null,
      userAnswer: attempt?.userAnswer ?? null,
      timestamp: attempt?.timestamp ?? null,
      timeSpentSec: attempt?.timeSpentSec ?? 0,
      status,
      srsStage: retest?.srsStage ?? 0,
      nextReviewDate: retest?.nextReviewDate ?? null,
      retestCount: retest?.count ?? 0,
      retestIsCorrect: retest?.isCorrect ?? null,
      lastAttemptDate: retest?.lastAttemptDate ?? attempt?.timestamp ?? null,
      lastAttemptStatus: retest?.lastAttemptStatus ?? null,
      intervalDays: retest?.intervalDays ?? null,
      updatedAt: retest?.lastAttemptDate || attempt?.timestamp || nowIso
    });
  }

  return records;
};

const unpackAttemptRecords = (records = []) => {
  const questionAttempts = {};
  const retestAttempts = {};

  for (const rec of records) {
    const qid = rec.questionId;
    if (!qid) continue;

    if (rec.isCorrect !== null && rec.isCorrect !== undefined) {
      questionAttempts[qid] = {
        isCorrect: rec.isCorrect,
        userAnswer: rec.userAnswer,
        timestamp: rec.timestamp,
        ...(rec.timeSpentSec ? { timeSpentSec: rec.timeSpentSec } : {})
      };
    }

    if (
      rec.retestCount > 0 ||
      rec.retestIsCorrect !== null ||
      rec.srsStage > 0 ||
      rec.nextReviewDate
    ) {
      retestAttempts[qid] = {
        count: rec.retestCount || 0,
        isCorrect: rec.retestIsCorrect ?? false,
        srsStage: rec.srsStage ?? 0,
        status: rec.status || (rec.retestIsCorrect ? 'scheduled' : 'failed'),
        nextReviewDate: rec.nextReviewDate ?? null,
        lastAttemptDate: rec.lastAttemptDate ?? null,
        lastAttemptStatus: rec.lastAttemptStatus ?? null,
        ...(rec.intervalDays !== null && rec.intervalDays !== undefined
          ? { intervalDays: rec.intervalDays }
          : {})
      };
    }
  }

  return { questionAttempts, retestAttempts };
};

export const loadUserData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getDefaultUserData();
      saveUserData(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    const defaults = getDefaultUserData();
    const today = new Date().toISOString().split('T')[0];

    const merged = {
      ...defaults,
      ...parsed,
      examTargetDates: {
        ...DEFAULT_EXAM_TARGET_DATES,
        ...(parsed.examTargetDates || {})
      },
      domainUpdatedAt: {
        ...defaults.domainUpdatedAt,
        ...(parsed.domainUpdatedAt || {})
      },
      dailyLogs: { ...(parsed.dailyLogs || {}) }
    };

    if (!merged.dailyLogs[today]) {
      merged.dailyLogs[today] = {
        date: today,
        questionsSolved: 0,
        correctCount: 0,
        incorrectCount: 0,
        minutesSpent: 0,
        notes: ''
      };
    }
    if (!merged.customQuestions) merged.customQuestions = [];
    if (!merged.questionAttempts) merged.questionAttempts = {};
    if (!merged.bookmarkedQuestions) merged.bookmarkedQuestions = {};
    if (!merged.mockReports) merged.mockReports = [];
    if (!merged.retestAttempts) merged.retestAttempts = {};
    if (!merged.customFlashcards) merged.customFlashcards = [];
    if (!merged.sprintChecklist) merged.sprintChecklist = {};
    merged.studyPlans = loadStudyPlansState();
    return merged;
  } catch (e) {
    console.error('Failed to parse user data from localStorage', e);
    return getDefaultUserData();
  }
};

export const saveUserData = (data) => {
  try {
    const isMigrated = localStorage.getItem(MIGRATION_FLAG_KEY) === 'true';
    const payload = isMigrated ? stripHeavyCollectionsForLocalStorage(data) : data;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    console.error('Failed to save to localStorage', e);
  }
};

/**
 * Idempotent migration routine copying customQuestions, attempts, and mocks
 * from localStorage (CATPREP_USER_DATA_V1) into IndexedDB via Dexie.
 */
export const migrateLocalStorageToIndexedDB = async () => {
  if (!isIndexedDBAvailable()) {
    return { migrated: false, reason: 'indexedDB_unavailable' };
  }

  try {
    if (localStorage.getItem(MIGRATION_FLAG_KEY) === 'true') {
      return { migrated: true, alreadyMigrated: true };
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(MIGRATION_FLAG_KEY, 'true');
      return { migrated: true, counts: { customQuestions: 0, attempts: 0, mocks: 0 } };
    }

    const parsed = JSON.parse(raw);
    const nowIso = new Date().toISOString();

    const customQuestions = (parsed.customQuestions || []).map((q) => ({
      ...q,
      createdAt: q.createdAt || nowIso
    }));

    const attemptRecords = buildAttemptRecords(
      parsed.questionAttempts || {},
      parsed.retestAttempts || {}
    );

    const mockRecords = (parsed.mockReports || []).map((m) => ({
      ...m,
      examId: m.examId || parsed.activeExamId || 'cat',
      updatedAt: m.updatedAt || nowIso
    }));

    await db.transaction('rw', db.customQuestions, db.attempts, db.mocks, async () => {
      if (customQuestions.length > 0) {
        await db.customQuestions.bulkPut(customQuestions);
      }
      if (attemptRecords.length > 0) {
        await db.attempts.bulkPut(attemptRecords);
      }
      if (mockRecords.length > 0) {
        await db.mocks.bulkPut(mockRecords);
      }
    });

    localStorage.setItem(MIGRATION_FLAG_KEY, 'true');
    const lightweight = stripHeavyCollectionsForLocalStorage(parsed);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lightweight));

    return {
      migrated: true,
      counts: {
        customQuestions: customQuestions.length,
        attempts: attemptRecords.length,
        mocks: mockRecords.length
      }
    };
  } catch (err) {
    console.error('Failed to migrate localStorage to IndexedDB:', err);
    return { migrated: false, error: err };
  }
};

/**
 * Loads growing collections from IndexedDB to hydrate React state.
 */
export const loadIndexedDBCollections = async () => {
  if (!isIndexedDBAvailable()) {
    return {
      customQuestions: [],
      questionAttempts: {},
      retestAttempts: {},
      mockReports: []
    };
  }

  try {
    const [customQuestions, attemptRecords, mocks] = await Promise.all([
      db.customQuestions.toArray(),
      db.attempts.toArray(),
      db.mocks.toArray()
    ]);

    const { questionAttempts, retestAttempts } = unpackAttemptRecords(attemptRecords);

    // Keep mocks newest-first by date / updatedAt
    const mockReports = [...mocks].sort((a, b) => {
      const dateDiff = (b.date || '').localeCompare(a.date || '');
      if (dateDiff !== 0) return dateDiff;
      return (b.updatedAt || '').localeCompare(a.updatedAt || '');
    });

    return {
      customQuestions,
      questionAttempts,
      retestAttempts,
      mockReports
    };
  } catch (err) {
    console.error('Failed to load IndexedDB collections:', err);
    return {
      customQuestions: [],
      questionAttempts: {},
      retestAttempts: {},
      mockReports: []
    };
  }
};

/**
 * Persists customQuestions, attempts, and mocks from React state to IndexedDB.
 */
export const syncUserDataToIndexedDB = async (userData) => {
  if (!userData || !isIndexedDBAvailable()) return;

  try {
    const nowIso = new Date().toISOString();
    const customQuestions = (userData.customQuestions || []).map((q) => ({
      ...q,
      createdAt: q.createdAt || nowIso
    }));
    const attemptRecords = buildAttemptRecords(
      userData.questionAttempts || {},
      userData.retestAttempts || {}
    );
    const mockRecords = (userData.mockReports || []).map((m) => ({
      ...m,
      examId: m.examId || userData.activeExamId || 'cat',
      updatedAt: m.updatedAt || nowIso
    }));

    await db.transaction('rw', db.customQuestions, db.attempts, db.mocks, async () => {
      await db.customQuestions.clear();
      if (customQuestions.length > 0) {
        await db.customQuestions.bulkPut(customQuestions);
      }

      await db.attempts.clear();
      if (attemptRecords.length > 0) {
        await db.attempts.bulkPut(attemptRecords);
      }

      await db.mocks.clear();
      if (mockRecords.length > 0) {
        await db.mocks.bulkPut(mockRecords);
      }
    });
  } catch (err) {
    console.error('Failed to sync user data to IndexedDB:', err);
  }
};

/**
 * Builds a complete backup payload containing both localStorage preferences and IndexedDB tables
 * (with mediaBlobs encoded as base64 strings).
 */
export const buildFullBackupPayload = async (userData) => {
  let customQuestions = userData?.customQuestions || [];
  let attempts = buildAttemptRecords(
    userData?.questionAttempts || {},
    userData?.retestAttempts || {}
  );
  let mocks = userData?.mockReports || [];
  let serializedBlobs = [];

  if (isIndexedDBAvailable()) {
    const [idbQuestions, idbAttempts, idbMocks, idbBlobs] = await Promise.all([
      db.customQuestions.toArray(),
      db.attempts.toArray(),
      db.mocks.toArray(),
      db.mediaBlobs.toArray()
    ]);

    if (idbQuestions.length > 0) customQuestions = idbQuestions;
    if (idbAttempts.length > 0) attempts = idbAttempts;
    if (idbMocks.length > 0) mocks = idbMocks;

    serializedBlobs = await Promise.all(
      idbBlobs.map(async (item) => ({
        id: item.id,
        questionId: item.questionId || null,
        mimeType: item.mimeType || item.blob?.type || 'image/webp',
        createdAt: item.createdAt || new Date().toISOString(),
        base64: await blobToBase64(item.blob)
      }))
    );
  }

  return {
    version: 2,
    exportedAt: new Date().toISOString(),
    userData: stripHeavyCollectionsForLocalStorage(userData),
    studyPlans: loadStudyPlansState(),
    indexedDB: {
      customQuestions,
      attempts,
      mocks,
      mediaBlobs: serializedBlobs
    }
  };
};

export const exportUserDataJSON = async (data) => {
  const payload = await buildFullBackupPayload(data);
  const jsonStr = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `catprep_backup_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Imports either a legacy v1 userData JSON or a v2 full backup (localStorage + IndexedDB + mediaBlobs).
 * Returns the fully hydrated userData object for immediate UI update.
 */
export const importUserDataJSON = async (parsed) => {
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid backup JSON');
  }

  const defaults = getDefaultUserData();

  if (parsed.version === 2 && parsed.indexedDB) {
    const { customQuestions = [], attempts = [], mocks = [], mediaBlobs = [] } = parsed.indexedDB;

    if (parsed.studyPlans) {
      saveStudyPlansState(parsed.studyPlans, { emit: true, source: 'import' });
    }

    if (isIndexedDBAvailable()) {
      const restoredBlobs = mediaBlobs
        .filter((b) => b && b.id && b.base64)
        .map((b) => ({
          id: b.id,
          questionId: b.questionId || null,
          mimeType: b.mimeType || 'image/webp',
          createdAt: b.createdAt || new Date().toISOString(),
          blob: base64ToBlob(b.base64, b.mimeType || 'image/webp')
        }))
        .filter((b) => b.blob);

      await db.transaction(
        'rw',
        db.customQuestions,
        db.attempts,
        db.mocks,
        db.mediaBlobs,
        async () => {
          await db.customQuestions.clear();
          if (customQuestions.length > 0) await db.customQuestions.bulkPut(customQuestions);

          await db.attempts.clear();
          if (attempts.length > 0) await db.attempts.bulkPut(attempts);

          await db.mocks.clear();
          if (mocks.length > 0) await db.mocks.bulkPut(mocks);

          await db.mediaBlobs.clear();
          if (restoredBlobs.length > 0) await db.mediaBlobs.bulkPut(restoredBlobs);
        }
      );
    }

    const { questionAttempts, retestAttempts } = unpackAttemptRecords(attempts);
    const hydrated = {
      ...defaults,
      ...(parsed.userData || {}),
      customQuestions,
      questionAttempts,
      retestAttempts,
      mockReports: mocks,
      studyPlans: parsed.studyPlans || loadStudyPlansState()
    };

    localStorage.setItem(MIGRATION_FLAG_KEY, 'true');
    saveUserData(hydrated);
    return hydrated;
  }

  // Legacy v1 flat backup
  const hydrated = {
    ...defaults,
    ...parsed,
    examTargetDates: {
      ...DEFAULT_EXAM_TARGET_DATES,
      ...(parsed.examTargetDates || {})
    }
  };

  await syncUserDataToIndexedDB(hydrated);
  saveUserData(hydrated);
  return hydrated;
};

// --- Multi-Track Study Plans Persistence ---

export const getDefaultStudyPlansState = () => {
  const today = new Date().toISOString().split('T')[0];
  return {
    activeTrackId: '3-month',
    tracks: {
      '3-month': {
        startDate: today,
        completedTaskIds: []
      },
      '1-month': {
        startDate: today,
        completedTaskIds: []
      },
      '1-week': {
        startDate: today,
        completedTaskIds: []
      }
    }
  };
};

export const loadStudyPlansState = () => {
  try {
    const raw = localStorage.getItem(STUDY_PLANS_STORAGE_KEY);
    if (!raw) {
      const initial = getDefaultStudyPlansState();
      saveStudyPlansState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    const initial = getDefaultStudyPlansState();
    return {
      activeTrackId: parsed.activeTrackId || initial.activeTrackId,
      tracks: {
        ...initial.tracks,
        ...(parsed.tracks || {})
      }
    };
  } catch (e) {
    console.error('Failed to load study plans state from localStorage', e);
    return getDefaultStudyPlansState();
  }
};

export const saveStudyPlansState = (state, { emit = true, source = 'local' } = {}) => {
  try {
    localStorage.setItem(STUDY_PLANS_STORAGE_KEY, JSON.stringify(state));
    if (emit && typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(
        new CustomEvent(STUDY_PLANS_UPDATED_EVENT, {
          detail: { state, source }
        })
      );
    }
  } catch (e) {
    console.error('Failed to save study plans state to localStorage', e);
  }
};
