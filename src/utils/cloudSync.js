import { collection, doc, getDoc, getDocs, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getDefaultStudyPlansState, getDefaultUserData } from './storage';
import { db as localDb, isIndexedDBAvailable, blobToBase64, base64ToBlob } from '../services/db';

let debounceTimeout = null;
export const MEDIA_CLOUD_SYNC_KEY = 'CATPREP_MEDIA_CLOUD_SYNC_V1';
export const MAX_CLOUD_MEDIA_BYTES = 200 * 1024;

export const isMediaCloudSyncEnabled = () => {
  try {
    const val = localStorage.getItem(MEDIA_CLOUD_SYNC_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
};

export const setMediaCloudSyncEnabled = (enabled) => {
  try {
    localStorage.setItem(MEDIA_CLOUD_SYNC_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
};

export const DOMAIN_FIELD_GROUPS = {
  syllabus: ['topicProgress', 'customFlashcards'],
  mocks: ['mockReports'],
  mistakes: ['bookmarkedQuestions', 'questionAttempts', 'retestAttempts', 'customQuestions'],
  plans: ['weeklyPlanner', 'sprintChecklist', 'studyPlans'],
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
  merged.customFlashcards = Array.isArray(merged.customFlashcards) ? merged.customFlashcards : [];
  merged.sprintChecklist = merged.sprintChecklist || {};
  merged.studyPlans =
    merged.studyPlans && merged.studyPlans.tracks ? merged.studyPlans : getDefaultStudyPlansState();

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

/**
 * Optional cross-device sync for size-capped WebP diagram blobs (`users/{uid}/media/{blobId}`).
 */
export const syncMediaBlobsWithCloud = async (uid) => {
  if (
    !isFirebaseConfigured ||
    !db ||
    !uid ||
    !isIndexedDBAvailable() ||
    !isMediaCloudSyncEnabled()
  ) {
    return { uploaded: 0, downloaded: 0, skippedOversize: 0 };
  }

  const mediaColRef = collection(db, 'users', uid, 'media');
  const [localRecords, remoteSnap] = await Promise.all([
    localDb.mediaBlobs.toArray(),
    getDocs(mediaColRef)
  ]);

  const remoteById = new Map();
  remoteSnap.forEach((docSnap) => {
    remoteById.set(docSnap.id, docSnap.data());
  });

  const localById = new Map(localRecords.map((rec) => [rec.id, rec]));
  let uploaded = 0;
  let downloaded = 0;
  let skippedOversize = 0;

  for (const rec of localRecords) {
    if (!rec?.id || remoteById.has(rec.id)) continue;
    const size = rec.sizeBytes || rec.blob?.size || 0;
    if (size > MAX_CLOUD_MEDIA_BYTES) {
      skippedOversize += 1;
      continue;
    }
    const base64 = await blobToBase64(rec.blob);
    if (!base64) continue;
    await setDoc(doc(mediaColRef, rec.id), {
      id: rec.id,
      questionId: rec.questionId || null,
      mimeType: rec.mimeType || rec.blob?.type || 'image/webp',
      sizeBytes: size,
      createdAt: rec.createdAt || new Date().toISOString(),
      base64
    });
    uploaded += 1;
  }

  const toRestore = [];
  for (const [blobId, remote] of remoteById.entries()) {
    if (localById.has(blobId) || !remote?.base64) continue;
    const blob = base64ToBlob(remote.base64, remote.mimeType || 'image/webp');
    if (!blob) continue;
    toRestore.push({
      id: blobId,
      questionId: remote.questionId || null,
      mimeType: remote.mimeType || 'image/webp',
      sizeBytes: remote.sizeBytes || blob.size || 0,
      createdAt: remote.createdAt || new Date().toISOString(),
      blob
    });
  }

  if (toRestore.length > 0) {
    await localDb.mediaBlobs.bulkPut(toRestore);
    downloaded = toRestore.length;
  }

  return { uploaded, downloaded, skippedOversize };
};
