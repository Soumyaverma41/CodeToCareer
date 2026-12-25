import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Star, 
  Code2, 
  ExternalLink, 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronRight, 
  Sparkles, 
  Copy, 
  Check, 
  FileEdit, 
  X,
  BookOpen,
  Building,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DSATopic, DSAProblem, Difficulty } from '../types';

interface DSASheetProps {
  topics: DSATopic[];
  solvedIds: string[];
  onToggleSolved: (problemId: string) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (problemId: string) => void;
  problemNotes: Record<string, string>;
  onSaveNote: (problemId: string, note: string) => void;
}

export const DSASheet: React.FC<DSASheetProps> = ({
  topics,
  solvedIds,
  onToggleSolved,
  bookmarkedIds,
  onToggleBookmark,
  problemNotes,
  onSaveNote
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All'); // 'All' | 'Solved' | 'Unsolved' | 'Bookmarked'
  const [selectedTopicId, setSelectedTopicId] = useState<string>('All');
  
  // Expanded topic accordions
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    topics.forEach(t => { init[t.id] = true; });
    return init;
  });

  React.useEffect(() => {
    setExpandedTopics(prev => {
      const next = { ...prev };
      topics.forEach(t => {
        if (next[t.id] === undefined) next[t.id] = true;
      });
      return next;
    });
  }, [topics]);

  // Modal for solution code view
  const [viewingProblem, setViewingProblem] = useState<DSAProblem | null>(null);
  const [activeCodeLang, setActiveCodeLang] = useState<'cpp' | 'java' | 'python' | 'javascript'>('cpp');
  const [copiedCode, setCopiedCode] = useState(false);

  // Modal for notes
  const [editingNoteProblem, setEditingNoteProblem] = useState<DSAProblem | null>(null);
  const [currentNoteText, setCurrentNoteText] = useState('');

  // Overall counts
  const allProblems = useMemo(() => topics.flatMap(t => t.problems), [topics]);
  const totalCount = allProblems.length;
  const solvedCount = allProblems.filter(p => solvedIds.includes(p.id)).length;
  const easySolved = allProblems.filter(p => p.difficulty === 'Easy' && solvedIds.includes(p.id)).length;
  const easyTotal = allProblems.filter(p => p.difficulty === 'Easy').length;
  const medSolved = allProblems.filter(p => p.difficulty === 'Medium' && solvedIds.includes(p.id)).length;
  const medTotal = allProblems.filter(p => p.difficulty === 'Medium').length;
  const hardSolved = allProblems.filter(p => p.difficulty === 'Hard' && solvedIds.includes(p.id)).length;
  const hardTotal = allProblems.filter(p => p.difficulty === 'Hard').length;
  const overallPct = Math.round((solvedCount / (totalCount || 1)) * 100);

  const toggleAccordion = (topicId: string) => {
    setExpandedTopics(prev => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const handleCheckSolved = (problem: DSAProblem) => {
    const willBeSolved = !solvedIds.includes(problem.id);
    onToggleSolved(problem.id);
    if (willBeSolved) {
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#10b981', '#6366f1', '#38bdf8']
        });
      } catch (err) {
        // ignore if confetti blocked
      }
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const openNoteModal = (problem: DSAProblem) => {
    setEditingNoteProblem(problem);
    setCurrentNoteText(problemNotes[problem.id] || '');
  };

  const saveCurrentNote = () => {
    if (editingNoteProblem) {
      onSaveNote(editingNoteProblem.id, currentNoteText);
      setEditingNoteProblem(null);
    }
  };

  // Filter problems within a topic
  const filterProblem = (p: DSAProblem) => {
    const matchQuery = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.companies.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchDiff = selectedDifficulty === 'All' || p.difficulty === selectedDifficulty;
    
    let matchStatus = true;
    if (selectedStatus === 'Solved') matchStatus = solvedIds.includes(p.id);
    if (selectedStatus === 'Unsolved') matchStatus = !solvedIds.includes(p.id);
    if (selectedStatus === 'Bookmarked') matchStatus = bookmarkedIds.includes(p.id);

    return matchQuery && matchDiff && matchStatus;
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Progress Card */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Topic-Wise SDE Crack Sheet • 75+ High-Yield Curations</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Master Data Structures & Algorithms
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Track your progress across core SDE topics with multi-language code implementations (C++, Java, Python, JS), company tags, and complexity analysis.
            </p>
          </div>

          {/* Progress Circular / Summary Box */}
          <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 sm:p-5 flex items-center space-x-5 shrink-0 shadow-lg">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-400">
                {solvedCount}<span className="text-slate-500 text-lg font-normal">/{totalCount}</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Solved</span>
              <div className="mt-1 text-xs font-bold text-indigo-400">{overallPct}% Completed</div>
            </div>

            <div className="h-12 w-[1px] bg-slate-800" />

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-slate-400 w-12">Easy:</span>
                <span className="font-mono font-semibold text-slate-200">{easySolved}/{easyTotal}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-slate-400 w-12">Medium:</span>
                <span className="font-mono font-semibold text-slate-200">{medSolved}/{medTotal}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                <span className="text-slate-400 w-12">Hard:</span>
                <span className="font-mono font-semibold text-slate-200">{hardSolved}/{hardTotal}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Global Progress Line */}
        <div className="mt-6 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-indigo-500 to-indigo-400 rounded-full transition-all duration-700"
            style={{ width: `${overallPct}%` }}
          />
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search problem name or company (Google, Amazon, TCS)..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs sm:text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Difficulty Dropdown */}
          <div className="flex items-center space-x-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5">
            <span className="text-slate-400 font-semibold">Diff:</span>
            {['All', 'Easy', 'Medium', 'Hard'].map(d => (
              <button
                key={d}
                onClick={() => setSelectedDifficulty(d)}
                className={`filter-chip px-2 py-0.5 rounded text-[11px] font-medium transition-all border ${
                  selectedDifficulty === d ? 'filter-active bg-indigo-600 text-white border-indigo-600' : 'filter-inactive text-slate-400 hover:text-slate-200 border-transparent'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center space-x-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5">
            <span className="text-slate-400 font-semibold">Status:</span>
            {['All', 'Solved', 'Unsolved', 'Bookmarked'].map(s => (
              <button
                key={s}
                onClick={() => setSelectedStatus(s)}
                className={`filter-chip px-2 py-0.5 rounded text-[11px] font-medium transition-all border ${
                  selectedStatus === s ? 'filter-active bg-indigo-600 text-white border-indigo-600' : 'filter-inactive text-slate-400 hover:text-slate-200 border-transparent'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Topic Select */}
          <select
            value={selectedTopicId}
            onChange={(e) => setSelectedTopicId(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs focus:outline-none"
          >
            <option value="All">All Topics</option>
            {topics.map(t => (
              <option key={t.id} value={t.id}>{t.title}</option>
            ))}
          </select>
        </div>

      </div>

      {/* TOPIC ACCORDION LIST */}
      <div className="space-y-4">
        {topics
          .filter(t => selectedTopicId === 'All' || t.id === selectedTopicId)
          .map((topic) => {
            const filteredProblems = topic.problems.filter(filterProblem);
            const topicSolvedCount = topic.problems.filter(p => solvedIds.includes(p.id)).length;
            const topicPct = Math.round((topicSolvedCount / (topic.problems.length || 1)) * 100);
            const isExpanded = !!expandedTopics[topic.id];

            if (filteredProblems.length === 0 && (searchQuery || selectedDifficulty !== 'All' || selectedStatus !== 'All')) {
              return null; // hide empty sections during filter
            }

            return (
              <div 
                key={topic.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-lg transition-all"
              >
                {/* Topic Header Bar */}
                <div
                  onClick={() => toggleAccordion(topic.id)}
                  className="flex items-center justify-between p-4 sm:p-5 cursor-pointer bg-slate-850 hover:bg-slate-800/80 transition-colors"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-base sm:text-lg font-bold text-white">{topic.title}</h3>
                        <span className="text-xs font-mono font-medium text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
                          {topicSolvedCount}/{topic.problems.length} Solved
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 hidden sm:block">{topic.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="hidden sm:flex items-center space-x-2">
                      <div className="w-20 bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                          style={{ width: `${topicPct}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-300">{topicPct}%</span>
                    </div>

                    <button className="text-slate-400 hover:text-white">
                      {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Problems Table */}
                {isExpanded && (
                  <div className="border-t border-slate-800 overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-950/60 text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-800">
                        <tr>
                          <th className="py-3 px-4 w-12 text-center">Status</th>
                          <th className="py-3 px-4 w-12 text-center">Star</th>
                          <th className="py-3 px-4">Problem</th>
                          <th className="py-3 px-4 w-28">Difficulty</th>
                          <th className="py-3 px-4">Companies</th>
                          <th className="py-3 px-4 w-40 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {filteredProblems.map((prob) => {
                          const isSolved = solvedIds.includes(prob.id);
                          const isBookmarked = bookmarkedIds.includes(prob.id);
                          const hasNote = !!problemNotes[prob.id];

                          return (
                            <tr
                              key={prob.id}
                              className={`hover:bg-slate-800/50 transition-colors ${
                                isSolved ? 'bg-emerald-950/10' : ''
                              }`}
                            >
                              {/* Solved Checkbox */}
                              <td className="py-3 px-4 text-center">
                                <button
                                  onClick={() => handleCheckSolved(prob)}
                                  className="text-slate-500 hover:text-emerald-400 transition-colors"
                                  title={isSolved ? 'Mark as unsolved' : 'Mark as solved'}
                                >
                                  {isSolved ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-500/20" />
                                  ) : (
                                    <Circle className="w-5 h-5 hover:stroke-emerald-400" />
                                  )}
                                </button>
                              </td>

                              {/* Bookmark Star */}
                              <td className="py-3 px-4 text-center">
                                <button
                                  onClick={() => onToggleBookmark(prob.id)}
                                  className={`transition-colors ${
                                    isBookmarked ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'
                                  }`}
                                  title="Bookmark problem"
                                >
                                  <Star className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                                </button>
                              </td>

                              {/* Problem Name & Description snippet */}
                              <td className="py-3 px-4">
                                <div className="font-semibold text-white hover:text-indigo-300 cursor-pointer flex items-center space-x-2"
                                     onClick={() => setViewingProblem(prob)}>
                                  <span className={isSolved ? 'line-through text-slate-400' : ''}>
                                    {prob.title}
                                  </span>
                                  {prob.leetCodeUrl && (
                                    <a
                                      href={prob.leetCodeUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      className="text-slate-500 hover:text-amber-400"
                                      title="Open in LeetCode"
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                </div>
                              </td>

                              {/* Difficulty */}
                              <td className="py-3 px-4">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                  prob.difficulty === 'Easy'
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                    : prob.difficulty === 'Medium'
                                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                }`}>
                                  {prob.difficulty}
                                </span>
                              </td>

                              {/* Companies tags */}
                              <td className="py-3 px-4">
                                <div className="flex flex-wrap gap-1 max-w-xs">
                                  {prob.companies.slice(0, 3).map((comp) => (
                                    <span
                                      key={comp}
                                      className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700/60"
                                    >
                                      {comp}
                                    </span>
                                  ))}
                                  {prob.companies.length > 3 && (
                                    <span className="text-[10px] px-1 py-0.2 rounded bg-slate-800 text-slate-500">
                                      +{prob.companies.length - 3}
                                    </span>
                                  )}
                                </div>
                              </td>

                              {/* Actions: Code Solution + Notes */}
                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end space-x-2">
                                  {/* Notes Button */}
                                  <button
                                    onClick={() => openNoteModal(prob)}
                                    className={`p-1.5 rounded-lg border text-xs flex items-center space-x-1 transition-colors ${
                                      hasNote 
                                        ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' 
                                        : 'bg-slate-800/80 text-slate-400 border-slate-700/60 hover:text-white'
                                    }`}
                                    title="Personal Revision Notes"
                                  >
                                    <FileEdit className="w-3.5 h-3.5" />
                                    {hasNote && <span className="text-[10px] font-bold">1</span>}
                                  </button>

                                  {/* View Solution Code */}
                                  <button
                                    onClick={() => setViewingProblem(prob)}
                                    className="px-2.5 py-1.5 rounded-lg bg-indigo-600/90 hover:bg-indigo-600 text-white font-semibold flex items-center space-x-1 shadow-sm transition-all"
                                  >
                                    <Code2 className="w-3.5 h-3.5" />
                                    <span>Code</span>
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
            );
          })}
      </div>

      {/* SOLUTION & CODE MODAL */}
      {viewingProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-5">
            
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center space-x-2.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    viewingProblem.difficulty === 'Easy'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : viewingProblem.difficulty === 'Medium'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}>
                    {viewingProblem.difficulty}
                  </span>
                  <h3 className="text-xl font-bold text-white">{viewingProblem.title}</h3>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className="text-xs text-slate-400">Asked in:</span>
                  {viewingProblem.companies.map(c => (
                    <span key={c} className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setViewingProblem(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Problem Description */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <span className="font-semibold text-slate-100 block mb-1">Problem Statement:</span>
              {viewingProblem.description}
            </div>

            {/* Algorithm Intuition */}
            <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/20 text-xs sm:text-sm text-indigo-200">
              <span className="font-semibold text-indigo-300 block mb-1">💡 Optimal Approach:</span>
              {viewingProblem.explanation}
            </div>

            {/* Complexity Badges */}
            <div className="flex items-center space-x-4 text-xs">
              <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
                <span className="text-slate-400">Time Complexity:</span>{' '}
                <span className="font-mono font-semibold text-emerald-400">{viewingProblem.timeComplexity}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
                <span className="text-slate-400">Space Complexity:</span>{' '}
                <span className="font-mono font-semibold text-indigo-400">{viewingProblem.spaceComplexity}</span>
              </div>
            </div>

            {/* Language Tabs & Code Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex space-x-1 bg-slate-800/80 p-1 rounded-lg border border-slate-700">
                  {(['cpp', 'java', 'python', 'javascript'] as const).map(lang => (
                    <button
                      key={lang}
                      onClick={() => setActiveCodeLang(lang)}
                      className={`px-3 py-1 rounded text-xs font-semibold capitalize transition-all ${
                        activeCodeLang === lang
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {lang === 'cpp' ? 'C++' : lang === 'javascript' ? 'JavaScript' : lang}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handleCopyCode(viewingProblem.solutions[activeCodeLang])}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center space-x-1.5 border border-slate-700 transition-colors"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code viewer */}
              <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200 overflow-x-auto max-h-80">
                <pre>
                  <code>{viewingProblem.solutions[activeCodeLang]}</code>
                </pre>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <button
                onClick={() => handleCheckSolved(viewingProblem)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                  solvedIds.includes(viewingProblem.id)
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{solvedIds.includes(viewingProblem.id) ? 'Completed (Click to Unmark)' : 'Mark as Completed'}</span>
              </button>

              <button
                onClick={() => setViewingProblem(null)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

      {/* NOTE EDITING MODAL */}
      {editingNoteProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white text-base">Revision Notes</h3>
                <p className="text-xs text-slate-400">{editingNoteProblem.title}</p>
              </div>
              <button onClick={() => setEditingNoteProblem(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <textarea
              rows={5}
              value={currentNoteText}
              onChange={(e) => setCurrentNoteText(e.target.value)}
              placeholder="Jot down key edge cases, algorithmic tricks, or mistakes you made..."
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />

            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => setEditingNoteProblem(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={saveCurrentNote}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
