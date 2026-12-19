import { createContext, useContext } from 'react';

const noopToast = () => {};

export const FeedbackContext = createContext({
  toast: {
    success: noopToast,
    error: noopToast,
    info: noopToast,
    warning: noopToast
  },
  confirmAction: async () => false
});

export const useFeedback = () => useContext(FeedbackContext);
