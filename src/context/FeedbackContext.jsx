import React, { useState, useCallback, useRef, useMemo } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { FeedbackContext } from './feedbackContextObject';
import { ConfirmModal } from '../components/common/ConfirmModal';

const TOAST_STYLES = {
  success: {
    container:
      'bg-emerald-50 dark:bg-emerald-950/90 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600 dark:text-emerald-400'
  },
  error: {
    container:
      'bg-rose-50 dark:bg-rose-950/90 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100',
    icon: XCircle,
    iconColor: 'text-rose-600 dark:text-rose-400'
  },
  warning: {
    container:
      'bg-amber-50 dark:bg-amber-950/90 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100',
    icon: AlertTriangle,
    iconColor: 'text-amber-600 dark:text-amber-400'
  },
  info: {
    container: 'bg-slate-900 dark:bg-slate-800 border-slate-700 text-white dark:text-slate-100',
    icon: Info,
    iconColor: 'text-indigo-400'
  }
};

/**
 * Global non-blocking Toast & ConfirmModal provider replacing native alert()/confirm().
 */
export const FeedbackProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);
  const confirmResolverRef = useRef(null);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (type, message, durationMs = 4000) => {
      if (!message) return;
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
      if (durationMs > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, durationMs);
      }
    },
    [dismissToast]
  );

  const toast = useMemo(
    () => ({
      success: (msg, ms) => pushToast('success', msg, ms),
      error: (msg, ms) => pushToast('error', msg, ms),
      warning: (msg, ms) => pushToast('warning', msg, ms),
      info: (msg, ms) => pushToast('info', msg, ms)
    }),
    [pushToast]
  );

  const confirmAction = useCallback((options) => {
    const normalized =
      typeof options === 'string'
        ? { message: options }
        : options || { message: 'Are you sure you want to continue?' };

    if (confirmResolverRef.current) {
      confirmResolverRef.current(false);
      confirmResolverRef.current = null;
    }

    return new Promise((resolve) => {
      confirmResolverRef.current = resolve;
      setConfirmState(normalized);
    });
  }, []);

  const resolveConfirm = useCallback((accepted) => {
    const resolver = confirmResolverRef.current;
    confirmResolverRef.current = null;
    setConfirmState(null);
    if (resolver) resolver(accepted);
  }, []);

  const value = useMemo(() => ({ toast, confirmAction }), [toast, confirmAction]);

  return (
    <FeedbackContext.Provider value={value}>
      {children}

      {/* Non-blocking Toast Stack */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
        >
          {toasts.map((item) => {
            const style = TOAST_STYLES[item.type] || TOAST_STYLES.info;
            const Icon = style.icon;
            return (
              <div
                key={item.id}
                role="status"
                className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-xl border shadow-lg backdrop-blur-md text-xs font-semibold ${style.container}`}
              >
                <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${style.iconColor}`} />
                <span className="flex-1 leading-relaxed">{item.message}</span>
                <button
                  type="button"
                  onClick={() => dismissToast(item.id)}
                  aria-label="Dismiss notification"
                  className="opacity-60 hover:opacity-100 transition cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Global Confirmation Dialog */}
      <ConfirmModal
        isOpen={Boolean(confirmState)}
        onClose={() => resolveConfirm(false)}
        onConfirm={() => resolveConfirm(true)}
        title={confirmState?.title || 'Confirm Action'}
        message={confirmState?.message || ''}
        confirmLabel={confirmState?.confirmLabel || 'Confirm'}
        cancelLabel={confirmState?.cancelLabel || 'Cancel'}
        variant={confirmState?.variant || 'danger'}
      />
    </FeedbackContext.Provider>
  );
};
