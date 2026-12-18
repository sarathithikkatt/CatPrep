import { useState, useEffect } from 'react';
import { getMediaBlob } from '../services/db';

/**
 * Resolves an IndexedDB mediaBlobId into an Object URL and revokes it cleanly on unmount.
 */
export const useMediaBlobUrl = (mediaBlobId) => {
  const [resolved, setResolved] = useState({ id: null, url: null });

  useEffect(() => {
    if (!mediaBlobId) return undefined;

    let isCancelled = false;
    let activeUrl = null;

    getMediaBlob(mediaBlobId)
      .then((record) => {
        if (isCancelled || !record?.blob) return;
        activeUrl = URL.createObjectURL(record.blob);
        setResolved({ id: mediaBlobId, url: activeUrl });
      })
      .catch((err) => {
        console.error('Failed to load media blob:', err);
      });

    return () => {
      isCancelled = true;
      if (activeUrl) {
        URL.revokeObjectURL(activeUrl);
      }
    };
  }, [mediaBlobId]);

  return mediaBlobId && resolved.id === mediaBlobId ? resolved.url : null;
};
