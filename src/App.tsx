import React, { useState, useEffect, useCallback } from 'react';
import { NavTab, Job, JobApplication, DSAProblem, UserProfile, DSATopic, AptitudeQuestion, CompanyProcess } from './types';
import { authAPI, jobsAPI, applicationsAPI, dsaAPI, aptitudeAPI, companiesAPI } from './services/api';

import { Navbar } from './components/Navbar';
import { JobPortal } from './components/JobPortal';
import { DSASheet } from './components/DSASheet';
import { AptitudePrep } from './components/AptitudePrep';
import { TechnicalPrep } from './components/TechnicalPrep';
import { CompaniesHiring } from './components/CompaniesHiring';
import { HRPrep } from './components/HRPrep';
import { Tracker } from './components/Tracker';
import { AdminPanel } from './components/AdminPanel';
import { RecruiterCandidates } from './components/RecruiterCandidates';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { Sparkles, X, ShieldAlert, Briefcase } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';

const LEGACY_STORAGE_KEYS = [
  'cf_users',
  'cf_current_user',
  'cf_jobs',
  'cf_saved_jobs',
  'cf_applications',
  'cf_dsa_topics',
  'cf_solved_dsa',
  'cf_bookmarked_dsa',
  'cf_problem_notes',
  'cf_aptitude_qs',
  'cf_companies'
];

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('jobs');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Public / Student-facing MongoDB collections
  const [jobs, setJobs] = useState<Job[]>([]);
  const [dsaTopics, setDsaTopics] = useState<DSATopic[]>([]);
  const [aptitudeQuestions, setAptitudeQuestions] = useState<AptitudeQuestion[]>([]);
  const [companies, setCompanies] = useState<CompanyProcess[]>([]);

  // Recruiter-isolated MongoDB collections (ONLY data entered by & owned by this recruiter)
  const [recruiterJobs, setRecruiterJobs] = useState<Job[]>([]);
  const [recruiterDsaTopics, setRecruiterDsaTopics] = useState<DSATopic[]>([]);
  const [recruiterAptitudeQuestions, setRecruiterAptitudeQuestions] = useState<AptitudeQuestion[]>([]);
  const [recruiterCompanies, setRecruiterCompanies] = useState<CompanyProcess[]>([]);
  const [recruiterCandidates, setRecruiterCandidates] = useState<UserProfile[]>([]);

  // Applications scoped to the active user (Student: own apps; Recruiter: apps for their jobs)
  const [applications, setApplications] = useState<JobApplication[]>([]);

  // User progress & bookmarks
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [solvedDsaIds, setSolvedDsaIds] = useState<string[]>([]);
  const [bookmarkedDsaIds, setBookmarkedDsaIds] = useState<string[]>([]);
  const [problemNotes, setProblemNotes] = useState<Record<string, string>>({});

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const syncUserPrefs = useCallback((user: UserProfile) => {
    setSavedJobIds(user.savedJobIds || []);
    setSolvedDsaIds(user.solvedDsaIds || []);
    setBookmarkedDsaIds(user.bookmarkedDsaIds || []);
    setProblemNotes(user.dsaNotes || {});
  }, []);

  const loadUserScopedData = useCallback(async (user: UserProfile) => {
    try {
      const myApps = await applicationsAPI.getMine();
      setApplications(myApps);

      if (user.role === 'admin') {
        const [myJobs, myCompanies, myDsa, myAptitude, myCandidates] = await Promise.all([
          jobsAPI.getMine(),
          companiesAPI.getMyCompanies(),
          dsaAPI.getMyTopics(),
          aptitudeAPI.getMyQuestions(),
          authAPI.getCompanyCandidates()
        ]);
        setRecruiterJobs(myJobs);
        setRecruiterCompanies(myCompanies);
        setRecruiterDsaTopics(myDsa);
        setRecruiterAptitudeQuestions(myAptitude);
        setRecruiterCandidates(myCandidates);
      } else {
        setRecruiterJobs([]);
        setRecruiterCompanies([]);
        setRecruiterDsaTopics([]);
        setRecruiterAptitudeQuestions([]);
        setRecruiterCandidates([]);
      }
    } catch (err: any) {
      console.error('Failed to load user scoped data:', err);
    }
  }, []);

  // Load MongoDB data & restore JWT session on mount
  useEffect(() => {
    LEGACY_STORAGE_KEYS.forEach(k => localStorage.removeItem(k));

    const init = async () => {
      try {
        const [allJobs, allDsa, allAptitude, allCompanies] = await Promise.all([
          jobsAPI.getAll(),
          dsaAPI.getTopics(),
          aptitudeAPI.getQuestions(),
          companiesAPI.getCompanies()
        ]);
        setJobs(allJobs);
        setDsaTopics(allDsa);
        setAptitudeQuestions(allAptitude);
        setCompanies(allCompanies);
      } catch (err) {
        console.error('Initial data load error:', err);
        showToast('Could not connect to backend API. Ensure Node server is running.');
      }

      const token = localStorage.getItem('cf_token');
      if (token) {
        try {
          const { user } = await authAPI.getMe();
          setCurrentUser(user);
          syncUserPrefs(user);
          await loadUserScopedData(user);
          if (user.role === 'admin') {
            setActiveTab('admin');
          }
        } catch {
          localStorage.removeItem('cf_token');
        }
      }
    };

    init();
  }, [loadUserScopedData, showToast, syncUserPrefs]);

  // Auth Handlers - Strict Role-Based Redirects
  const handleLogin = async (user: UserProfile) => {
    setCurrentUser(user);
    syncUserPrefs(user);
    await loadUserScopedData(user);

    if (user.role === 'admin') {
      setActiveTab('admin');
      showToast(`Welcome Recruiter ${user.name}! Loaded data for ${user.company || user.college}.`);
    } else {
      setActiveTab('jobs');
      showToast(`Welcome ${user.name}! Job Portal ready.`);
    }
  };

  const handleRegister = async (newUser: UserProfile) => {
    setCurrentUser(newUser);
    syncUserPrefs(newUser);
    await loadUserScopedData(newUser);

    if (newUser.role === 'admin') {
      setActiveTab('admin');
      showToast(`Recruiter workspace created for ${newUser.company || newUser.college}!`);
    } else {
      setActiveTab('jobs');
      showToast(`Student profile created! Welcome, ${newUser.name}.`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cf_token');
    setCurrentUser(null);
    setApplications([]);
    setRecruiterJobs([]);
    setRecruiterCompanies([]);
    setRecruiterDsaTopics([]);
    setRecruiterAptitudeQuestions([]);
    setRecruiterCandidates([]);
    setSavedJobIds([]);
    setSolvedDsaIds([]);
    setBookmarkedDsaIds([]);
    setProblemNotes({});
    setActiveTab('jobs');
    showToast('Logged out successfully.');
  };

  // Job Handlers
  const handleToggleSaveJob = async (jobId: string) => {
    if (currentUser && localStorage.getItem('cf_token')) {
      try {
        const res = await authAPI.toggleSaveJob(jobId);
        const existed = savedJobIds.includes(jobId);
        setSavedJobIds(res.savedJobIds);
        showToast(existed ? 'Job removed from bookmarks' : 'Job saved to your bookmarks!');
        return;
      } catch (err: any) {
        showToast(err.message || 'Failed to save job bookmark');
        return;
      }
    }

    setSavedJobIds(prev => {
      const exists = prev.includes(jobId);
      const next = exists ? prev.filter(id => id !== jobId) : [...prev, jobId];
      showToast(exists ? 'Job removed from bookmarks' : 'Job saved (sign in to persist)');
      return next;
    });
  };

  const handleApplyJob = async (appData: Omit<JobApplication, 'id' | 'appliedDate' | 'status'>): Promise<boolean> => {
    try {
      const created = await applicationsAPI.apply(appData);
      setApplications(prev => [created, ...prev]);
      showToast(`Application successfully sent to ${created.company}!`);
      return true;
    } catch (err: any) {
      showToast(err.message || 'Failed to submit application');
      throw err;
    }
  };

  const handleAddNewJob = async (newJob: Job) => {
    try {
      const { id: _ignored, ...payload } = newJob;
      const created = await jobsAPI.create(payload);
      setJobs(prev => [created, ...prev]);
      setRecruiterJobs(prev => [created, ...prev]);
      showToast(`Job opening "${created.title}" published to MongoDB!`);
    } catch (err: any) {
      showToast(err.message || 'Failed to publish job');
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    try {
      await jobsAPI.delete(jobId);
      setJobs(prev => prev.filter(j => j.id !== jobId));
      setRecruiterJobs(prev => prev.filter(j => j.id !== jobId));
      showToast('Job listing removed.');
    } catch (err: any) {
      showToast(err.message || 'Failed to delete job');
    }
  };

  // DSA Handlers
  const handleToggleSolvedDSA = async (problemId: string) => {
    if (currentUser && localStorage.getItem('cf_token')) {
      try {
        const res = await authAPI.toggleSolvedDSA(problemId);
        const existed = solvedDsaIds.includes(problemId);
        setSolvedDsaIds(res.solvedDsaIds);
        showToast(existed ? 'Unmarked problem' : '🎉 Problem marked as solved!');
        return;
      } catch (err: any) {
        showToast(err.message || 'Failed to update solved status');
        return;
      }
    }

    setSolvedDsaIds(prev => {
      const exists = prev.includes(problemId);
      const next = exists ? prev.filter(id => id !== problemId) : [...prev, problemId];
      showToast(exists ? 'Unmarked problem' : '🎉 Problem marked as solved!');
      return next;
    });
  };

  const handleToggleBookmarkDSA = async (problemId: string) => {
    if (currentUser && localStorage.getItem('cf_token')) {
      try {
        const res = await authAPI.toggleBookmarkDSA(problemId);
        const existed = bookmarkedDsaIds.includes(problemId);
        setBookmarkedDsaIds(res.bookmarkedDsaIds);
        showToast(existed ? 'Removed from starred' : 'Starred problem for revision!');
        return;
      } catch (err: any) {
        showToast(err.message || 'Failed to update bookmark');
        return;
      }
    }

    setBookmarkedDsaIds(prev => {
      const exists = prev.includes(problemId);
      const next = exists ? prev.filter(id => id !== problemId) : [...prev, problemId];
      showToast(exists ? 'Removed from starred' : 'Starred problem for revision!');
      return next;
    });
  };

  const handleSaveNote = async (problemId: string, note: string) => {
    if (currentUser && localStorage.getItem('cf_token')) {
      try {
        const res = await authAPI.saveDSANote(problemId, note);
        setProblemNotes(res.dsaNotes);
        showToast('Revision notes saved to MongoDB!');
        return;
      } catch (err: any) {
        showToast(err.message || 'Failed to save note');
        return;
      }
    }

    setProblemNotes(prev => ({ ...prev, [problemId]: note }));
    showToast('Revision notes saved!');
  };

  const handleAddDsaProblem = async (topicId: string, problem: DSAProblem) => {
    try {
      await dsaAPI.addProblem(topicId, problem);
      const [allDsa, myDsa] = await Promise.all([
        dsaAPI.getTopics(),
        dsaAPI.getMyTopics()
      ]);
      setDsaTopics(allDsa);
      setRecruiterDsaTopics(myDsa);
    } catch (err: any) {
      showToast(err.message || 'Failed to add DSA problem');
    }
  };

  const handleDeleteDsaProblem = async (problemId: string) => {
    try {
      await dsaAPI.deleteProblem(problemId);
      setDsaTopics(prev => prev.map(t => ({
        ...t,
        problems: t.problems.filter(p => p.id !== problemId)
      })));
      setRecruiterDsaTopics(prev => prev.map(t => ({
        ...t,
        problems: t.problems.filter(p => p.id !== problemId)
      })));
      showToast('Problem removed from DSA sheet.');
    } catch (err: any) {
      showToast(err.message || 'Failed to delete DSA problem');
    }
  };

  // Aptitude Handlers
  const handleAddAptitudeQuestion = async (q: AptitudeQuestion) => {
    try {
      const { id: _ignored, ...payload } = q;
      const created = await aptitudeAPI.addQuestion(payload);
      setAptitudeQuestions(prev => [created, ...prev]);
      setRecruiterAptitudeQuestions(prev => [created, ...prev]);
    } catch (err: any) {
      showToast(err.message || 'Failed to add aptitude question');
    }
  };

  const handleDeleteAptitudeQuestion = async (id: string) => {
    try {
      await aptitudeAPI.deleteQuestion(id);
      setAptitudeQuestions(prev => prev.filter(q => q.id !== id));
      setRecruiterAptitudeQuestions(prev => prev.filter(q => q.id !== id));
      showToast('Aptitude question removed.');
    } catch (err: any) {
      showToast(err.message || 'Failed to delete aptitude question');
    }
  };

  // Company Handlers
  const handleAddCompany = async (comp: CompanyProcess) => {
    try {
      const { id: _ignored, ...payload } = comp;
      const created = await companiesAPI.addCompany(payload);
      setCompanies(prev => [created, ...prev]);
      setRecruiterCompanies(prev => [created, ...prev]);
    } catch (err: any) {
      showToast(err.message || 'Failed to save company guide');
    }
  };

  const handleDeleteCompany = async (id: string) => {
    try {
      await companiesAPI.deleteCompany(id);
      setCompanies(prev => prev.filter(c => c.id !== id));
      setRecruiterCompanies(prev => prev.filter(c => c.id !== id));
      showToast('Company guide removed.');
    } catch (err: any) {
      showToast(err.message || 'Failed to delete company guide');
    }
  };

  const handleUpdateAppStatus = async (
    appId: string,
    newStatus?: JobApplication['status'],
    recruiterNotes?: string
  ) => {
    try {
      const updated = await applicationsAPI.updateStatus(appId, newStatus, recruiterNotes);
      setApplications(prev => prev.map(a => a.id === appId ? updated : a));
      showToast(
        newStatus
          ? `Application stage updated to: ${newStatus}`
          : 'Recruiter notes saved to MongoDB!'
      );
    } catch (err: any) {
      showToast(err.message || 'Failed to update application');
    }
  };

  const isRecruiter = currentUser?.role === 'admin';
  const recruiterOrgName = currentUser?.company || currentUser?.college || '';

  // Aggregated data for tracker
  const allProblems = dsaTopics.flatMap(t => t.problems);
  const totalDsaCount = allProblems.length;
  const solvedDsaCount = allProblems.filter(p => solvedDsaIds.includes(p.id)).length;
  const appliedJobIds = applications.map(a => a.jobId);
  const savedJobs = jobs.filter(j => savedJobIds.includes(j.id));
  const bookmarkedProblems = allProblems.filter(p => bookmarkedDsaIds.includes(p.id));

  return (
    <ThemeProvider>
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white transition-colors duration-300">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2.5 px-4 py-3 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-100 shadow-2xl shadow-indigo-500/20 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        solvedDsaCount={solvedDsaCount}
        totalDsaCount={totalDsaCount}
        appliedCount={applications.length}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'jobs' && (
          <JobPortal
            jobs={isRecruiter ? recruiterJobs : jobs}
            onApplyJob={handleApplyJob}
            savedJobIds={savedJobIds}
            onToggleSaveJob={handleToggleSaveJob}
            appliedJobIds={appliedJobIds}
            onAddNewJob={handleAddNewJob}
            currentUser={currentUser}
          />
        )}

        {activeTab === 'dsa' && (
          <DSASheet
            topics={dsaTopics}
            solvedIds={solvedDsaIds}
            onToggleSolved={handleToggleSolvedDSA}
            bookmarkedIds={bookmarkedDsaIds}
            onToggleBookmark={handleToggleBookmarkDSA}
            problemNotes={problemNotes}
            onSaveNote={handleSaveNote}
          />
        )}

        {activeTab === 'aptitude' && <AptitudePrep questions={aptitudeQuestions} />}

        {activeTab === 'technical' && <TechnicalPrep />}

        {activeTab === 'companies' && (
          <CompaniesHiring
            companies={isRecruiter ? recruiterCompanies : companies}
            onNavigateToDSA={() => setActiveTab('dsa')}
          />
        )}

        {activeTab === 'hr' && <HRPrep />}

        {activeTab === 'tracker' && (
          <Tracker
            applications={applications}
            savedJobs={savedJobs}
            bookmarkedProblems={bookmarkedProblems}
            totalDsaCount={totalDsaCount}
            solvedDsaCount={solvedDsaCount}
            onRemoveBookmarkJob={handleToggleSaveJob}
            onNavigateToJob={() => setActiveTab('jobs')}
            onNavigateToDSA={() => setActiveTab('dsa')}
            onUpdateAppStatus={handleUpdateAppStatus}
          />
        )}

        {/* RECRUITER APPLICANT PIPELINE - STRICTLY RECRUITER COMPANY SCOPED */}
        {activeTab === 'recruiter-candidates' && (
          isRecruiter ? (
            <RecruiterCandidates
              applications={applications}
              jobs={recruiterJobs}
              registeredUsers={recruiterCandidates}
              onUpdateAppStatus={handleUpdateAppStatus}
              recruiterCompany={recruiterOrgName}
            />
          ) : (
            <div className="py-16 text-center bg-slate-900/80 border border-slate-800 rounded-3xl p-8 max-w-lg mx-auto space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Recruiter Access Only</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                The Applicant Pipeline is exclusively for recruiters to manage and track candidates for their company.
              </p>
              <button
                onClick={() => setActiveTab('jobs')}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl"
              >
                Go to Job Portal
              </button>
            </div>
          )
        )}

        {/* ADMIN PANEL - STRICTLY PROTECTED & SCOPED PER RECRUITER */}
        {activeTab === 'admin' && (
          isRecruiter ? (
            <AdminPanel
              jobs={recruiterJobs}
              onAddJob={handleAddNewJob}
              onDeleteJob={handleDeleteJob}
              dsaTopics={recruiterDsaTopics}
              onAddDsaProblem={handleAddDsaProblem}
              onDeleteDsaProblem={handleDeleteDsaProblem}
              aptitudeQuestions={recruiterAptitudeQuestions}
              onAddAptitudeQuestion={handleAddAptitudeQuestion}
              onDeleteAptitudeQuestion={handleDeleteAptitudeQuestion}
              companies={recruiterCompanies}
              onAddCompany={handleAddCompany}
              onDeleteCompany={handleDeleteCompany}
              applications={applications}
              onUpdateAppStatus={handleUpdateAppStatus}
              registeredUsers={recruiterCandidates}
              recruiterCompany={recruiterOrgName}
            />
          ) : (
            <div className="py-16 text-center bg-slate-900/80 border border-slate-800 rounded-3xl p-8 max-w-lg mx-auto space-y-4 shadow-xl animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Recruiter Access Restricted</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                The Admin Panel is reserved exclusively for verified recruiters and hiring managers. Students have full access to Job Openings, DSA Sheets, Aptitude, Core CS, and Interview Prep.
              </p>
              <div className="pt-2 flex justify-center space-x-3">
                <button
                  onClick={() => setActiveTab('jobs')}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center space-x-1.5"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Go to Job Portal</span>
                </button>
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition-all"
                >
                  Sign in as Recruiter
                </button>
              </div>
            </div>
          )
        )}
      </main>

      {/* Sign Up / Sign In Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
    </ThemeProvider>
  );
};

export default App;
