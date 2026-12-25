import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NavTab } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  setActiveTab: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-slate-950 text-slate-400 text-xs py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2.5">
              <BrandLogo size="sm" />
              <div>
                <span className="font-bold text-white text-base block leading-tight">CodeToCareer</span>
                <span className="text-[10px] text-indigo-400 font-medium block">From coding practice to employment</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              The unified portal for campus placements & software engineering careers. Curated job drives, SDE sheets, core CS notes, and interview frameworks.
            </p>
          </div>

          {/* Quick Links: Jobs & Prep */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Placement Modules</h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <button onClick={() => setActiveTab('jobs')} className="hover:text-indigo-400 transition-colors">
                  Job Portal & Active Drives
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dsa')} className="hover:text-indigo-400 transition-colors">
                  Topic-Wise DSA Sheet (C++, Java, Python, JS)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('aptitude')} className="hover:text-indigo-400 transition-colors">
                  Quantitative & Logical Aptitude Quizzes
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('technical')} className="hover:text-indigo-400 transition-colors">
                  Core CS (OS, DBMS, CN, System Design)
                </button>
              </li>
            </ul>
          </div>

          {/* Hiring Guides */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Company Guides</h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <button onClick={() => setActiveTab('companies')} className="hover:text-indigo-400 transition-colors">
                  Google & FAANG Hiring Processes
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('companies')} className="hover:text-indigo-400 transition-colors">
                  TCS NQT (Prime, Digital, Ninja)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('companies')} className="hover:text-indigo-400 transition-colors">
                  Infosys (HackWithInfy / SP / DSE)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('hr')} className="hover:text-indigo-400 transition-colors">
                  The S.T.A.R. Behavioral Framework
                </button>
              </li>
            </ul>
          </div>

          {/* Application Tracker */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Career Hub</h4>
            <p className="text-[11px] text-slate-400">
              Save your bookmarked problems and track live interview rounds seamlessly powered by Node.js, Express, and MongoDB.
            </p>
            <button
              onClick={() => setActiveTab('tracker')}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold text-[11px] hover:bg-indigo-600/30"
            >
              <span>View My Applications</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500">
          <div>© 2026 CodeToCareer — From coding practice to employment. All placement materials curated for engineering graduates.</div>
          <div className="mt-2 sm:mt-0 flex items-center space-x-1">
            <span>Built with precision for ambitious engineers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
