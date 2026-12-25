import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Briefcase, 
  Code2, 
  BrainCircuit, 
  Building2, 
  Users, 
  PlusCircle, 
  Trash2, 
  RotateCcw, 
  Sparkles, 
  Check, 
  X,
  FileText,
  Layers,
  ChevronRight
} from 'lucide-react';
import { 
  Job, 
  DSATopic, 
  DSAProblem, 
  AptitudeQuestion, 
  CompanyProcess, 
  JobApplication, 
  UserProfile,
  Difficulty
} from '../types';

interface AdminPanelProps {
  jobs: Job[];
  onAddJob: (job: Job) => void;
  onDeleteJob: (jobId: string) => void;
  dsaTopics: DSATopic[];
  onAddDsaProblem: (topicId: string, problem: DSAProblem) => void;
  onDeleteDsaProblem: (problemId: string) => void;
  aptitudeQuestions: AptitudeQuestion[];
  onAddAptitudeQuestion: (q: AptitudeQuestion) => void;
  onDeleteAptitudeQuestion: (id: string) => void;
  companies: CompanyProcess[];
  onAddCompany: (comp: CompanyProcess) => void;
  onDeleteCompany: (id: string) => void;
  applications: JobApplication[];
  onUpdateAppStatus: (appId: string, newStatus: JobApplication['status']) => void;
  registeredUsers: UserProfile[];
  recruiterCompany?: string;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  jobs,
  onAddJob,
  onDeleteJob,
  dsaTopics,
  onAddDsaProblem,
  onDeleteDsaProblem,
  aptitudeQuestions,
  onAddAptitudeQuestion,
  onDeleteAptitudeQuestion,
  companies,
  onAddCompany,
  onDeleteCompany,
  applications,
  onUpdateAppStatus,
  registeredUsers,
  recruiterCompany
}) => {
  const [adminTab, setAdminTab] = useState<'jobs' | 'dsa' | 'aptitude' | 'companies' | 'candidates'>('jobs');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // JOB FORM STATE
  const [jobTitle, setJobTitle] = useState('');
  const [jobCompany, setJobCompany] = useState(recruiterCompany || '');
  const [jobLogo, setJobLogo] = useState('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop');
  const [jobLocation, setJobLocation] = useState('Bengaluru / Remote');
  const [jobType, setJobType] = useState<Job['type']>('Full-time');
  const [jobExp, setJobExp] = useState<Job['experience']>('Freshers (0-1 yr)');
  const [jobSalary, setJobSalary] = useState('₹18 - 28 LPA');
  const [jobCategory, setJobCategory] = useState<Job['category']>('Software Engineering');
  const [jobSkills, setJobSkills] = useState('React, TypeScript, Node.js, DSA');
  const [jobDescription, setJobDescription] = useState('Exciting software engineering role building scalable systems.');

  useEffect(() => {
    if (recruiterCompany) {
      setJobCompany(prev => prev || recruiterCompany);
      setCompName(prev => prev || recruiterCompany);
    }
  }, [recruiterCompany]);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle || !jobCompany) return;

    const newJob: Job = {
      id: `job-${Date.now()}`,
      title: jobTitle,
      company: jobCompany,
      companyLogo: jobLogo,
      location: jobLocation,
      type: jobType,
      experience: jobExp,
      salary: jobSalary,
      skills: jobSkills.split(',').map(s => s.trim()).filter(Boolean),
      postedDate: 'Just now',
      deadline: 'In 3 weeks',
      category: jobCategory,
      openings: 3,
      featured: true,
      description: jobDescription,
      responsibilities: ['Develop clean modular code', 'Conduct code reviews', 'Collaborate with product designers'],
      requirements: ['Strong foundations in DSA', 'Experience in modern tech stack', 'Solid communication skills'],
      benefits: ['Top medical insurance', 'Home office allowance', 'Learning stipend']
    };

    onAddJob(newJob);
    showSuccess(`Job opening "${jobTitle}" at ${jobCompany} saved to MongoDB!`);
    setJobTitle('');
    setJobCompany(recruiterCompany || '');
  };

  // DSA PROBLEM FORM STATE
  const [dsaTopicId, setDsaTopicId] = useState<string>(dsaTopics[0]?.id || 'arrays-hashing');
  const [dsaTitle, setDsaTitle] = useState('');
  const [dsaDifficulty, setDsaDifficulty] = useState<Difficulty>('Medium');
  const [dsaCompanies, setDsaCompanies] = useState('Google, Amazon, Microsoft');
  const [dsaLeetcode, setDsaLeetcode] = useState('https://leetcode.com/problems/');
  const [dsaDesc, setDsaDesc] = useState('');
  const [dsaExplanation, setDsaExplanation] = useState('Use two pointers or hash map approach.');
  const [dsaTime, setDsaTime] = useState('O(N)');
  const [dsaSpace, setDsaSpace] = useState('O(1)');
  const [dsaCpp, setDsaCpp] = useState('// Solution in C++\nint solve() { return 0; }');
  const [dsaJava, setDsaJava] = useState('// Solution in Java\npublic int solve() { return 0; }');
  const [dsaPython, setDsaPython] = useState('# Solution in Python\ndef solve(): return 0');
  const [dsaJs, setDsaJs] = useState('// Solution in JS\nfunction solve() { return 0; }');

  const handleCreateDsaProblem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dsaTitle || !dsaTopicId) return;

    const newProb: DSAProblem = {
      id: `prob-${Date.now()}`,
      title: dsaTitle,
      difficulty: dsaDifficulty,
      topicId: dsaTopicId,
      companies: dsaCompanies.split(',').map(s => s.trim()).filter(Boolean),
      leetCodeUrl: dsaLeetcode,
      description: dsaDesc || 'Given an input array/matrix, return the optimal answer satisfying constraints.',
      explanation: dsaExplanation,
      timeComplexity: dsaTime,
      spaceComplexity: dsaSpace,
      solutions: {
        cpp: dsaCpp,
        java: dsaJava,
        python: dsaPython,
        javascript: dsaJs
      }
    };

    onAddDsaProblem(dsaTopicId, newProb);
    showSuccess(`DSA Problem "${dsaTitle}" added to sheet!`);
    setDsaTitle('');
    setDsaDesc('');
  };

  // APTITUDE QUESTION FORM STATE
  const [aptCategory, setAptCategory] = useState<AptitudeQuestion['category']>('Quantitative');
  const [aptTopic, setAptTopic] = useState('Time & Work');
  const [aptDifficulty, setAptDifficulty] = useState<Difficulty>('Medium');
  const [aptQuestionText, setAptQuestionText] = useState('');
  const [aptOptA, setAptOptA] = useState('');
  const [aptOptB, setAptOptB] = useState('');
  const [aptOptC, setAptOptC] = useState('');
  const [aptOptD, setAptOptD] = useState('');
  const [aptCorrectIdx, setAptCorrectIdx] = useState<number>(0);
  const [aptExplanation, setAptExplanation] = useState('');

  const handleCreateAptQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aptQuestionText || !aptOptA || !aptOptB) return;

    const newQ: AptitudeQuestion = {
      id: `apt-${Date.now()}`,
      category: aptCategory,
      topic: aptTopic,
      difficulty: aptDifficulty,
      question: aptQuestionText,
      options: [aptOptA, aptOptB, aptOptC || 'None', aptOptD || 'Cannot be determined'],
      answerIndex: aptCorrectIdx,
      explanation: aptExplanation || 'Apply standard formula and simplify equation.'
    };

    onAddAptitudeQuestion(newQ);
    showSuccess(`Aptitude question added to question bank!`);
    setAptQuestionText('');
    setAptOptA('');
    setAptOptB('');
    setAptOptC('');
    setAptOptD('');
    setAptExplanation('');
  };

  // COMPANY HIRING PROCESS FORM STATE
  const [compName, setCompName] = useState('');
  const [compLogo, setCompLogo] = useState('https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&h=100&fit=crop');
  const [compTier, setCompTier] = useState<CompanyProcess['tier']>('Product Giants (FAANG+)');
  const [compPackage, setCompPackage] = useState('₹22 - 35 LPA');
  const [compHq, setCompHq] = useState('Bengaluru / Hyderabad');
  const [compRoles, setCompRoles] = useState('SDE-1, Software Engineer');
  const [compCgpa, setCompCgpa] = useState('7.0+ CGPA');
  const [compBacklogs, setCompBacklogs] = useState('Zero active backlogs');
  const [compDsa, setCompDsa] = useState('Two Sum, Number of Islands, Coin Change');
  const [compTips, setCompTips] = useState('Focus on clean modular code and continuous communication during technical rounds.');

  const handleCreateCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compName) return;

    const newComp: CompanyProcess = {
      id: `comp-${Date.now()}`,
      name: compName,
      logo: compLogo,
      tier: compTier,
      headquarters: compHq,
      averagePackage: compPackage,
      rolesHired: compRoles.split(',').map(s => s.trim()).filter(Boolean),
      eligibility: {
        cgpa: compCgpa,
        backlogs: compBacklogs,
        eligibleBranches: ['CS', 'IT', 'ECE', 'All Engineering branches with strong coding skills'],
        gapYears: 'Up to 2 years education gap allowed'
      },
      examPattern: [
        {
          roundName: 'Online Coding Challenge',
          duration: '90 mins',
          questionsCount: '2-3 Algorithmic problems',
          description: 'HackerRank/Codility screening testing arrays, trees, and dynamic programming.',
          markingScheme: 'Automated test suite evaluation.'
        }
      ],
      rounds: [
        {
          roundNumber: 1,
          title: 'Online Coding Assessment',
          type: 'Online Assessment',
          description: 'Algorithmic problem solving and cognitive analysis.',
          keyAreas: ['Arrays', 'Strings', 'Complexity']
        },
        {
          roundNumber: 2,
          title: 'Technical Interview',
          type: 'Technical Round',
          description: 'Live coding session and deep dive into data structures and OS/DBMS.',
          keyAreas: ['DSA', 'OOPs', 'SQL']
        }
      ],
      frequentlyAskedDSA: compDsa.split(',').map(s => s.trim()).filter(Boolean),
      interviewTips: [compTips],
      cultureNotes: 'High engineering standards, innovation, and psychological safety.'
    };

    onAddCompany(newComp);
    showSuccess(`Company guide for ${compName} saved!`);
    setCompName(recruiterCompany || '');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{recruiterCompany ? `${recruiterCompany} • Recruiter Command Center` : 'Administrator & Recruiter Command Center'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Portal CMS & Content Management
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Manage only your own company job postings, company hiring blueprints, applicants, and uploaded assessments stored in MongoDB.
            </p>
          </div>
        </div>
      </div>

      {/* Success Notification Alert */}
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Admin Subtabs Bar */}
      <div className="flex space-x-1.5 overflow-x-auto pb-1 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800">
        {[
          { id: 'jobs', label: `Jobs Manager (${jobs.length})`, icon: <Briefcase className="w-4 h-4" /> },
          { id: 'dsa', label: `DSA Problems (${dsaTopics.reduce((a, b) => a + b.problems.length, 0)})`, icon: <Code2 className="w-4 h-4" /> },
          { id: 'aptitude', label: `Aptitude Bank (${aptitudeQuestions.length})`, icon: <BrainCircuit className="w-4 h-4" /> },
          { id: 'companies', label: `Company Guides (${companies.length})`, icon: <Building2 className="w-4 h-4" /> },
          { id: 'candidates', label: `Candidates & Apps (${registeredUsers.length}/${applications.length})`, icon: <Users className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setAdminTab(tab.id as any)}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              adminTab === tab.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: JOBS MANAGEMENT */}
      {adminTab === 'jobs' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Job Form */}
          <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>Post New Job Opening</span>
            </h3>

            <form onSubmit={handleCreateJob} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SDE 1 - Backend"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Stripe"
                    value={jobCompany}
                    onChange={(e) => setJobCompany(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Location</label>
                  <input
                    type="text"
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Salary / CTC</label>
                  <input
                    type="text"
                    value={jobSalary}
                    onChange={(e) => setJobSalary(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Experience</label>
                  <select
                    value={jobExp}
                    onChange={(e) => setJobExp(e.target.value as any)}
                    className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  >
                    <option value="Freshers (0-1 yr)">Freshers (0-1 yr)</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Domain</label>
                  <select
                    value={jobCategory}
                    onChange={(e) => setJobCategory(e.target.value as any)}
                    className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Full Stack">Full Stack</option>
                    <option value="AI / ML">AI / ML</option>
                    <option value="Cloud / DevOps">Cloud / DevOps</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Type</label>
                  <select
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value as any)}
                    className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Required Skills (Comma separated)</label>
                <input
                  type="text"
                  value={jobSkills}
                  onChange={(e) => setJobSkills(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/30"
              >
                Publish Job
              </button>
            </form>
          </div>

          {/* Active Jobs Table */}
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base">Active Job Postings ({jobs.length})</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="py-2.5 px-3">Role</th>
                    <th className="py-2.5 px-3">Company</th>
                    <th className="py-2.5 px-3">Package</th>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {jobs.map((j) => (
                    <tr key={j.id} className="hover:bg-slate-800/40">
                      <td className="py-2.5 px-3 font-semibold text-white">{j.title}</td>
                      <td className="py-2.5 px-3 text-slate-300">{j.company}</td>
                      <td className="py-2.5 px-3 text-emerald-400 font-mono">{j.salary}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                          {j.type}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => onDeleteJob(j.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                          title="Delete Job"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DSA PROBLEMS MANAGEMENT */}
      {adminTab === 'dsa' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Problem Form */}
          <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>Add Custom DSA Problem</span>
            </h3>

            <form onSubmit={handleCreateDsaProblem} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Target Topic *</label>
                <select
                  value={dsaTopicId}
                  onChange={(e) => setDsaTopicId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                >
                  {dsaTopics.map(t => (
                    <option key={t.id} value={t.id}>{t.title}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Problem Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Subarray Sum Equals K"
                    value={dsaTitle}
                    onChange={(e) => setDsaTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Difficulty</label>
                  <select
                    value={dsaDifficulty}
                    onChange={(e) => setDsaDifficulty(e.target.value as any)}
                    className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Company Tags (Comma separated)</label>
                <input
                  type="text"
                  value={dsaCompanies}
                  onChange={(e) => setDsaCompanies(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Time Complexity</label>
                  <input
                    type="text"
                    value={dsaTime}
                    onChange={(e) => setDsaTime(e.target.value)}
                    placeholder="O(N)"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Space Complexity</label>
                  <input
                    type="text"
                    value={dsaSpace}
                    onChange={(e) => setDsaSpace(e.target.value)}
                    placeholder="O(1)"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Problem Statement</label>
                <textarea
                  rows={2}
                  value={dsaDesc}
                  onChange={(e) => setDsaDesc(e.target.value)}
                  placeholder="State the inputs, constraints, and return requirement..."
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">C++ Code Solution</label>
                <textarea
                  rows={3}
                  value={dsaCpp}
                  onChange={(e) => setDsaCpp(e.target.value)}
                  className="w-full p-2 bg-slate-950 font-mono border border-slate-700 rounded-lg text-slate-200 text-[11px]"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Python Code Solution</label>
                <textarea
                  rows={3}
                  value={dsaPython}
                  onChange={(e) => setDsaPython(e.target.value)}
                  className="w-full p-2 bg-slate-950 font-mono border border-slate-700 rounded-lg text-slate-200 text-[11px]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/30"
              >
                Upload Problem
              </button>
            </form>
          </div>

          {/* Current Problems List */}
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base">Current DSA Curations</h3>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
              {dsaTopics.map(t => (
                <div key={t.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-400 text-sm">{t.title}</span>
                    <span className="text-[11px] font-mono text-slate-500">{t.problems.length} problems</span>
                  </div>
                  <div className="divide-y divide-slate-850">
                    {t.problems.map(p => (
                      <div key={p.id} className="py-2 flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                          <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                            p.difficulty === 'Easy' ? 'text-emerald-400' : p.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                          }`}>
                            {p.difficulty}
                          </span>
                          <span className="text-white font-medium">{p.title}</span>
                        </div>
                        <button
                          onClick={() => onDeleteDsaProblem(p.id)}
                          className="text-slate-500 hover:text-rose-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: APTITUDE QUESTION BANK */}
      {adminTab === 'aptitude' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Aptitude Question Form */}
          <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>Add Aptitude Question</span>
            </h3>

            <form onSubmit={handleCreateAptQuestion} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category</label>
                  <select
                    value={aptCategory}
                    onChange={(e) => setAptCategory(e.target.value as any)}
                    className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  >
                    <option value="Quantitative">Quantitative</option>
                    <option value="Logical Reasoning">Logical Reasoning</option>
                    <option value="Verbal Ability">Verbal Ability</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Difficulty</label>
                  <select
                    value={aptDifficulty}
                    onChange={(e) => setAptDifficulty(e.target.value as any)}
                    className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Topic Name</label>
                <input
                  type="text"
                  required
                  value={aptTopic}
                  onChange={(e) => setAptTopic(e.target.value)}
                  placeholder="e.g. Profit & Loss"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Question Text *</label>
                <textarea
                  rows={2}
                  required
                  value={aptQuestionText}
                  onChange={(e) => setAptQuestionText(e.target.value)}
                  placeholder="Enter full question..."
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-300 font-semibold">Options & Correct Answer</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Option A"
                    value={aptOptA}
                    onChange={(e) => setAptOptA(e.target.value)}
                    className="px-2 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Option B"
                    value={aptOptB}
                    onChange={(e) => setAptOptB(e.target.value)}
                    className="px-2 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                  <input
                    type="text"
                    placeholder="Option C"
                    value={aptOptC}
                    onChange={(e) => setAptOptC(e.target.value)}
                    className="px-2 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                  <input
                    type="text"
                    placeholder="Option D"
                    value={aptOptD}
                    onChange={(e) => setAptOptD(e.target.value)}
                    className="px-2 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
                <div className="pt-1 flex items-center space-x-2">
                  <span className="text-slate-400">Correct Option:</span>
                  {[0, 1, 2, 3].map(i => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => setAptCorrectIdx(i)}
                      className={`px-2 py-0.5 rounded font-mono font-bold ${
                        aptCorrectIdx === i ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Step-by-Step Explanation</label>
                <textarea
                  rows={2}
                  value={aptExplanation}
                  onChange={(e) => setAptExplanation(e.target.value)}
                  placeholder="Show working out and shortcuts..."
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/30"
              >
                Add Question
              </button>
            </form>
          </div>

          {/* Current Question Bank */}
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base">Question Bank ({aptitudeQuestions.length})</h3>
            <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
              {aptitudeQuestions.map((q) => (
                <div key={q.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400">
                        {q.category} • {q.topic}
                      </span>
                      <p className="font-semibold text-white mt-1">{q.question}</p>
                    </div>
                    <button
                      onClick={() => onDeleteAptitudeQuestion(q.id)}
                      className="text-slate-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-400">
                    {q.options.map((opt, i) => (
                      <span key={i} className={i === q.answerIndex ? 'text-emerald-400 font-bold' : ''}>
                        {String.fromCharCode(65 + i)}. {opt}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: COMPANY HIRING GUIDES */}
      {adminTab === 'companies' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>Add Company Hiring Process</span>
            </h3>

            <form onSubmit={handleCreateCompany} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Adobe, Uber, Netflix"
                  value={compName}
                  onChange={(e) => setCompName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Tier</label>
                  <select
                    value={compTier}
                    onChange={(e) => setCompTier(e.target.value as any)}
                    className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  >
                    <option value="Product Giants (FAANG+)">Product Giants (FAANG+)</option>
                    <option value="IT & Consulting Services">IT & Consulting Services</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Average CTC</label>
                  <input
                    type="text"
                    value={compPackage}
                    onChange={(e) => setCompPackage(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Cutoffs (CGPA & Backlogs)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={compCgpa}
                    onChange={(e) => setCompCgpa(e.target.value)}
                    placeholder="7.0+ CGPA"
                    className="px-2 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                  <input
                    type="text"
                    value={compBacklogs}
                    onChange={(e) => setCompBacklogs(e.target.value)}
                    placeholder="No backlogs"
                    className="px-2 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Frequently Asked DSA (Comma separated)</label>
                <input
                  type="text"
                  value={compDsa}
                  onChange={(e) => setCompDsa(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Interview Tips</label>
                <textarea
                  rows={2}
                  value={compTips}
                  onChange={(e) => setCompTips(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/30"
              >
                Save Company Guide
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base">Listed Companies ({companies.length})</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {companies.map(c => (
                <div key={c.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={c.logo} alt={c.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-bold text-white text-xs">{c.name}</h4>
                      <span className="text-[10px] text-emerald-400 font-medium">{c.averagePackage}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteCompany(c.id)}
                    className="p-1 text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: CANDIDATES & APPLICATIONS OVERVIEW */}
      {adminTab === 'candidates' && (
        <div className="space-y-6">
          
          {/* Registered Student Profiles */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <Users className="w-5 h-5 text-indigo-400" />
              <span>Your Company Candidates ({registeredUsers.length} Registered Applicants)</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="py-2.5 px-3">Candidate</th>
                    <th className="py-2.5 px-3">College & Degree</th>
                    <th className="py-2.5 px-3">Batch & CGPA</th>
                    <th className="py-2.5 px-3">Skills</th>
                    <th className="py-2.5 px-3">Role Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {registeredUsers.map(user => (
                    <tr key={user.id} className="hover:bg-slate-800/40">
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-white">{user.name}</div>
                        <div className="text-[11px] text-slate-400">{user.email}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="text-slate-200">{user.college}</div>
                        <div className="text-[10px] text-slate-400">{user.degree} ({user.branch})</div>
                      </td>
                      <td className="py-2.5 px-3 font-mono">
                        <span className="text-emerald-400 font-bold">{user.gradYear}</span>
                        <span className="text-slate-400 block text-[11px]">{user.cgpa} CGPA</span>
                      </td>
                      <td className="py-2.5 px-3 max-w-xs">
                        <div className="flex flex-wrap gap-1">
                          {user.skills.slice(0, 3).map(s => (
                            <span key={s} className="px-1.5 py-0.2 rounded bg-slate-800 text-[10px]">
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          user.role === 'admin' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Submitted Applications Live Monitor */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <FileText className="w-5 h-5 text-emerald-400" />
              <span>Live Recruiter Application Pipeline ({applications.length} Submissions)</span>
            </h3>

            {applications.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">No applications received yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-800">
                    <tr>
                      <th className="py-2.5 px-3">Candidate</th>
                      <th className="py-2.5 px-3">Job Applied</th>
                      <th className="py-2.5 px-3">Company</th>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Update Decision</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {applications.map(app => (
                      <tr key={app.id} className="hover:bg-slate-800/40">
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-white">{app.applicantName}</div>
                          <div className="text-[11px] text-slate-400">{app.email}</div>
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-200">{app.jobTitle}</td>
                        <td className="py-2.5 px-3 text-indigo-300">{app.company}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-400">{app.appliedDate}</td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            app.status === 'Offer' ? 'bg-emerald-500/20 text-emerald-400' :
                            app.status === 'Interview Round' ? 'bg-indigo-500/20 text-indigo-400' :
                            app.status === 'Reviewing' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-300'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <select
                            value={app.status}
                            onChange={(e) => onUpdateAppStatus(app.id, e.target.value as any)}
                            className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200"
                          >
                            <option value="Applied">Applied</option>
                            <option value="Reviewing">Reviewing</option>
                            <option value="Interview Round">Interview Round</option>
                            <option value="Offer">Offer</option>
                            <option value="Archived">Archived</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
