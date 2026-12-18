import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getDefaultUserData } from './storage';

let debounceTimeout = null;

export const DOMAIN_FIELD_GROUPS = {
  syllabus: ['topicProgress'],
  mocks: ['mockReports'],
  mistakes: ['bookmarkedQuestions', 'questionAttempts', 'retestAttempts', 'customQuestions'],
  plans: ['weeklyPlanner', 'sprintChecklist'],
  daily: ['dailyLogs', 'dailyTarget', 'streak'],
  settings: ['activeExamId', 'examTargetDates']
};

/**
 * Stamps epoch updatedAt timestamps for any domain whose references changed.
 */
export const stampChangedDomains = (prevData, nextData, now = Date.now()) => {
  const prevTs = prevData?.domainUpdatedAt || {};
  const nextTs = {
    syllabus: prevTs.syllabus || 0,
    mocks: prevTs.mocks || 0,
    mistakes: prevTs.mistakes || 0,
    plans: prevTs.plans || 0,
    daily: prevTs.daily || 0,
    settings: prevTs.settings || 0,
    ...(nextData?.domainUpdatedAt || {})
  };

  for (const [domain, fields] of Object.entries(DOMAIN_FIELD_GROUPS)) {
    const changed = fields.some((field) => prevData?.[field] !== nextData?.[field]);
    if (changed) {
      nextTs[domain] = now;
    }
  }

  return nextTs;
};

/**
 * Merges local and remote user data per domain using each domain's updatedAt epoch timestamp,
 * preventing stale overwrites of offline edits or newer cloud changes.
 */
export const mergeCloudAndLocalData = (localData, remoteData) => {
  const defaults = getDefaultUserData();
  const safeLocal = localData || defaults;
  const safeRemote = remoteData || {};

  const merged = {
    ...defaults,
    ...safeRemote,
    ...safeLocal,
    domainUpdatedAt: {
      ...defaults.domainUpdatedAt,
      ...(safeRemote.domainUpdatedAt || {}),
      ...(safeLocal.domainUpdatedAt || {})
    }
  };

  for (const [domain, fields] of Object.entries(DOMAIN_FIELD_GROUPS)) {
    const localTs = safeLocal.domainUpdatedAt?.[domain] ?? 0;
    const remoteTs = safeRemote.domainUpdatedAt?.[domain] ?? 0;

    let winner = safeLocal;
    if (remoteTs > localTs) {
      winner = safeRemote;
    } else if (localTs === 0 && remoteTs === 0 && remoteData) {
      // Legacy cloud document without domainUpdatedAt: prefer remote if present
      winner = safeRemote;
    }

    for (const field of fields) {
      if (winner[field] !== undefined) {
        merged[field] = winner[field];
      } else if (safeLocal[field] !== undefined) {
        merged[field] = safeLocal[field];
      } else {
        merged[field] = defaults[field];
      }
    }

    merged.domainUpdatedAt[domain] = Math.max(localTs, remoteTs);
  }

  // Ensure nested defaults remain intact
  merged.dailyTarget = { ...defaults.dailyTarget, ...(merged.dailyTarget || {}) };
  merged.dailyLogs = { ...defaults.dailyLogs, ...(merged.dailyLogs || {}) };
  merged.topicProgress = { ...defaults.topicProgress, ...(merged.topicProgress || {}) };
  merged.streak = { ...defaults.streak, ...(merged.streak || {}) };
  merged.examTargetDates = { ...defaults.examTargetDates, ...(merged.examTargetDates || {}) };
  merged.mockReports = merged.mockReports || [];
  merged.customQuestions = merged.customQuestions || [];
  merged.questionAttempts = merged.questionAttempts || {};
  merged.bookmarkedQuestions = merged.bookmarkedQuestions || {};
  merged.retestAttempts = merged.retestAttempts || {};
  merged.sprintChecklist = merged.sprintChecklist || {};

  return merged;
};

/**
 * Loads user data from Firestore for the given user ID.
 * Returns null if no cloud document exists yet or if Firebase is unconfigured.
 */
export const loadUserCloudData = async (uid) => {
  if (!isFirebaseConfigured || !db || !uid) return null;

  try {
    const docRef = doc(db, 'users', uid);
    const snap = await getDoc(docRef);

    if (snap.exists()) {
      const cloudData = snap.data();
      return mergeCloudAndLocalData(null, cloudData);
    }
    return null;
  } catch (error) {
    console.error('Failed to load user data from Firestore:', error);
    throw error;
  }
};

/**
 * Saves user data to Firestore immediately with per-domain updatedAt conflict guardrails.
 */
export const saveUserCloudDataImmediate = async (uid, userData) => {
  if (!isFirebaseConfigured || !db || !uid || !userData) return userData;

  try {
    const docRef = doc(db, 'users', uid);
    const snap = await getDoc(docRef);
    const merged = snap.exists() ? mergeCloudAndLocalData(userData, snap.data()) : userData;

    const payload = {
      ...merged,
      _updatedAt: new Date().toISOString()
    };
    await setDoc(docRef, payload, { merge: true });
    return merged;
  } catch (error) {
    console.error('Failed to save user data to Firestore:', error);
    throw error;
  }
};

/**
 * Debounced Firestore saver. Ensures rapid changes are batched into a single guarded write.
 */
export const saveUserCloudDataDebounced = (uid, userData, delayMs = 1500, onStatusChange) => {
  if (!isFirebaseConfigured || !db || !uid || !userData) return;

  if (debounceTimeout) {
    clearTimeout(debounceTimeout);
  }

  if (onStatusChange) onStatusChange('saving');

  debounceTimeout = setTimeout(async () => {
    try {
      await saveUserCloudDataImmediate(uid, userData);
      if (onStatusChange) onStatusChange('synced');
    } catch (error) {
      console.error('Cloud sync debounced error:', error);
      if (onStatusChange) onStatusChange('error');
    }
  }, delayMs);
};
