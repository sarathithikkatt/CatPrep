import React from 'react';
import { Sparkles, Download, Upload } from 'lucide-react';
import { exportUserDataJSON, importUserDataJSON } from '../../utils/storage';
import { useFeedback } from '../../context/feedbackContextObject';
import { ThemeToggle } from './ThemeToggle';

/**
 * Data backup, restore, theme switcher, and AI settings action buttons in the header.
 */
export const DataActions = ({ userData, onImportData, onOpenSettings }) => {
  const { toast } = useFeedback();

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const hydrated = await importUserDataJSON(parsed);
        onImportData(hydrated);
        toast.success('Backup data successfully restored!');
      } catch {
        toast.error('Invalid JSON backup file. Please verify the export format.');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleExport = async () => {
    await exportUserDataJSON(userData);
    toast.success('Full v2 JSON backup exported.');
  };

  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      <ThemeToggle />
      <button
        onClick={onOpenSettings}
        title="AI & System Settings"
        className="p-1 sm:p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-indigo-950/40 transition-colors cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-indigo-500" />
      </button>
      <button
        onClick={handleExport}
        title="Backup progress as JSON"
        className="p-1 sm:p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
      >
        <Download className="w-4 h-4" />
      </button>
      <label
        title="Restore progress from JSON"
        className="p-1 sm:p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
      >
        <Upload className="w-4 h-4" />
        <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
      </label>
    </div>
  );
};
