import React from 'react';
import { Monitor, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/themeContextObject';

const THEME_META = {
  system: {
    label: 'Theme: System (Auto)',
    short: 'Auto',
    Icon: Monitor
  },
  light: {
    label: 'Theme: Light',
    short: 'Light',
    Icon: Sun
  },
  dark: {
    label: 'Theme: Dark',
    short: 'Dark',
    Icon: Moon
  }
};

/**
 * Compact header button cycling System -> Light -> Dark theme modes.
 */
export const ThemeToggle = () => {
  const { theme, cycleTheme } = useTheme();
  const meta = THEME_META[theme] || THEME_META.system;
  const Icon = meta.Icon;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      title={`${meta.label} (click to switch)`}
      aria-label={meta.label}
      className="p-1 sm:p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer flex items-center gap-1"
    >
      <Icon className="w-4 h-4" />
    </button>
  );
};
