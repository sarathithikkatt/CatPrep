import Dexie from 'dexie';

export const db = new Dexie('CatPrepDB');

db.version(1).stores({
  // Custom & Gemini OCR questions
  customQuestions: 'id, examId, sectionId, topicId, groupId, createdAt',
  // Cropped Geometry/DILR diagrams stored as compressed WebP Blobs
  mediaBlobs: 'id, questionId, createdAt',
  // Granular attempt logs with timeSpentSec & SRS state
  attempts: 'questionId, status, srsStage, nextReviewDate, updatedAt',
  // Mock scorecards across CAT / XAT / GMAT
  mocks: 'id, examId, date, updatedAt'
});

export const isIndexedDBAvailable = () => {
  return typeof indexedDB !== 'undefined';
};

/**
 * Converts a Blob into a base64 data URL string for JSON export.
 */
export const blobToBase64 = (blob) => {
  return new Promise((resolve, reject) => {
    if (!blob) {
      resolve('');
      return;
    }
    if (typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result || '');
      reader.onerror = () => reject(reader.error || new Error('Failed to read blob'));
      reader.readAsDataURL(blob);
      return;
    }
    blob
      .arrayBuffer()
      .then((buf) => {
        const bytes = new Uint8Array(buf);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i += 1) {
          binary += String.fromCharCode(bytes[i]);
        }
        const base64 = btoa(binary);
        resolve(`data:${blob.type || 'image/webp'};base64,${base64}`);
      })
      .catch(reject);
  });
};

/**
 * Converts a base64 data URL string back into a Blob for IndexedDB storage.
 */
export const base64ToBlob = (dataUrl, fallbackMimeType = 'image/webp') => {
  if (!dataUrl || typeof dataUrl !== 'string') return null;
  const parts = dataUrl.split(',');
  const header = parts[0] || '';
  const body = parts[1] || parts[0];
  const mimeMatch = header.match(/data:([^;]+);base64/);
  const mimeType = mimeMatch ? mimeMatch[1] : fallbackMimeType;
  const byteCharacters = atob(body);
  const byteArray = new Uint8Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i += 1) {
    byteArray[i] = byteCharacters.charCodeAt(i);
  }
  return new Blob([byteArray], { type: mimeType });
};

/**
 * Saves a compressed diagram Blob into IndexedDB mediaBlobs.
 */
export const saveMediaBlob = async ({ id, questionId = null, blob, mimeType }) => {
  const mediaId = id || `media-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const record = {
    id: mediaId,
    questionId,
    blob,
    mimeType: mimeType || blob?.type || 'image/webp',
    sizeBytes: blob?.size || 0,
    createdAt: new Date().toISOString()
  };
  if (isIndexedDBAvailable()) {
    await db.mediaBlobs.put(record);
  }
  return record;
};

/**
 * Retrieves a stored media record from IndexedDB.
 */
export const getMediaBlob = async (id) => {
  if (!id || !isIndexedDBAvailable()) return null;
  return db.mediaBlobs.get(id);
};

/**
 * Deletes a stored media record from IndexedDB.
 */
export const deleteMediaBlob = async (id) => {
  if (!id || !isIndexedDBAvailable()) return;
  await db.mediaBlobs.delete(id);
};
