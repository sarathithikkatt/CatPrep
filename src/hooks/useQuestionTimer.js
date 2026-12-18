import { useState, useEffect, useCallback } from 'react';

/**
 * Formats seconds into mm:ss (or hh:mm:ss for 1h+).
 */
export const formatDuration = (totalSeconds = 0) => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n) => n.toString().padStart(2, '0');
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
};

/**
 * Returns ABC triage color & label metadata based on elapsed seconds.
 * < 90s: A-List (Green), 90-150s: B-List (Amber), > 150s: C-List Skip Alert (Red).
 */
export const getTriageMeta = (seconds = 0) => {
  if (seconds < 90) {
    return {
      tier: 'A',
      label: 'A-List Pace',
      colorClass:
        'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
      dotClass: 'bg-emerald-500'
    };
  }
  if (seconds <= 150) {
    return {
      tier: 'B',
      label: 'B-List Caution',
      colorClass:
        'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
      dotClass: 'bg-amber-500'
    };
  }
  return {
    tier: 'C',
    label: 'Skip Alert (>2.5m)',
    colorClass:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800',
    dotClass: 'bg-rose-500'
  };
};

/**
 * Per-question stopwatch hook that auto-starts on active unsubmitted questions,
 * pauses when tab visibility is hidden, and stops upon submission.
 */
export const useQuestionTimer = ({
  questionId,
  isSubmitted = false,
  isActive = true,
  initialElapsedSec = 0
}) => {
  const [elapsedSec, setElapsedSec] = useState(initialElapsedSec || 0);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );

  // Sync elapsed time when switching question
  const [prevQid, setPrevQid] = useState(questionId);
  if (prevQid !== questionId) {
    setPrevQid(questionId);
    setElapsedSec(initialElapsedSec || 0);
  }

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const handleVisibility = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const isRunning = isActive && !isSubmitted && !isTabHidden;

  useEffect(() => {
    if (!isRunning) return undefined;
    const id = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  const resetTimer = useCallback(() => {
    setElapsedSec(0);
  }, []);

  const displayedSec =
    isSubmitted && initialElapsedSec > 0 ? Math.max(elapsedSec, initialElapsedSec) : elapsedSec;

  return {
    elapsedSec: displayedSec,
    isRunning,
    isPaused: !isRunning,
    formattedTime: formatDuration(displayedSec),
    triage: getTriageMeta(displayedSec),
    resetTimer
  };
};
