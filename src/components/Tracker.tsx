import React from 'react';
import { 
  BookmarkCheck, 
  Briefcase, 
  Code2, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ExternalLink, 
  Trash2, 
  Sparkles,
  Award,
  TrendingUp,
  FileText
} from 'lucide-react';
import { Job, JobApplication, DSATopic, DSAProblem } from '../types';

interface TrackerProps {
  applications: JobApplication[];
  savedJobs: Job[];
  bookmarkedProblems: DSAProblem[];
  totalDsaCount: number;
  solvedDsaCount: number;
  onRemoveBookmarkJob: (jobId: string) => void;
  onNavigateToJob: (jobId: string) => void;
  onNavigateToDSA: () => void;
  onUpdateAppStatus: (appId: string, newStatus: JobApplication['status']) => void;
}

export const Tracker: React.FC<TrackerProps> = ({
  applications,
  savedJobs,
  bookmarkedProblems,
  totalDsaCount,
  solvedDsaCount,
  onRemoveBookmarkJob,
  onNavigateToJob,
  onNavigateToDSA,
  onUpdateAppStatus
}) => {
  // Compute Readiness Score
  // Max 100: DSA (40 pts), Applications (20 pts), Bookmarked/Prep (20 pts), Baseline (20 pts)
  const dsaRatio = solvedDsaCount / (totalDsaCount || 1);
  const dsaScore = Math.min(40, Math.round(dsaRatio * 40));
  const appScore = Math.min(20, applications.length * 5);
  const prepScore = Math.min(20, (bookmarkedProblems.length + savedJobs.length) * 3);
  const readinessTotal = Math.min(100, 20 + dsaScore + appScore + prepScore);

  const statuses: JobApplication['status'][] = ['Applied', 'Reviewing', 'Interview Round', 'Offer', 'Archived'];

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Readiness Meter */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personal Career Command Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Application Tracker & Readiness Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Track live job applications, stages, bookmarked roles, and starred DSA problems in one unified workspace.
            </p>
          </div>

          {/* Readiness Score Card */}
          <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 sm:p-5 flex items-center space-x-5 shrink-0 shadow-lg">
            <div className="text-center">
              <div className="text-3xl font-extrabold font-mono text-emerald-400">
                {readinessTotal}<span className="text-slate-500 text-lg font-normal">/100</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mt-0.5">
                Placement Readiness
              </span>
            </div>

            <div className="h-10 w-[1px] bg-slate-800" />

            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                <span className="text-slate-400">DSA Solved:</span>
                <span className="font-mono font-semibold text-slate-200">{solvedDsaCount}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-slate-400">Applied Jobs:</span>
                <span className="font-mono font-semibold text-slate-200">{applications.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Progress Line */}
        <div className="mt-6 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full transition-all duration-700"
            style={{ width: `${readinessTotal}%` }}
          />
        </div>
      </div>

      {/* SECTION 1: JOB APPLICATIONS PIPELINE */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Active Applications Pipeline</h3>
              <p className="text-xs text-slate-400">Track and update the hiring stage for each applied position</p>
            </div>
          </div>
          <span className="text-xs font-mono font-semibold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
            {applications.length} Submissions
          </span>
        </div>

        {applications.length === 0 ? (
          <div className="py-10 text-center bg-slate-950/40 rounded-xl border border-slate-800">
            <FileText className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <h4 className="text-sm font-semibold text-slate-300">No applications submitted yet</h4>
            <p className="text-xs text-slate-500 mt-0.5">Explore the Job Portal tab to discover verified openings and apply.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Company & Role</th>
                  <th className="py-3 px-4">Applied Date</th>
                  <th className="py-3 px-4">Resume Used</th>
                  <th className="py-3 px-4">Current Status</th>
                  <th className="py-3 px-4 text-right">Recruiter Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-white text-sm">{app.jobTitle}</div>
                      <div className="text-slate-400 text-xs flex items-center space-x-1.5 mt-0.5">
                        <span className="text-slate-300">{app.company}</span>
                        <span>•</span>
                        <span>{app.location}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-400 font-mono">
                      {app.appliedDate}
                    </td>

                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px] border border-slate-700">
                        {app.resumeName}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        app.status === 'Applied'
                          ? 'applied-status bg-slate-800 text-slate-300 border border-slate-700'
                          : app.status === 'Offer' 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : app.status === 'Interview Round'
                          ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                          : app.status === 'Reviewing'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-slate-800 text-slate-300 border border-slate-700'
                      }`}>
                        {app.status}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right text-[11px] text-slate-400">
                      {app.status === 'Offer'
                        ? '🎉 Offer extended by recruiter'
                        : app.status === 'Interview Round'
                        ? 'Shortlisted for interview'
                        : app.status === 'Reviewing'
                        ? 'Under recruiter review'
                        : app.status === 'Archived'
                        ? 'Position closed / archived'
                        : 'Awaiting recruiter review'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* SECTION 2 & 3: SAVED JOBS & BOOKMARKED DSA PROBLEMS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Saved Jobs List */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <BookmarkCheck className="w-5 h-5 text-indigo-400" />
              <span>Bookmarked Jobs ({savedJobs.length})</span>
            </h3>
          </div>

          {savedJobs.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No saved jobs yet. Click the bookmark icon on any job card to save it here.</p>
          ) : (
            <div className="space-y-3">
              {savedJobs.map((job) => (
                <div
                  key={job.id}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center space-x-3 truncate">
                    <img src={job.companyLogo} alt={job.company} className="w-9 h-9 rounded-lg object-cover border border-slate-700" />
                    <div className="truncate">
                      <h4 className="font-semibold text-white text-xs truncate">{job.title}</h4>
                      <span className="text-[11px] text-slate-400">{job.company} • {job.salary}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={() => onNavigateToJob(job.id)}
                      className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
                    >
                      View
                    </button>
                    <button
                      onClick={() => onRemoveBookmarkJob(job.id)}
                      className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bookmarked DSA Problems */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <Code2 className="w-5 h-5 text-emerald-400" />
              <span>Starred DSA Problems ({bookmarkedProblems.length})</span>
            </h3>
            <button
              onClick={onNavigateToDSA}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Open Full Sheet →
            </button>
          </div>

          {bookmarkedProblems.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No starred problems yet. Star tricky questions in the DSA sheet for quick revision.</p>
          ) : (
            <div className="space-y-3">
              {bookmarkedProblems.map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-colors"
                >
                  <div>
                    <h4 className="font-semibold text-white text-xs">{p.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        p.difficulty === 'Easy' ? 'text-emerald-400' : p.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                      }`}>
                        {p.difficulty}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        Time: {p.timeComplexity}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={onNavigateToDSA}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold"
                  >
                    Solve
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
