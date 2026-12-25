import React from 'react';
import { 
  Briefcase, 
  Code2, 
  BrainCircuit, 
  Cpu, 
  Building2, 
  Users, 
  BookmarkCheck,
  CheckCircle2,
  ShieldCheck,
  User,
  LogIn,
  Sun,
  Moon
} from 'lucide-react';
import { NavTab, UserProfile } from '../types';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  solvedDsaCount: number;
  totalDsaCount: number;
  appliedCount: number;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  solvedDsaCount,
  totalDsaCount,
  appliedCount,
  currentUser,
  onOpenAuth
}) => {
  const { theme, toggleTheme } = useTheme();
  // Distinguish between student vs recruiter navigation
  const isRecruiter = currentUser?.role === 'admin';

  const baseNavItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'jobs', label: 'Job Portal', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'dsa', label: 'DSA Sheet', icon: <Code2 className="w-4 h-4" />, badge: `${solvedDsaCount}/${totalDsaCount}` },
    { id: 'aptitude', label: 'Aptitude & Quizzes', icon: <BrainCircuit className="w-4 h-4" /> },
    { id: 'technical', label: 'Core Technical CS', icon: <Cpu className="w-4 h-4" /> },
    { id: 'companies', label: 'Company Guides', icon: <Building2 className="w-4 h-4" /> },
    { id: 'hr', label: 'HR Interview Prep', icon: <Users className="w-4 h-4" /> },
  ];

  // For recruiters: remove "My Applications" and add "Applicant Pipeline" + "Admin Panel"
  // For students: include "My Applications" only
  const navItems = isRecruiter 
    ? [
        ...baseNavItems,
        { 
          id: 'recruiter-candidates' as NavTab, 
          label: 'Applicant Pipeline', 
          icon: <Users className="w-4 h-4 text-amber-400" />,
          badge: appliedCount > 0 ? `${appliedCount}` : undefined
        },
        { 
          id: 'admin' as NavTab, 
          label: 'Admin Panel (CMS)', 
          icon: <ShieldCheck className="w-4 h-4 text-amber-400" />,
          badge: 'CMS'
        }
      ]
    : [
        ...baseNavItems,
        { 
          id: 'tracker' as NavTab, 
          label: 'My Applications', 
          icon: <BookmarkCheck className="w-4 h-4" />, 
          badge: appliedCount > 0 ? `${appliedCount}` : undefined 
        }
      ];

  const dsaProgressPct = Math.round((solvedDsaCount / (totalDsaCount || 1)) * 100);

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('jobs')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <BrandLogo size="md" className="group-hover:scale-105 transition-transform" />
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 via-slate-700 to-indigo-700 dark:from-white dark:via-slate-100 dark:to-indigo-200 bg-clip-text text-transparent">
                  CodeToCareer
                </span>
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                  isRecruiter 
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                }`}>
                  {isRecruiter ? 'Recruiter Mode' : 'Prep & Jobs'}
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block">From coding practice to employment</p>
            </div>
          </div>

          {/* User Profile Pill & Quick Progress */}
          <div className="flex items-center space-x-3">
            
            {/* Quick Progress Badge (Shown for students) */}
            {!isRecruiter && (
              <div className="hidden lg:flex items-center space-x-3 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-xs">
                <div className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="font-medium">DSA:</span>
                </div>
                <div className="w-20 bg-slate-300 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${dsaProgressPct}%` }}
                  />
                </div>
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">{dsaProgressPct}%</span>
              </div>
            )}

            {/* Recruiter Quick Switch Pill */}
            {isRecruiter && (
              <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-300 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                <span>Verified Recruiter</span>
              </div>
            )}

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all shadow-sm"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Auth Button */}
            {currentUser ? (
              <button
                onClick={onOpenAuth}
                className="flex items-center space-x-2.5 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 transition-colors shadow-sm"
              >
                <img
                  src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop'}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-lg object-cover border border-indigo-400/50"
                />
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight flex items-center space-x-1">
                    <span>{currentUser.name}</span>
                    <span className={`text-[9px] px-1 rounded font-extrabold uppercase ${
                      currentUser.role === 'admin' 
                        ? 'bg-amber-500/20 text-amber-400' 
                        : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {currentUser.role === 'admin' ? 'Recruiter' : 'Student'}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[120px]">{currentUser.company || currentUser.college}</div>
                </div>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In / Sign Up</span>
              </button>
            )}

          </div>

        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex space-x-1 overflow-x-auto pb-2 scrollbar-none border-t border-slate-200 dark:border-slate-800/60 pt-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? item.id === 'admin'
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                      : 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
                    isActive 
                      ? item.id === 'admin' ? 'bg-amber-800 text-amber-100' : 'bg-indigo-800 text-indigo-100'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

      </div>
    </header>
  );
};
