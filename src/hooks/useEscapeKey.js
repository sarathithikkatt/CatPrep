import { useEffect } from 'react';

/**
 * Registers a window Escape key handler while `isActive` is true.
 * Used across modal dialogs so keyboard dismissal stays consistent without duplicating listeners.
 */
export const useEscapeKey = (isActive, onEscape) => {
  useEffect(() => {
    if (!isActive || typeof window === 'undefined') return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onEscape();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, onEscape]);
};
