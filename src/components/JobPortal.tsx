import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Clock, 
  Bookmark, 
  BookmarkCheck, 
  ChevronRight, 
  Check, 
  Building, 
  Sparkles, 
  X, 
  Send,
  PlusCircle,
  FileText
} from 'lucide-react';
import { Job, JobApplication, UserProfile } from '../types';

interface JobPortalProps {
  jobs: Job[];
  onApplyJob: (app: Omit<JobApplication, 'id' | 'appliedDate' | 'status'>) => Promise<boolean> | boolean | void;
  savedJobIds: string[];
  onToggleSaveJob: (jobId: string) => void;
  appliedJobIds: string[];
  onAddNewJob: (newJob: Job) => void;
  currentUser: UserProfile | null;
}

export const JobPortal: React.FC<JobPortalProps> = ({
  jobs,
  onApplyJob,
  savedJobIds,
  onToggleSaveJob,
  appliedJobIds,
  onAddNewJob,
  currentUser
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedExp, setSelectedExp] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  
  // Selected job for detail modal
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  
  // Apply Modal state
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [applicantName, setApplicantName] = useState(currentUser?.name || '');
  const [applicantEmail, setApplicantEmail] = useState(currentUser?.email || '');
  const [applicantPhone, setApplicantPhone] = useState(currentUser?.phone || '');
  const [portfolioUrl, setPortfolioUrl] = useState(currentUser?.portfolioUrl || '');
  const [resumeFileName, setResumeFileName] = useState(currentUser?.resumeName || 'My_Tech_Resume_2026.pdf');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [applyError, setApplyError] = useState<string | null>(null);

  // Sync with currentUser
  useEffect(() => {
    if (currentUser) {
      setApplicantName(currentUser.name);
      setApplicantEmail(currentUser.email);
      setApplicantPhone(currentUser.phone || '');
      setPortfolioUrl(currentUser.portfolioUrl || '');
      setResumeFileName(currentUser.resumeName || 'My_Tech_Resume_2026.pdf');
      if (currentUser.role === 'admin') {
        setNewCompany(prev => prev || currentUser.company || currentUser.college || '');
      }
    }
  }, [currentUser]);

  // Post a Job modal state
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newLocation, setNewLocation] = useState('Bengaluru / Remote');
  const [newSalary, setNewSalary] = useState('₹18 - 25 LPA');
  const [newCategory, setNewCategory] = useState<Job['category']>('Software Engineering');
  const [newExp, setNewExp] = useState<Job['experience']>('Freshers (0-1 yr)');
  const [newType, setNewType] = useState<Job['type']>('Full-time');
  const [newSkills, setNewSkills] = useState('React, Node.js, TypeScript, SQL');
  const [newDesc, setNewDesc] = useState('');

  const isRecruiter = currentUser?.role === 'admin';

  // Categories list
  const categories = ['All', 'Software Engineering', 'Frontend', 'Backend', 'AI / ML', 'Cloud / DevOps', 'Full Stack'];
  const expLevels = ['All', 'Freshers (0-1 yr)', '1-3 years', '3-5 years'];
  const jobTypes = ['All', 'Full-time', 'Internship', 'Remote'];

  // Filtered jobs
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchQuery = 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCat = selectedCategory === 'All' || job.category === selectedCategory;
      const matchExp = selectedExp === 'All' || job.experience === selectedExp;
      const matchType = selectedType === 'All' || 
        (selectedType === 'Remote' ? job.location.toLowerCase().includes('remote') : job.type === selectedType);

      return matchQuery && matchCat && matchExp && matchType;
    });
  }, [jobs, searchQuery, selectedCategory, selectedExp, selectedType]);

  const handleStartApply = (job: Job, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setApplyError(null);
    if (currentUser) {
      setApplicantName(currentUser.name);
      setApplicantEmail(currentUser.email);
      setApplicantPhone(currentUser.phone || '');
      setPortfolioUrl(currentUser.portfolioUrl || '');
      setResumeFileName(currentUser.resumeName || 'My_Tech_Resume_2026.pdf');
    }
    setApplyingJob(job);
    setSubmitSuccess(false);
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingJob || !applicantName || !applicantEmail) return;

    setApplyError(null);
    setIsSubmitting(true);
    try {
      const ok = await onApplyJob({
        jobId: applyingJob.id,
        jobTitle: applyingJob.title,
        company: applyingJob.company,
        location: applyingJob.location,
        applicantName,
        email: applicantEmail,
        phone: applicantPhone,
        resumeName: resumeFileName,
        portfolioUrl,
        applicantDegree: currentUser?.degree,
        applicantCgpa: currentUser?.cgpa
      });
      setIsSubmitting(false);
      if (ok !== false) {
        setSubmitSuccess(true);
        setTimeout(() => {
          setApplyingJob(null);
          setSubmitSuccess(false);
        }, 1200);
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setApplyError(err?.message || 'Failed to submit application.');
    }
  };

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newCompany) return;

    const created: Job = {
      id: `job-${Date.now()}`,
      title: newTitle,
      company: newCompany,
      companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop',
      location: newLocation,
      type: newType,
      experience: newExp,
      salary: newSalary,
      skills: newSkills.split(',').map(s => s.trim()).filter(Boolean),
      postedDate: 'Just now',
      deadline: 'In 30 days',
      category: newCategory,
      openings: 2,
      description: newDesc || 'Exciting engineering role working on next-generation tech stack with high impact.',
      responsibilities: ['Architect scalable modules', 'Write automated tests', 'Collaborate with team'],
      requirements: ['Solid CS fundamentals', 'Proficiency in tech stack', 'Strong problem solving'],
      benefits: ['Flexible work hours', 'Health insurance', 'Learning stipend']
    };

    onAddNewJob(created);
    setShowPostJobModal(false);
    setNewTitle('');
    setNewCompany(currentUser?.role === 'admin' ? (currentUser.company || currentUser.college || '') : '');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Hero / Search Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Top Tech Roles • Verified Campus & Off-Campus Drives</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Find Your Next Career Move
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Explore active openings across product giants, high-growth startups, and IT consulting leaders. Apply directly with one click.
          </p>

          {/* Search Input Section */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by job title, company (Google, Microsoft), required skills, or location..."
                className="w-full pl-11 pr-10 py-3 bg-slate-900/90 border border-slate-700/80 rounded-xl text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-inner"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 rounded-md"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            
            {/* Post a Job button is ONLY visible to recruiters, removed for students */}
            {isRecruiter && (
              <button
                onClick={() => setShowPostJobModal(true)}
                className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-all shadow-sm shadow-amber-600/20 shrink-0"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post a Job</span>
              </button>
            )}
          </div>

          {/* Quick Search Shortcut Chips for Students */}
          {!isRecruiter && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              <span className="text-[11px] font-medium text-slate-400">Popular Searches:</span>
              {['SDE 1', 'Google', 'Microsoft', 'Remote', 'Frontend', 'Backend'].map(tag => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className={`filter-chip px-2.5 py-0.5 rounded-full text-[11px] transition-all border ${
                    searchQuery === tag 
                      ? 'filter-active bg-indigo-600 text-white border-indigo-500' 
                      : 'filter-inactive bg-slate-800/80 hover:bg-slate-750 text-slate-300 border-slate-700/60'
                  }`}
                >
                  {tag}
                </button>
              ))}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-[11px] text-indigo-400 hover:underline ml-1"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Filter Tabs & Chips */}
      <div className="space-y-3">
        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Domain:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`filter-chip px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'filter-active bg-indigo-600 text-white shadow-sm border-indigo-600'
                  : 'filter-inactive bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border-slate-700/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Experience and Type filters */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400 font-semibold uppercase">Exp:</span>
            {expLevels.map((exp) => (
              <button
                key={exp}
                onClick={() => setSelectedExp(exp)}
                className={`filter-chip px-2.5 py-1 rounded-md transition-all border ${
                  selectedExp === exp 
                    ? 'filter-active bg-indigo-600 text-white font-semibold border-indigo-600' 
                    : 'filter-inactive bg-slate-900/60 text-slate-400 hover:text-slate-200 border-slate-700/40'
                }`}
              >
                {exp}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-slate-400 font-semibold uppercase">Type:</span>
            {jobTypes.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`filter-chip px-2.5 py-1 rounded-md transition-all border ${
                  selectedType === t 
                    ? 'filter-active bg-indigo-600 text-white font-semibold border-indigo-600' 
                    : 'filter-inactive bg-slate-900/60 text-slate-400 hover:text-slate-200 border-slate-700/40'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="ml-auto text-slate-400 text-xs">
            Showing <span className="font-semibold text-slate-200">{filteredJobs.length}</span> verified openings
          </div>
        </div>
      </div>

      {/* Jobs Listing Grid */}
      {filteredJobs.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800">
          <Briefcase className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-slate-300">No matching jobs found</h3>
          <p className="text-sm text-slate-500 mt-1">Try clearing your search query or selecting a different filter.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedExp('All'); setSelectedType('All'); }}
            className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredJobs.map((job) => {
            const isSaved = savedJobIds.includes(job.id);
            const isApplied = appliedJobIds.includes(job.id);

            return (
              <div
                key={job.id}
                onClick={() => setActiveJob(job)}
                className="group relative bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/40 rounded-xl p-5 flex flex-col justify-between transition-all duration-200 cursor-pointer shadow-lg hover:shadow-indigo-500/5"
              >
                {/* Header: Company & Bookmark */}
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <img
                        src={job.companyLogo}
                        alt={job.company}
                        className="w-11 h-11 rounded-lg object-cover border border-slate-700 bg-slate-800"
                      />
                      <div>
                        <h4 className="font-semibold text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                          {job.title}
                        </h4>
                        <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
                          <span className="font-medium text-slate-300">{job.company}</span>
                          {job.featured && (
                            <span className="px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/20">
                              HOT
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSaveJob(job.id);
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isSaved ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                      }`}
                      title={isSaved ? 'Remove bookmark' : 'Bookmark job'}
                    >
                      {isSaved ? <BookmarkCheck className="w-4 h-4 fill-current" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Metadata tags */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    <div className="flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-800/90 border border-slate-700/60">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span className="line-clamp-1">{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-800/90 border border-slate-700/60">
                      <Briefcase className="w-3 h-3 text-slate-400" />
                      <span>{job.experience}</span>
                    </div>
                  </div>

                  {/* Salary Highlight */}
                  <div className="salary-text mt-3 flex items-center space-x-1.5 text-emerald-400 font-semibold text-xs">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>{job.salary}</span>
                  </div>

                  {/* Skills tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {job.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/40"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 4 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-500">
                        +{job.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer action */}
                <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{job.postedDate}</span>
                  </span>

                  {isApplied ? (
                    <div className="applied-status flex items-center space-x-1.5 text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                      <Check className="w-3.5 h-3.5" />
                      <span>Applied</span>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => handleStartApply(job, e)}
                      className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-sm shadow-indigo-600/20 flex items-center space-x-1"
                    >
                      <span>Apply</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* JOB DETAILS MODAL */}
      {activeJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6">
            
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={activeJob.companyLogo}
                  alt={activeJob.company}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <h3 className="text-xl font-bold text-white">{activeJob.title}</h3>
                  <div className="flex items-center space-x-3 text-sm text-slate-400 mt-1">
                    <span className="font-semibold text-slate-200">{activeJob.company}</span>
                    <span>•</span>
                    <span>{activeJob.location}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setActiveJob(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Stats Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
                <span className="text-[11px] text-slate-400 block">Package / Salary</span>
                <span className="salary-text font-semibold text-emerald-400 text-xs sm:text-sm">{activeJob.salary}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
                <span className="text-[11px] text-slate-400 block">Experience</span>
                <span className="font-semibold text-slate-200 text-xs sm:text-sm">{activeJob.experience}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
                <span className="text-[11px] text-slate-400 block">Job Type</span>
                <span className="font-semibold text-indigo-400 text-xs sm:text-sm">{activeJob.type}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
                <span className="text-[11px] text-slate-400 block">Openings</span>
                <span className="font-semibold text-slate-200 text-xs sm:text-sm">{activeJob.openings} Positions</span>
              </div>
            </div>

            {/* Role Overview */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Role Overview</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{activeJob.description}</p>
            </div>

            {/* Key Responsibilities */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Key Responsibilities</h4>
              <ul className="space-y-1.5 text-sm text-slate-300">
                {activeJob.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Requirements & Qualifications</h4>
              <ul className="space-y-1.5 text-sm text-slate-300">
                {activeJob.requirements.map((req, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Perks & Benefits */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Perks & Benefits</h4>
              <div className="flex flex-wrap gap-2">
                {activeJob.benefits.map((b, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-800/80 border border-slate-700/60 rounded-lg text-xs text-indigo-300">
                    ✨ {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => onToggleSaveJob(activeJob.id)}
                className={`px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center space-x-2 transition-all ${
                  savedJobIds.includes(activeJob.id)
                    ? 'border-indigo-500/50 text-indigo-400 bg-indigo-500/10'
                    : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>{savedJobIds.includes(activeJob.id) ? 'Saved' : 'Save for Later'}</span>
              </button>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setActiveJob(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Close
                </button>
                {appliedJobIds.includes(activeJob.id) ? (
                  <div className="applied-status px-5 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center space-x-1.5">
                    <Check className="w-4 h-4" />
                    <span>Already Applied</span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      const j = activeJob;
                      setActiveJob(null);
                      handleStartApply(j);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/30 flex items-center space-x-2"
                  >
                    <span>Proceed to Apply</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* QUICK APPLY MODAL */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full shadow-2xl p-6 sm:p-7 space-y-5">
            
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Fast-Track Application</span>
                <h3 className="text-lg font-bold text-white mt-0.5">{applyingJob.title}</h3>
                <p className="text-xs text-slate-400">{applyingJob.company} • {applyingJob.location}</p>
              </div>
              <button
                onClick={() => setApplyingJob(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">Application Submitted!</h4>
                <p className="text-xs text-slate-400">
                  Your profile and resume were forwarded to {applyingJob.company}. You can track this in your "My Applications" tab.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-4 text-xs">
                {applyError && (
                  <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs">
                    {applyError}
                  </div>
                )}

                {currentUser && (
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center space-x-2 text-emerald-400 text-[11px]">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Auto-filled from your signed-in profile ({currentUser.college}, {currentUser.gradYear} batch)</span>
                  </div>
                )}

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g. Alex Sharma"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="alex@gmail.com"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">GitHub / Portfolio URL</label>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://github.com/yourhandle"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Attached Resume</label>
                  <div className="flex items-center space-x-3 p-2.5 rounded-lg bg-slate-800 border border-slate-700">
                    <FileText className="w-5 h-5 text-indigo-400 shrink-0" />
                    <div className="flex-1 truncate">
                      <span className="text-slate-200 font-medium truncate block">{resumeFileName}</span>
                      <span className="text-[10px] text-slate-400">PDF • Verified Candidate Resume</span>
                    </div>
                    <label className="cursor-pointer text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 underline">
                      Change
                      <input 
                        type="file" 
                        accept=".pdf,.docx" 
                        className="hidden" 
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            setResumeFileName(e.target.files[0].name);
                          }
                        }} 
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setApplyingJob(null)}
                    className="px-4 py-2 rounded-lg text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center space-x-2 transition-all shadow-md shadow-indigo-600/30 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Application...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Application</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* POST A JOB MODAL (Recruiter Only) */}
      {showPostJobModal && isRecruiter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Post a Job Opening</h3>
                <p className="text-xs text-slate-400">Add an opening to test recruiter and applicant workflows</p>
              </div>
              <button onClick={() => setShowPostJobModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Backend Engineer"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Stripe, Uber"
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Location</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Compensation / CTC</label>
                  <input
                    type="text"
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Experience Level</label>
                  <select
                    value={newExp}
                    onChange={(e) => setNewExp(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  >
                    <option value="Freshers (0-1 yr)">Freshers (0-1 yr)</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Required Skills (Comma separated)</label>
                <input
                  type="text"
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Brief Description</label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Summarize the core impact of this role..."
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowPostJobModal(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
                >
                  Publish Opening
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
