import { createContext, useContext } from 'react';

export const THEME_STORAGE_KEY = 'CATPREP_THEME_V1';

export const ThemeContext = createContext({
  theme: 'system',
  resolvedTheme: 'light',
  setTheme: () => {},
  cycleTheme: () => {}
});

export const useTheme = () => useContext(ThemeContext);
