import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  GraduationCap, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  ExternalLink, 
  X, 
  Award, 
  DollarSign,
  AlertCircle,
  HelpCircle,
  ShieldCheck,
  Briefcase
} from 'lucide-react';
import { CompanyProcess } from '../types';

interface CompaniesHiringProps {
  companies: CompanyProcess[];
  onNavigateToDSA: () => void;
}

export const CompaniesHiring: React.FC<CompaniesHiringProps> = ({ companies, onNavigateToDSA }) => {
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [activeCompany, setActiveCompany] = useState<CompanyProcess | null>(null);

  const tiers = ['All', 'Product Giants (FAANG+)', 'IT & Consulting Services'];

  const filteredCompanies = companies.filter(comp => 
    selectedTier === 'All' || comp.tier === selectedTier
  );

  return (
    <div className="space-y-6">
      
      {/* Top Hero */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comprehensive Company Hiring Blueprints</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Company Exam Patterns & Hiring Process
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Exact round breakdowns, CGPA & backlog eligibility, exam duration, negative marking, and previous coding questions for Google, Microsoft, Amazon, TCS, Infosys, and more.
          </p>
        </div>
      </div>

      {/* Tier Filter Tabs */}
      <div className="flex items-center space-x-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Tier:</span>
        {tiers.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTier(t)}
            className={`filter-chip px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
              selectedTier === t
                ? 'filter-active bg-indigo-600 text-white shadow-md border-indigo-600'
                : 'filter-inactive bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border-slate-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Companies Grid */}
      {filteredCompanies.length === 0 ? (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-12 text-center space-y-3 shadow-lg">
          <Building2 className="w-10 h-10 text-slate-500 mx-auto" />
          <h3 className="text-base font-bold text-white">No Company Hiring Guides Yet</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Recruiters can publish their company hiring blueprint, exam patterns, and eligibility criteria from the Admin Panel.
          </p>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCompanies.map((comp) => (
          <div
            key={comp.id}
            onClick={() => setActiveCompany(comp)}
            className="group bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 cursor-pointer shadow-lg hover:shadow-indigo-500/10"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3.5">
                  <img
                    src={comp.logo}
                    alt={comp.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-700 bg-slate-800"
                  />
                  <div>
                    <h3 className="font-bold text-white text-base group-hover:text-indigo-300 transition-colors">
                      {comp.name}
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {comp.tier}
                    </span>
                  </div>
                </div>
              </div>

              {/* Package Highlight */}
              <div className="mt-4 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center space-x-2 text-xs">
                <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-slate-400 text-[10px] block">Average Package</span>
                  <span className="font-bold text-emerald-400">{comp.averagePackage}</span>
                </div>
              </div>

              {/* Roles */}
              <div className="mt-3 text-xs text-slate-300">
                <span className="text-slate-400 text-[11px] font-semibold block mb-1">Roles Hired:</span>
                <div className="flex flex-wrap gap-1">
                  {comp.rolesHired.map(r => (
                    <span key={r} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              {/* Eligibility Preview */}
              <div className="mt-3.5 space-y-1 text-xs text-slate-400">
                <div className="flex items-center space-x-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="truncate">{comp.eligibility.cgpa}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                  <span className="truncate">{comp.eligibility.backlogs}</span>
                </div>
              </div>
            </div>

            {/* Bottom button */}
            <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">{comp.rounds.length} Selection Rounds</span>
              <span className="text-indigo-400 font-bold group-hover:translate-x-1 transition-transform flex items-center space-x-1">
                <span>View Full Blueprint</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
      )}

      {/* DETAILED COMPANY PROCESS MODAL */}
      {activeCompany && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={activeCompany.logo}
                  alt={activeCompany.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-700"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-2xl font-extrabold text-white">{activeCompany.name}</h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                      {activeCompany.tier}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{activeCompany.headquarters}</span>
                    <span>•</span>
                    <span className="text-emerald-400 font-semibold">{activeCompany.averagePackage}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveCompany(null)}
                className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* SECTION 1: ELIGIBILITY CRITERIA */}
            <div className="p-4 rounded-xl bg-slate-800/70 border border-slate-700 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Eligibility Criteria & Academic Cutoffs</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">Minimum Academic Cutoff:</span>
                  <span className="font-semibold text-slate-100">{activeCompany.eligibility.cgpa}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Active Backlogs Permitted:</span>
                  <span className="font-semibold text-slate-100">{activeCompany.eligibility.backlogs}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Eligible Engineering Branches:</span>
                  <span className="font-semibold text-slate-100">{activeCompany.eligibility.eligibleBranches.join(', ')}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Education Gap Policy:</span>
                  <span className="font-semibold text-slate-100">{activeCompany.eligibility.gapYears}</span>
                </div>
              </div>
            </div>

            {/* SECTION 2: EXAM PATTERN & MARKING SCHEME */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-indigo-400" />
                <span>Online Assessment Exam Pattern</span>
              </h4>

              <div className="space-y-2.5">
                {activeCompany.examPattern.map((ep, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-sm">{ep.roundName}</span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px] border border-slate-700">
                        ⏱ {ep.duration}
                      </span>
                    </div>
                    <div className="text-indigo-400 font-medium">{ep.questionsCount}</div>
                    <p className="text-slate-300 leading-relaxed pt-0.5">{ep.description}</p>
                    <div className="text-amber-400/90 text-[11px] pt-1 font-mono">
                      Marking: {ep.markingScheme}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 3: ROUND-BY-ROUND INTERVIEW FLOW */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                <Briefcase className="w-4 h-4 text-emerald-400" />
                <span>Selection Pipeline & Round Details</span>
              </h4>

              <div className="space-y-2.5">
                {activeCompany.rounds.map((round) => (
                  <div key={round.roundNumber} className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 text-xs space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center">
                        {round.roundNumber}
                      </span>
                      <span className="font-bold text-white text-sm">{round.title}</span>
                      <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded bg-slate-700 text-slate-300">
                        {round.type}
                      </span>
                    </div>
                    <p className="text-slate-300 pl-7">{round.description}</p>
                    <div className="flex flex-wrap items-center gap-1.5 pl-7 pt-1">
                      <span className="text-[10px] text-slate-400 font-semibold">Focus Areas:</span>
                      {round.keyAreas.map(ka => (
                        <span key={ka} className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[10px] border border-slate-700">
                          {ka}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 4: FREQUENTLY ASKED CODING QUESTIONS */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  🎯 Top Frequently Asked DSA Questions in {activeCompany.name}
                </h4>
                <button
                  onClick={() => {
                    setActiveCompany(null);
                    onNavigateToDSA();
                  }}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
                >
                  <span>Practice in DSA Sheet</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeCompany.frequentlyAskedDSA.map((q, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs flex items-center space-x-1.5"
                  >
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{q}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* SECTION 5: INTERVIEW TIPS & CULTURE */}
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                💡 Insider Interview Strategy & Culture Fit
              </h4>
              <p className="text-xs text-amber-200/90 italic font-mono mb-2">
                "{activeCompany.cultureNotes}"
              </p>
              <ul className="space-y-1 text-xs text-slate-300">
                {activeCompany.interviewTips.map((tip, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold">✔</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveCompany(null)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs"
              >
                Got It
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
