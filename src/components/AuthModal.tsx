import React, { useState } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Lock, 
  GraduationCap, 
  Building2, 
  Sparkles, 
  Briefcase, 
  Phone, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { UserProfile } from '../types';
import { authAPI } from '../services/api';
import { BrandLogo } from './BrandLogo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  onRegister: (user: UserProfile) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onRegister,
  onLogout
}) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [isLoading, setIsLoading] = useState(false);

  // Sign in state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Sign up state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'candidate' | 'admin'>('candidate');
  const [college, setCollege] = useState('');
  const [degree, setDegree] = useState('B.Tech');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [gradYear, setGradYear] = useState('2026');
  const [cgpa, setCgpa] = useState('8.5');
  const [phone, setPhone] = useState('');
  const [skills, setSkills] = useState('C++, Python, React, SQL, DSA');
  const [targetRoles, setTargetRoles] = useState('SDE-1, Full Stack Developer');
  const [resumeName, setResumeName] = useState('My_Resume_2026.pdf');
  const [portfolioUrl, setPortfolioUrl] = useState('');

  if (!isOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!loginEmail.trim() || !loginPassword) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    try {
      const { token, user } = await authAPI.login({
        email: loginEmail.trim().toLowerCase(),
        password: loginPassword
      });
      localStorage.setItem('cf_token', token);
      onLogin(user);
      setLoginPassword('');
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid email or password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim() || !email.trim() || !password) {
      setErrorMsg('Please fill in Name, Email, and Password.');
      return;
    }
    if (role === 'admin' && !college.trim()) {
      setErrorMsg('Please enter your Company / Organization Name.');
      return;
    }

    setIsLoading(true);
    try {
      const { token, user } = await authAPI.register({
        name: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
        college: role === 'admin' ? college.trim() : (college.trim() || 'Engineering University'),
        company: role === 'admin' ? college.trim() : '',
        gradYear: role === 'admin' ? 'Recruiter' : gradYear,
        degree: role === 'admin' ? 'HR / Management' : degree,
        branch: role === 'admin' ? 'Technical Recruitment' : branch,
        cgpa: cgpa || '8.0',
        targetRoles: targetRoles.split(',').map(s => s.trim()).filter(Boolean),
        skills: skills.split(',').map(s => s.trim()).filter(Boolean),
        phone: phone || '',
        resumeName,
        portfolioUrl: portfolioUrl || ''
      });
      localStorage.setItem('cf_token', token);
      onRegister(user);
      setPassword('');
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-5">
        
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BrandLogo size="md" />
            <div>
              <h3 className="text-xl font-bold text-white">
                {currentUser 
                  ? `${currentUser.role === 'admin' ? 'Recruiter' : 'Student'} Profile` 
                  : authMode === 'signup' 
                  ? 'Join CodeToCareer' 
                  : 'Sign In to CodeToCareer'}
              </h3>
              <p className="text-xs text-slate-400">
                {currentUser 
                  ? `Logged in as ${currentUser.name} (${currentUser.role === 'admin' ? currentUser.company || currentUser.college : 'Student Mode'})`
                  : 'CodeToCareer — From coding practice to employment'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ALREADY LOGGED IN VIEW */}
        {currentUser ? (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center space-x-4">
              <img
                src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop'}
                alt={currentUser.name}
                className="w-14 h-14 rounded-2xl object-cover border border-indigo-500/40"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-white text-base">{currentUser.name}</h4>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    currentUser.role === 'admin' 
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  }`}>
                    {currentUser.role === 'admin' ? 'Verified Recruiter' : 'Student / Candidate'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{currentUser.email}</p>
                <p className="text-xs text-indigo-400 font-medium mt-0.5">
                  {currentUser.role === 'admin' ? `Company: ${currentUser.company || currentUser.college}` : currentUser.college}
                </p>
              </div>
            </div>

            {/* Role Permission Notice */}
            <div className={`p-3.5 rounded-xl border text-xs flex items-start space-x-2.5 ${
              currentUser.role === 'admin'
                ? 'bg-amber-950/20 border-amber-500/30 text-amber-200'
                : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
            }`}>
              {currentUser.role === 'admin' ? (
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <GraduationCap className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="font-bold block">
                  {currentUser.role === 'admin' ? 'Recruiter Privileges Active' : 'Student Placement Mode Active'}
                </span>
                <span className="text-[11px] opacity-90">
                  {currentUser.role === 'admin' 
                    ? `You manage jobs, company guides, and applicants exclusively for ${currentUser.company || currentUser.college}.`
                    : 'You have full access to the Job Portal, DSA Sheets, Aptitude, Core CS Notes, and HR frameworks.'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Degree & Branch</span>
                <span className="font-semibold text-slate-200">{currentUser.degree} ({currentUser.branch})</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Batch / Role</span>
                <span className="font-semibold text-emerald-400">{currentUser.gradYear}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 block">Academic CGPA</span>
                <span className="font-semibold text-indigo-400">{currentUser.cgpa} / 10.0</span>
              </div>
            </div>

            {currentUser.skills?.length > 0 && (
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">Proficient Skills</span>
                <div className="flex flex-wrap gap-1.5">
                  {currentUser.skills.map(s => (
                    <span key={s} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => {
                  onLogout();
                  setAuthMode('signin');
                }}
                className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-xl text-xs font-bold transition-all"
              >
                Log Out
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* AUTH FORM (SIGN IN / SIGN UP) */
          <div className="space-y-4">
            
            {/* Mode Switcher */}
            <div className="flex rounded-xl bg-slate-800/80 p-1 border border-slate-700">
              <button
                type="button"
                onClick={() => { setAuthMode('signin'); setErrorMsg(''); }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  authMode === 'signin'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  authMode === 'signup'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300">
                {errorMsg}
              </div>
            )}

            {/* SIGN IN FORM */}
            {authMode === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Enter your registered email"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/30 transition-all flex items-center justify-center space-x-1"
                >
                  <span>{isLoading ? 'Signing In...' : 'Sign In & Open Dashboard'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              /* SIGN UP FORM */
              <form onSubmit={handleSignUp} className="space-y-3 text-xs">
                
                {/* Role Selection with Clear Visual Explanation */}
                <div>
                  <label className="block text-slate-300 font-bold mb-1">I am registering as *</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRole('candidate')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        role === 'candidate'
                          ? 'bg-emerald-950/40 border-emerald-500 text-emerald-200 shadow-sm'
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="font-bold text-white text-xs flex items-center space-x-1">
                        <span>🎓 Student</span>
                      </div>
                      <span className="text-[10px] block mt-1 opacity-80">
                        Access Job Portal, DSA, Aptitude & Interviews
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole('admin')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        role === 'admin'
                          ? 'bg-amber-950/40 border-amber-500 text-amber-200 shadow-sm'
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="font-bold text-white text-xs flex items-center space-x-1">
                        <span>🏢 Recruiter</span>
                      </div>
                      <span className="text-[10px] block mt-1 opacity-80">
                        Manage your own company jobs & applicant pipeline
                      </span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={role === 'admin' ? "e.g. Priya HR Lead" : "e.g. Soumya Sharma"}
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === 'admin' ? "recruiter@company.com" : "student@university.edu"}
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Password *</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                    />
                  </div>
                </div>

                {role === 'candidate' ? (
                  <>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">College / University Name</label>
                      <input
                        type="text"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="e.g. National Institute of Technology, Delhi"
                        className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">Degree</label>
                        <select
                          value={degree}
                          onChange={(e) => setDegree(e.target.value)}
                          className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                        >
                          <option value="B.Tech">B.Tech</option>
                          <option value="B.E.">B.E.</option>
                          <option value="M.Tech">M.Tech</option>
                          <option value="MCA">MCA</option>
                          <option value="BCA">BCA</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">Passout Year</label>
                        <select
                          value={gradYear}
                          onChange={(e) => setGradYear(e.target.value)}
                          className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                        >
                          <option value="2026">2026</option>
                          <option value="2025">2025</option>
                          <option value="2027">2027</option>
                          <option value="2024">2024</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">CGPA / %</label>
                        <input
                          type="text"
                          value={cgpa}
                          onChange={(e) => setCgpa(e.target.value)}
                          placeholder="e.g. 8.6"
                          className="w-full px-2 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Branch / Specialization</label>
                      <input
                        type="text"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        placeholder="Computer Science, IT, ECE"
                        className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">Key Technical Skills</label>
                      <input
                        type="text"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        placeholder="Java, Python, C++, React, SQL, DSA"
                        className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                      />
                    </div>
                  </>
                ) : (
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Company / Organization Name *</label>
                    <input
                      type="text"
                      required
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                      placeholder="e.g. Google, Microsoft, TCS, Acme Corp"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
                    />
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-2.5 font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center space-x-1 text-white disabled:opacity-60 ${
                      role === 'admin'
                        ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-600/30'
                        : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
                    }`}
                  >
                    <span>
                      {isLoading
                        ? 'Creating Account...'
                        : role === 'admin' 
                        ? 'Register as Recruiter & Open Admin Panel' 
                        : 'Register as Student & Open Job Portal'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
