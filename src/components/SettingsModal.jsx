import React, { useState } from 'react';
import { Sparkles, X, Monitor, Sun, Moon, Cloud } from 'lucide-react';
import { getGeminiApiKey } from '../utils/gemini';
import {
  isMediaCloudSyncEnabled,
  setMediaCloudSyncEnabled,
  syncMediaBlobsWithCloud
} from '../utils/cloudSync';
import { useTheme } from '../context/themeContextObject';
import { useAuth } from '../context/authContextObject';
import { useFeedback } from '../context/feedbackContextObject';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { FeatureExplainer } from './settings/FeatureExplainer';
import { ApiKeyForm } from './settings/ApiKeyForm';

const THEME_OPTIONS = [
  { id: 'system', label: 'System', Icon: Monitor },
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'dark', label: 'Dark', Icon: Moon }
];

/**
 * Global AI & Appearance Settings Modal for configuring Gemini API credentials and theme mode.
 */
export const SettingsModal = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState(() => getGeminiApiKey());
  const [mediaSyncEnabled, setMediaSyncEnabled] = useState(() => isMediaCloudSyncEnabled());
  const { theme, setTheme } = useTheme();
  const { currentUser } = useAuth();
  const { toast } = useFeedback();

  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  const handleToggleMediaSync = async (checked) => {
    setMediaSyncEnabled(checked);
    setMediaCloudSyncEnabled(checked);
    if (checked && currentUser?.uid) {
      try {
        const res = await syncMediaBlobsWithCloud(currentUser.uid);
        toast.success(
          `Diagram cloud sync enabled (↑${res.uploaded} uploaded, ↓${res.downloaded} restored).`
        );
      } catch (err) {
        toast.warning(err?.message || 'Diagram cloud sync enabled; initial sync failed.');
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                AI & System Settings
              </h3>
              <span className="text-[11px] text-slate-400">
                Configure appearance theme & optional Gemini OCR credentials
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-sm font-bold p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Appearance Theme Switcher */}
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70">
          <div>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
              Appearance Theme
            </span>
            <span className="text-[11px] text-slate-400">
              Follow OS preference or lock Light / Dark mode
            </span>
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            {THEME_OPTIONS.map((opt) => {
              const Icon = opt.Icon;
              const isSelected = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cross-Device Diagram Sync Opt-In */}
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70">
          <div className="flex items-start gap-2.5">
            <Cloud className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                Cross-Device Diagram Sync (WebP)
              </span>
              <span className="text-[11px] text-slate-400">
                Sync cropped Geometry & DILR diagrams (&lt;200KB) via Firestore when signed in
              </span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={mediaSyncEnabled}
            onChange={(e) => handleToggleMediaSync(e.target.checked)}
            aria-label="Toggle cross-device diagram sync"
            className="w-4 h-4 accent-indigo-600 cursor-pointer shrink-0"
          />
        </div>

        {/* Feature Explainer */}
        <FeatureExplainer />

        {/* API Key Form */}
        <ApiKeyForm apiKey={apiKey} setApiKey={setApiKey} onClose={onClose} />
      </div>
    </div>
  );
};
