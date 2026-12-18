import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { DashboardTracker } from './components/DashboardTracker';
import { SyllabusManager } from './components/SyllabusManager';
import { QuestionPractice } from './components/QuestionPractice';
import { MistakeNotebook } from './components/MistakeNotebook';
import { MockScorecard } from './components/MockScorecard';
import { StudyPlanner } from './components/StudyPlanner';
import { SprintPlansView } from './components/roadmaps/SprintPlansView';
import { ResourcesGuide } from './components/ResourcesGuide';
import { SettingsModal } from './components/SettingsModal';
import { FirebaseSetupModal } from './components/FirebaseSetupModal';
import {
  loadUserData,
  saveUserData,
  migrateLocalStorageToIndexedDB,
  loadIndexedDBCollections,
  syncUserDataToIndexedDB
} from './utils/storage';
import { useAuth } from './context/AuthContext';
import {
  loadUserCloudData,
  saveUserCloudDataImmediate,
  saveUserCloudDataDebounced,
  stampChangedDomains,
  mergeCloudAndLocalData
} from './utils/cloudSync';

export default function App() {
  const { currentUser, setSyncStatus } = useAuth();
  const [userData, setUserData] = useState(() => loadUserData());
  const userDataRef = useRef(userData);

  useEffect(() => {
    userDataRef.current = userData;
  }, [userData]);

  const [activeExamId, setActiveExamId] = useState(userData.activeExamId || 'cat');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [topicFilterForPractice, setTopicFilterForPractice] = useState('all');
  const [notebookFilterOverride, setNotebookFilterOverride] = useState(null);
  const [retestQuestionId, setRetestQuestionId] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFirebaseSetupOpen, setIsFirebaseSetupOpen] = useState(false);

  // Migrate legacy localStorage collections to IndexedDB and hydrate state on boot
  useEffect(() => {
    let isCancelled = false;

    async function initStorage() {
      await migrateLocalStorageToIndexedDB();
      const idbCollections = await loadIndexedDBCollections();
      if (isCancelled) return;

      setUserData((prev) => {
        const hasIdbData =
          idbCollections.customQuestions.length > 0 ||
          Object.keys(idbCollections.questionAttempts).length > 0 ||
          Object.keys(idbCollections.retestAttempts).length > 0 ||
          idbCollections.mockReports.length > 0;

        if (!hasIdbData) return prev;

        const hydrated = {
          ...prev,
          customQuestions: idbCollections.customQuestions,
          questionAttempts: idbCollections.questionAttempts,
          retestAttempts: idbCollections.retestAttempts,
          mockReports: idbCollections.mockReports
        };
        userDataRef.current = hydrated;
        return hydrated;
      });
    }

    initStorage();
    return () => {
      isCancelled = true;
    };
  }, []);

  // Sync with Firestore when auth state changes using per-domain conflict guardrails
  useEffect(() => {
    let isCancelled = false;

    async function syncOnLogin() {
      if (currentUser?.uid) {
        try {
          setSyncStatus('saving');
          const cloudData = await loadUserCloudData(currentUser.uid);
          if (isCancelled) return;

          if (cloudData) {
            const merged = mergeCloudAndLocalData(userDataRef.current, cloudData);
            setUserData(merged);
            saveUserData(merged);
            await syncUserDataToIndexedDB(merged);
            if (merged.activeExamId) {
              setActiveExamId(merged.activeExamId);
            }
            // Push merged state back if local domains were newer
            await saveUserCloudDataImmediate(currentUser.uid, merged);
          } else {
            await saveUserCloudDataImmediate(currentUser.uid, userDataRef.current);
          }
          setSyncStatus('synced');
        } catch (err) {
          console.error('Cloud sync error on login:', err);
          setSyncStatus('error');
        }
      } else {
        setSyncStatus('guest');
      }
    }

    syncOnLogin();

    return () => {
      isCancelled = true;
    };
  }, [currentUser?.uid, setSyncStatus]);

  // Persist user data updates locally, to IndexedDB, and debounced to Firestore
  const handleUpdateUserData = (newData) => {
    const prev = userDataRef.current;
    const stamped = {
      ...newData,
      domainUpdatedAt: stampChangedDomains(prev, newData)
    };
    userDataRef.current = stamped;
    setUserData(stamped);
    saveUserData(stamped);
    syncUserDataToIndexedDB(stamped);

    if (stamped.activeExamId && stamped.activeExamId !== activeExamId) {
      setActiveExamId(stamped.activeExamId);
    }

    if (currentUser?.uid) {
      saveUserCloudDataDebounced(currentUser.uid, stamped, 1500, setSyncStatus);
    }
  };

  // Switch Target Exam
  const handleSelectExam = (examId) => {
    setActiveExamId(examId);
    handleUpdateUserData({
      ...userData,
      activeExamId: examId
    });
  };

  // Jump from Syllabus to Practice with topic pre-filtered
  const handlePracticeTopic = (topicId) => {
    setTopicFilterForPractice(topicId);
    setActiveTab('practice');
  };

  const handleNavigateToPractice = () => {
    setTopicFilterForPractice('all');
    setActiveTab('practice');
  };

  const handleNavigateToNotebookDue = () => {
    setNotebookFilterOverride('due');
    setActiveTab('notebook');
  };

  // Navigate to Practice tab focused on re-testing a specific mistake
  const handleRetestInPractice = (questionId) => {
    setRetestQuestionId(questionId);
    setActiveTab('practice');
  };

  const handleClearRetest = () => {
    setRetestQuestionId(null);
  };

  // Cross-module deep-link navigation handler for planner tasks
  const handleNavigateAction = (targetAction) => {
    if (!targetAction) return;
    if (targetAction.tab) {
      setActiveTab(targetAction.tab);
    }
    if (targetAction.filter) {
      setTopicFilterForPractice(targetAction.filter);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Navigation & Brand Header */}
      <Header
        activeExamId={activeExamId}
        onSelectExam={handleSelectExam}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userData={userData}
        onImportData={handleUpdateUserData}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenFirebaseSetup={() => setIsFirebaseSetupOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'dashboard' && (
          <DashboardTracker
            activeExamId={activeExamId}
            userData={userData}
            onUpdateUserData={handleUpdateUserData}
            onNavigateToPractice={handleNavigateToPractice}
            onNavigateToPlanner={() => setActiveTab('planner')}
            onNavigateToNotebookDue={handleNavigateToNotebookDue}
            onNavigateAction={handleNavigateAction}
          />
        )}

        {activeTab === 'planner' && (
          <StudyPlanner
            userData={userData}
            onUpdateUserData={handleUpdateUserData}
            onNavigateAction={handleNavigateAction}
          />
        )}

        {activeTab === 'roadmaps' && (
          <SprintPlansView userData={userData} onUpdateUserData={handleUpdateUserData} />
        )}

        {activeTab === 'syllabus' && (
          <SyllabusManager
            activeExamId={activeExamId}
            userData={userData}
            onUpdateUserData={handleUpdateUserData}
            onPracticeTopic={handlePracticeTopic}
          />
        )}

        {activeTab === 'practice' && (
          <QuestionPractice
            activeExamId={activeExamId}
            initialTopicFilter={topicFilterForPractice}
            retestQuestionId={retestQuestionId}
            onClearRetest={handleClearRetest}
            onOpenSettings={() => setIsSettingsOpen(true)}
            userData={userData}
            onUpdateUserData={handleUpdateUserData}
          />
        )}

        {activeTab === 'notebook' && (
          <MistakeNotebook
            activeExamId={activeExamId}
            userData={userData}
            onUpdateUserData={handleUpdateUserData}
            onNavigateToPractice={handleNavigateToPractice}
            onRetestInPractice={handleRetestInPractice}
            onOpenSettings={() => setIsSettingsOpen(true)}
            initialFilter={notebookFilterOverride}
            onClearInitialFilter={() => setNotebookFilterOverride(null)}
          />
        )}

        {activeTab === 'mocks' && (
          <MockScorecard
            activeExamId={activeExamId}
            userData={userData}
            onUpdateUserData={handleUpdateUserData}
          />
        )}

        {activeTab === 'resources' && <ResourcesGuide />}
      </main>

      {/* Global AI & System Settings Modal */}
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

      {/* Firebase Setup Guide Modal */}
      <FirebaseSetupModal
        isOpen={isFirebaseSetupOpen}
        onClose={() => setIsFirebaseSetupOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            <strong className="text-slate-600 dark:text-slate-300">AptiPrep Elite Hub</strong> —
            Architected for CAT, XAT, GMAT & Competitive Aptitude Mastery.
          </p>
          <div className="flex items-center gap-4 text-slate-500">
            <span>Selection & Accuracy &gt; Blind Completion</span>
            <span>•</span>
            <span>Target: 99+ Percentile</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
