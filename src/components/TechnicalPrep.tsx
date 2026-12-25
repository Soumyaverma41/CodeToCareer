import React, { useState, useMemo } from 'react';
import { 
  Cpu, 
  Database, 
  Globe, 
  Code, 
  Layers, 
  Copy, 
  Check, 
  ChevronDown, 
  ChevronRight, 
  Sparkles, 
  Search,
  BookOpen
} from 'lucide-react';
import { technicalConcepts } from '../data/technicalData';
import { TechnicalConcept } from '../types';

export const TechnicalPrep: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
  const [expandedQA, setExpandedQA] = useState<Record<string, boolean>>({});

  const subjects = ['All', 'Operating Systems', 'DBMS & SQL', 'Computer Networks', 'OOPs Concepts', 'System Design'];

  const filteredConcepts = useMemo(() => {
    return technicalConcepts.filter(concept => {
      const matchSub = selectedSubject === 'All' || concept.subject === selectedSubject;
      const matchQuery = 
        concept.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        concept.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        concept.keyPoints.some(k => k.toLowerCase().includes(searchQuery.toLowerCase())) ||
        concept.interviewQA.some(qa => qa.question.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchSub && matchQuery;
    });
  }, [selectedSubject, searchQuery]);

  const handleCopySnippet = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippetId(id);
    setTimeout(() => setCopiedSnippetId(null), 2000);
  };

  const toggleQA = (key: string) => {
    setExpandedQA(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Computer Science & System Design Notes</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Technical Interview Revision
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Master the most crucial topics in OS, DBMS, Computer Networks, OOPs, and System Design with clean diagrams, high-frequency interview Q&As, and code snippets.
          </p>
        </div>
      </div>

      {/* Subject Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Subject Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`filter-chip px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedSubject === sub
                  ? 'filter-active bg-indigo-600 text-white shadow-md border-indigo-600'
                  : 'filter-inactive bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search concepts or questions..."
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

      </div>

      {/* Concepts List */}
      <div className="space-y-6">
        {filteredConcepts.map((concept) => (
          <div
            key={concept.id}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xl hover:border-slate-750 transition-all"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {concept.subject}
                </span>
                <h3 className="text-xl font-bold text-white mt-2">{concept.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">{concept.summary}</p>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Core Principles to Remember</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {concept.keyPoints.map((pt, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300 flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Snippet or Architectural Diagram */}
            {concept.codeSnippet && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-400 uppercase tracking-wider text-[11px]">
                    Implementation Blueprint ({concept.codeSnippet.language})
                  </span>
                  <button
                    onClick={() => handleCopySnippet(concept.id, concept.codeSnippet!.code)}
                    className="flex items-center space-x-1 text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedSnippetId === concept.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 text-xs">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-xs">Copy Code</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto">
                  <pre>
                    <code>{concept.codeSnippet.code}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* High Frequency Interview Q&A Accordion */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                <span>🔥 Top Interview Questions & Standard Model Answers</span>
              </h4>

              <div className="space-y-2">
                {concept.interviewQA.map((qa, i) => {
                  const qaKey = `${concept.id}-qa-${i}`;
                  const isOpen = !!expandedQA[qaKey];

                  return (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleQA(qaKey)}
                        className="w-full p-3.5 text-left flex items-center justify-between hover:bg-slate-800/40 transition-colors"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            {qa.importance}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-slate-200">{qa.question}</span>
                        </div>
                        <span className="text-slate-500">
                          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="p-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 bg-slate-900/40 whitespace-pre-line">
                          {qa.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
