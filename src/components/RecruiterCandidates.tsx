import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  Briefcase, 
  GraduationCap, 
  FileText, 
  Mail, 
  Phone, 
  ExternalLink, 
  ChevronRight, 
  Sparkles, 
  X, 
  AlertCircle,
  Building,
  ArrowUpDown,
  Send,
  Eye,
  Check,
  Award
} from 'lucide-react';
import { JobApplication, Job, UserProfile } from '../types';

interface RecruiterCandidatesProps {
  applications: JobApplication[];
  jobs: Job[];
  registeredUsers: UserProfile[];
  onUpdateAppStatus: (appId: string, newStatus?: JobApplication['status'], recruiterNotes?: string) => void;
  recruiterCompany?: string;
}

export const RecruiterCandidates: React.FC<RecruiterCandidatesProps> = ({
  applications,
  jobs,
  registeredUsers,
  onUpdateAppStatus,
  recruiterCompany
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJobFilter, setSelectedJobFilter] = useState<string>('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  
  // Selected candidate modal state
  const [selectedCandidateApp, setSelectedCandidateApp] = useState<JobApplication | null>(null);
  const [recruiterNotes, setRecruiterNotes] = useState<Record<string, string>>({});
  const [currentNoteText, setCurrentNoteText] = useState('');

  // Metrics
  const totalApplicants = applications.length;
  const reviewingCount = applications.filter(a => a.status === 'Reviewing').length;
  const interviewCount = applications.filter(a => a.status === 'Interview Round').length;
  const offerCount = applications.filter(a => a.status === 'Offer').length;
  const appliedInitialCount = applications.filter(a => a.status === 'Applied').length;

  const statuses: JobApplication['status'][] = ['Applied', 'Reviewing', 'Interview Round', 'Offer', 'Archived'];

  // Filtered applications
  const filteredApplications = useMemo(() => {
    return applications.filter(app => {
      // Find matching user profile if available
      const matchingUser = registeredUsers.find(
        u => u.email.toLowerCase() === app.email.toLowerCase()
      );

      const matchQuery = 
        app.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (matchingUser && matchingUser.college.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (matchingUser && matchingUser.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())));

      const matchJob = selectedJobFilter === 'All' || app.jobId === selectedJobFilter || app.jobTitle === selectedJobFilter;
      const matchStatus = selectedStatusFilter === 'All' || app.status === selectedStatusFilter;

      return matchQuery && matchJob && matchStatus;
    });
  }, [applications, searchQuery, selectedJobFilter, selectedStatusFilter, registeredUsers]);

  const handleStatusChange = (appId: string, newStatus: JobApplication['status']) => {
    onUpdateAppStatus(appId, newStatus);
    if (selectedCandidateApp && selectedCandidateApp.id === appId) {
      setSelectedCandidateApp(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handleOpenCandidateModal = (app: JobApplication) => {
    setSelectedCandidateApp(app);
    setCurrentNoteText(recruiterNotes[app.id] ?? app.recruiterNotes ?? '');
  };

  const handleSaveNote = () => {
    if (selectedCandidateApp) {
      setRecruiterNotes(prev => ({
        ...prev,
        [selectedCandidateApp.id]: currentNoteText
      }));
      onUpdateAppStatus(selectedCandidateApp.id, undefined, currentNoteText);
      setSelectedCandidateApp(prev => prev ? { ...prev, recruiterNotes: currentNoteText } : null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Analytics Summary */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{recruiterCompany ? `${recruiterCompany} • Talent & Applicant Hub` : 'Recruiter Talent & Applicant Hub'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Company Candidates & Applicant Pipeline
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Monitor candidates registered across your company openings, review academic credentials, and advance applicants through your hiring pipeline.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 shrink-0 shadow-lg text-center">
            <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Received</span>
              <span className="text-2xl font-extrabold font-mono text-white mt-0.5 block">{totalApplicants}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <span className="text-[10px] text-amber-400 uppercase font-bold block">Reviewing</span>
              <span className="text-2xl font-extrabold font-mono text-amber-300 mt-0.5 block">{reviewingCount}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <span className="text-[10px] text-indigo-400 uppercase font-bold block">Interviewing</span>
              <span className="text-2xl font-extrabold font-mono text-indigo-300 mt-0.5 block">{interviewCount}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-[10px] text-emerald-400 uppercase font-bold block">Offers</span>
              <span className="text-2xl font-extrabold font-mono text-emerald-400 mt-0.5 block">{offerCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-lg">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search candidate name, email, college (NIT, IIT), job title, or skills..."
              className="w-full pl-10 pr-10 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs sm:text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Job Openings Dropdown Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider shrink-0">Opening:</span>
            <select
              value={selectedJobFilter}
              onChange={(e) => setSelectedJobFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none max-w-[220px] truncate"
            >
              <option value="All">All Openings ({jobs.length})</option>
              {jobs.map(j => (
                <option key={j.id} value={j.id}>{j.title} ({j.company})</option>
              ))}
            </select>
          </div>

        </div>

        {/* Status Filter Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-400 font-semibold uppercase text-[11px]">Hiring Stage:</span>
          {['All', 'Applied', 'Reviewing', 'Interview Round', 'Offer', 'Archived'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatusFilter(status)}
              className={`filter-chip px-3 py-1 rounded-lg font-medium transition-all border ${
                selectedStatusFilter === status
                  ? 'filter-active bg-indigo-600 text-white font-bold shadow-sm border-indigo-600'
                  : 'filter-inactive bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-750 border-slate-700'
              }`}
            >
              {status} {status === 'All' ? `(${applications.length})` : `(${applications.filter(a => a.status === status).length})`}
            </button>
          ))}
          <div className="ml-auto text-slate-400 text-[11px]">
            Showing <span className="font-semibold text-white">{filteredApplications.length}</span> applicants
          </div>
        </div>
      </div>

      {/* CANDIDATES TABLE / LIST */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-white text-base flex items-center space-x-2">
            <Users className="w-5 h-5 text-amber-400" />
            <span>Registered Candidates List</span>
          </h3>
          <span className="text-xs text-slate-400">
            Real-time status updates sync directly with the student's dashboard
          </span>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <Briefcase className="w-12 h-12 text-slate-600 mx-auto" />
            <h4 className="text-base font-semibold text-slate-300">No applicants found</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No registered candidate matches the selected filters or search keywords.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedJobFilter('All'); setSelectedStatusFilter('All'); }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-800">
                <tr>
                  <th className="py-3.5 px-4">Candidate Profile</th>
                  <th className="py-3.5 px-4">Target Job & Company</th>
                  <th className="py-3.5 px-4">Academic Background</th>
                  <th className="py-3.5 px-4">Resume / Portfolio</th>
                  <th className="py-3.5 px-4">Current Stage</th>
                  <th className="py-3.5 px-4 text-right">Recruiter Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredApplications.map((app) => {
                  const matchingUser = registeredUsers.find(
                    u => u.email.toLowerCase() === app.email.toLowerCase()
                  );

                  return (
                    <tr
                      key={app.id}
                      className="hover:bg-slate-800/50 transition-colors group"
                    >
                      {/* Candidate Name & Contact */}
                      <td className="py-3.5 px-4">
                        <div 
                          onClick={() => handleOpenCandidateModal(app)}
                          className="font-bold text-white text-sm hover:text-amber-300 cursor-pointer flex items-center space-x-1.5"
                        >
                          <span>{app.applicantName}</span>
                          <Eye className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400" />
                        </div>
                        <div className="text-slate-400 text-xs flex items-center space-x-2 mt-0.5">
                          <span>{app.email}</span>
                          <span>•</span>
                          <span>{app.phone || 'Phone not provided'}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono block mt-0.5">
                          Applied: {app.appliedDate}
                        </span>
                      </td>

                      {/* Job Applied */}
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-200">{app.jobTitle}</div>
                        <div className="text-xs text-indigo-400 font-medium">{app.company}</div>
                        <div className="text-[11px] text-slate-500">{app.location}</div>
                      </td>

                      {/* College & CGPA */}
                      <td className="py-3.5 px-4">
                        <div className="text-slate-200 font-medium">
                          {matchingUser?.college || 'Engineering University'}
                        </div>
                        <div className="text-slate-400 text-[11px]">
                          {app.applicantDegree || matchingUser?.degree || 'B.Tech'} • {matchingUser?.branch || 'CSE'}
                        </div>
                        <div className="mt-1 flex items-center space-x-2 font-mono text-[11px]">
                          <span className="px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold">
                            CGPA: {app.applicantCgpa || matchingUser?.cgpa || '8.5'}
                          </span>
                          <span className="text-slate-500">
                            Batch: {matchingUser?.gradYear || '2026'}
                          </span>
                        </div>
                      </td>

                      {/* Resume / Portfolio */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 font-mono text-[11px] border border-slate-700 flex items-center space-x-1">
                            <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span className="truncate max-w-[110px]">{app.resumeName}</span>
                          </span>
                        </div>
                        {app.portfolioUrl && (
                          <a
                            href={app.portfolioUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10px] text-indigo-400 hover:underline flex items-center space-x-1 mt-1"
                          >
                            <span>Portfolio Link</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </td>

                      {/* Current Hiring Stage Badge */}
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          app.status === 'Applied'
                            ? 'applied-status bg-slate-800 text-slate-300 border border-slate-700'
                            : app.status === 'Offer' 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : app.status === 'Interview Round'
                            ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                            : app.status === 'Reviewing'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-slate-800 text-slate-300 border border-slate-700'
                        }`}>
                          {app.status}
                        </span>
                      </td>

                      {/* Recruiter Status Changer Action */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <select
                            value={app.status}
                            onChange={(e) => handleStatusChange(app.id, e.target.value as any)}
                            className="bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer shadow-sm"
                          >
                            {statuses.map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>

                          <button
                            onClick={() => handleOpenCandidateModal(app)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                            title="Candidate Full Profile"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CANDIDATE DETAIL & NOTES MODAL */}
      {selectedCandidateApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-7 space-y-5">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  Candidate Dossier
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">{selectedCandidateApp.applicantName}</h3>
                <p className="text-xs text-slate-400">
                  Applying for {selectedCandidateApp.jobTitle} • {selectedCandidateApp.company}
                </p>
              </div>
              <button
                onClick={() => setSelectedCandidateApp(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Status Control Bar inside modal */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-300 block">
                Update Candidate Hiring Stage:
              </span>
              <div className="flex flex-wrap gap-2">
                {statuses.map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(selectedCandidateApp.id, st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      selectedCandidateApp.status === st
                        ? st === 'Offer' 
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/30'
                          : st === 'Interview Round'
                          ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                          : st === 'Reviewing'
                          ? 'bg-amber-600 text-white border-amber-500 shadow-md shadow-amber-600/30'
                          : 'bg-slate-700 text-white border-slate-600'
                        : 'bg-slate-800/80 text-slate-400 hover:text-white border-slate-700/60'
                    }`}
                  >
                    {selectedCandidateApp.status === st && <Check className="w-3 h-3 inline mr-1" />}
                    <span>{st}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Candidate Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Email Address</span>
                <span className="font-semibold text-slate-200">{selectedCandidateApp.email}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Contact Phone</span>
                <span className="font-semibold text-slate-200">{selectedCandidateApp.phone || 'N/A'}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Academic CGPA</span>
                <span className="font-semibold text-emerald-400">{selectedCandidateApp.applicantCgpa || '8.85 / 10.0'}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Degree / Major</span>
                <span className="font-semibold text-indigo-400">{selectedCandidateApp.applicantDegree || 'B.Tech (CSE)'}</span>
              </div>
            </div>

            {/* Resume File */}
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-amber-400" />
                <div>
                  <span className="text-xs font-bold text-white block">{selectedCandidateApp.resumeName}</span>
                  <span className="text-[10px] text-slate-400">PDF Document • Ready for evaluation</span>
                </div>
              </div>
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                Verified Resume
              </span>
            </div>

            {/* Recruiter Evaluation Notes */}
            <div className="space-y-1.5 text-xs">
              <label className="block text-slate-300 font-bold">
                Recruiter Private Notes & Feedback:
              </label>
              <textarea
                rows={3}
                value={currentNoteText}
                onChange={(e) => setCurrentNoteText(e.target.value)}
                placeholder="e.g. Cleared round 1 technical interview with 95% test case score. Strong problem solving in Dynamic Programming..."
                className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              <div className="flex justify-between items-center pt-1">
                <span className="text-[10px] text-slate-500">Notes are visible only to your recruiting team</span>
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-bold text-[11px]"
                >
                  Save Note
                </button>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedCandidateApp(null)}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
