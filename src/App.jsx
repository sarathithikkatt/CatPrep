import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Header } from './components/Header';

const DashboardTracker = lazy(() =>
  import('./components/DashboardTracker').then((m) => ({ default: m.DashboardTracker }))
);
const SyllabusManager = lazy(() =>
  import('./components/SyllabusManager').then((m) => ({ default: m.SyllabusManager }))
);
const QuestionPractice = lazy(() =>
  import('./components/QuestionPractice').then((m) => ({ default: m.QuestionPractice }))
);
const MistakeNotebook = lazy(() =>
  import('./components/MistakeNotebook').then((m) => ({ default: m.MistakeNotebook }))
);
const MockScorecard = lazy(() =>
  import('./components/MockScorecard').then((m) => ({ default: m.MockScorecard }))
);
const StudyPlanner = lazy(() =>
  import('./components/StudyPlanner').then((m) => ({ default: m.StudyPlanner }))
);
const SprintPlansView = lazy(() =>
  import('./components/roadmaps/SprintPlansView').then((m) => ({ default: m.SprintPlansView }))
);
const ResourcesGuide = lazy(() =>
  import('./components/ResourcesGuide').then((m) => ({ default: m.ResourcesGuide }))
);
const SettingsModal = lazy(() =>
  import('./components/SettingsModal').then((m) => ({ default: m.SettingsModal }))
);
const FirebaseSetupModal = lazy(() =>
  import('./components/FirebaseSetupModal').then((m) => ({ default: m.FirebaseSetupModal }))
);

const TabLoadingFallback = () => (
  <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400 dark:text-slate-500">
    <div className="w-7 h-7 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
    <span className="text-xs font-semibold tracking-wide">Loading workspace...</span>
  </div>
);
import {
  loadUserData,
  saveUserData,
  saveStudyPlansState,
  STUDY_PLANS_UPDATED_EVENT,
  migrateLocalStorageToIndexedDB,
  loadIndexedDBCollections,
  syncUserDataToIndexedDB
} from './utils/storage';
import { useAuth } from './context/authContextObject';
import { syncDailyActivityStreak } from './services/activityMetrics';
import {
  loadUserCloudData,
  saveUserCloudDataImmediate,
  saveUserCloudDataDebounced,
  syncMediaBlobsWithCloud,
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
  const [notebookScopeOverride, setNotebookScopeOverride] = useState(null);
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
            userDataRef.current = merged;
            setUserData(merged);
            saveUserData(merged);
            if (merged.studyPlans) {
              saveStudyPlansState(merged.studyPlans, { emit: true, source: 'cloud' });
            }
            await syncUserDataToIndexedDB(merged);
            if (merged.activeExamId) {
              setActiveExamId(merged.activeExamId);
            }
            // Push merged state back if local domains were newer
            await saveUserCloudDataImmediate(currentUser.uid, merged);
          } else {
            await saveUserCloudDataImmediate(currentUser.uid, userDataRef.current);
          }
          await syncMediaBlobsWithCloud(currentUser.uid);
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
    const withStreak = syncDailyActivityStreak(prev, newData);
    const stamped = {
      ...withStreak,
      domainUpdatedAt: stampChangedDomains(prev, withStreak)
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
      if ((stamped.customQuestions?.length || 0) !== (prev.customQuestions?.length || 0)) {
        syncMediaBlobsWithCloud(currentUser.uid).catch((err) =>
          console.warn('Media blob cloud sync skipped:', err)
        );
      }
    }
  };

  // Mirror local multi-track study plan updates into userData so domainUpdatedAt.plans syncs to Firestore
  const handleUpdateUserDataRef = useRef(handleUpdateUserData);
  useEffect(() => {
    handleUpdateUserDataRef.current = handleUpdateUserData;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handleStudyPlansMutated = (event) => {
      const detail = event?.detail;
      if (detail?.source !== 'hook' || !detail?.state) return;
      handleUpdateUserDataRef.current({
        ...userDataRef.current,
        studyPlans: detail.state
      });
    };
    window.addEventListener(STUDY_PLANS_UPDATED_EVENT, handleStudyPlansMutated);
    return () => window.removeEventListener(STUDY_PLANS_UPDATED_EVENT, handleStudyPlansMutated);
  }, []);

  // Unified tab switcher that optionally clears stale topic deep-links and resets scroll position
  const navigateToTab = (tabId, { resetTopicFilter = false } = {}) => {
    if (resetTopicFilter) {
      setTopicFilterForPractice('all');
    }
    setActiveTab(tabId);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
    navigateToTab('practice');
  };

  const handleNavigateToPractice = () => {
    navigateToTab('practice', { resetTopicFilter: true });
  };

  const handleNavigateToNotebookDue = (scope = 'active') => {
    setNotebookFilterOverride('due');
    setNotebookScopeOverride(scope === 'all' ? 'all' : 'active');
    navigateToTab('notebook');
  };

  // Navigate to Practice tab focused on re-testing a specific mistake
  const handleRetestInPractice = (questionId) => {
    setRetestQuestionId(questionId);
    navigateToTab('practice');
  };

  const handleClearRetest = () => {
    setRetestQuestionId(null);
  };

  // Cross-module deep-link navigation handler for planner tasks
  const handleNavigateAction = (targetAction) => {
    if (!targetAction) return;
    if (targetAction.filter) {
      setTopicFilterForPractice(targetAction.filter);
    } else if (targetAction.tab === 'practice') {
      setTopicFilterForPractice('all');
    }
    if (targetAction.tab) {
      navigateToTab(targetAction.tab);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Navigation & Brand Header */}
      <Header
        activeExamId={activeExamId}
        onSelectExam={handleSelectExam}
        activeTab={activeTab}
        setActiveTab={(tabId) => navigateToTab(tabId, { resetTopicFilter: tabId === 'practice' })}
        userData={userData}
        onImportData={handleUpdateUserData}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenFirebaseSetup={() => setIsFirebaseSetupOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Suspense fallback={<TabLoadingFallback />}>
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
              activeExamId={activeExamId}
              userData={userData}
              onUpdateUserData={handleUpdateUserData}
              onNavigateAction={handleNavigateAction}
            />
          )}

          {activeTab === 'roadmaps' && (
            <SprintPlansView
              activeExamId={activeExamId}
              userData={userData}
              onUpdateUserData={handleUpdateUserData}
            />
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
              initialExamScope={notebookScopeOverride}
              onClearInitialFilter={() => {
                setNotebookFilterOverride(null);
                setNotebookScopeOverride(null);
              }}
            />
          )}

          {activeTab === 'mocks' && (
            <MockScorecard
              activeExamId={activeExamId}
              userData={userData}
              onUpdateUserData={handleUpdateUserData}
            />
          )}

          {activeTab === 'resources' && <ResourcesGuide activeExamId={activeExamId} />}
        </Suspense>
      </main>

      {/* Global AI & System Settings Modal */}
      {isSettingsOpen && (
        <Suspense fallback={null}>
          <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </Suspense>
      )}

      {/* Firebase Setup Guide Modal */}
      {isFirebaseSetupOpen && (
        <Suspense fallback={null}>
          <FirebaseSetupModal
            isOpen={isFirebaseSetupOpen}
            onClose={() => setIsFirebaseSetupOpen(false)}
          />
        </Suspense>
      )}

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
