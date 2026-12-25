import React, { useState } from 'react';
import { 
  BrainCircuit, 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  RotateCcw, 
  Award, 
  Clock, 
  ChevronRight, 
  Sparkles, 
  Search,
  Filter
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { aptitudeSummaries } from '../data/aptitudeData';
import { AptitudeQuestion } from '../types';

interface AptitudePrepProps {
  questions: AptitudeQuestion[];
}

export const AptitudePrep: React.FC<AptitudePrepProps> = ({ questions }) => {
  const [activeSubTab, setActiveSubTab] = useState<'notes' | 'quiz'>('notes');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Quiz state
  const [quizCategory, setQuizCategory] = useState<string>('All');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  // Filtered summaries
  const filteredSummaries = aptitudeSummaries.filter(s => 
    selectedCategory === 'All' || s.category === selectedCategory
  );

  // Filtered quiz questions
  const quizQuestions = questions.filter(q => 
    quizCategory === 'All' || q.category === quizCategory
  );

  const currentQuestion = quizQuestions[currentQIndex] || quizQuestions[0];

  const handleSelectOption = (optionIndex: number) => {
    if (selectedAnswers[currentQIndex] !== undefined) return; // already answered
    setSelectedAnswers(prev => ({ ...prev, [currentQIndex]: optionIndex }));
    setShowExplanation(prev => ({ ...prev, [currentQIndex]: true }));
  };

  const handleNextQuestion = () => {
    if (currentQIndex < quizQuestions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setShowExplanation({});
    setCurrentQIndex(0);
    setQuizFinished(false);
  };

  // Score calculation
  const correctCount = Object.entries(selectedAnswers).reduce((acc, [idx, ans]) => {
    const q = quizQuestions[Number(idx)];
    return q && q.answerIndex === ans ? acc + 1 : acc;
  }, 0);

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Placement Cognitive Assessment Suite</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Aptitude & Reasoning Mastery
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Ace round 1 assessments for TCS NQT, Infosys, Cognizant, and product firms with structured formula sheets and timed mock quizzes.
            </p>
          </div>

          {/* Sub-tab Toggle */}
          <div className="flex items-center bg-slate-900 border border-slate-700/80 p-1.5 rounded-xl shrink-0 self-start sm:self-auto">
            <button
              onClick={() => setActiveSubTab('notes')}
              className={`filter-chip flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                activeSubTab === 'notes'
                  ? 'filter-active bg-indigo-600 text-white shadow-md border-indigo-600'
                  : 'filter-inactive text-slate-400 hover:text-white border-transparent'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Formula Notes</span>
            </button>
            <button
              onClick={() => setActiveSubTab('quiz')}
              className={`filter-chip flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                activeSubTab === 'quiz'
                  ? 'filter-active bg-indigo-600 text-white shadow-md border-indigo-600'
                  : 'filter-inactive text-slate-400 hover:text-white border-transparent'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Practice Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: FORMULA NOTES */}
      {activeSubTab === 'notes' && (
        <div className="space-y-5">
          {/* Category Filter Chips */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Category:</span>
            {['All', 'Quantitative', 'Logical Reasoning', 'Verbal Ability'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`filter-chip px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  selectedCategory === cat
                    ? 'filter-active bg-indigo-600 text-white shadow-md border-indigo-600'
                    : 'filter-inactive bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Summaries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredSummaries.map((summary) => (
              <div
                key={summary.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 hover:border-slate-700 transition-all shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {summary.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1.5">{summary.title}</h3>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{summary.summary}</p>

                {/* Formulas List */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Essential Formulas & Rules</h4>
                  <div className="space-y-2">
                    {summary.keyFormulas.map((f, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 font-mono text-xs">
                        <span className="text-emerald-400 font-semibold block">{f.formula}</span>
                        <span className="text-[11px] text-slate-400 font-sans block mt-0.5">{f.note}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pro Tips */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1.5">⚡ Exam Shortcut Tips</h4>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {summary.tips.map((tip, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: INTERACTIVE PRACTICE QUIZ */}
      {activeSubTab === 'quiz' && (
        <div className="max-w-3xl mx-auto space-y-5">
          
          {/* Quiz Top bar */}
          <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400 font-semibold">Test Filter:</span>
              {['All', 'Quantitative', 'Logical Reasoning', 'Verbal Ability'].map(cat => (
                <button
                  key={cat}
                  onClick={() => { setQuizCategory(cat); handleResetQuiz(); }}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                    quizCategory === cat ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              onClick={handleResetQuiz}
              className="text-xs font-semibold text-slate-400 hover:text-white flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {quizQuestions.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center space-y-3 shadow-xl">
              <BrainCircuit className="w-10 h-10 text-slate-500 mx-auto" />
              <h3 className="text-base font-bold text-white">No Practice Questions Added Yet</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                No aptitude quiz questions are currently in the database for this category. Recruiters can add questions via the Admin Panel CMS.
              </p>
              <button
                onClick={() => setActiveSubTab('notes')}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs"
              >
                Review Formula Notes
              </button>
            </div>
          ) : quizFinished ? (
            /* Quiz Score Card */
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-center space-y-6 shadow-2xl">
              <div className="w-20 h-20 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mx-auto shadow-inner">
                <Award className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">Quiz Completed!</h3>
                <p className="text-xs text-slate-400 mt-1">Here is your assessment scorecard</p>
              </div>

              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                  <span className="text-[11px] text-slate-400 block">Total Qs</span>
                  <span className="text-xl font-bold font-mono text-white">{quizQuestions.length}</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                  <span className="text-[11px] text-slate-400 block">Correct</span>
                  <span className="text-xl font-bold font-mono text-emerald-400">{correctCount}</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                  <span className="text-[11px] text-slate-400 block">Accuracy</span>
                  <span className="text-xl font-bold font-mono text-indigo-400">
                    {Math.round((correctCount / (quizQuestions.length || 1)) * 100)}%
                  </span>
                </div>
              </div>

              <div className="pt-4 flex justify-center space-x-4">
                <button
                  onClick={handleResetQuiz}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow-md transition-all"
                >
                  Retake Assessment
                </button>
                <button
                  onClick={() => setActiveSubTab('notes')}
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl text-xs transition-all"
                >
                  Review Formula Notes
                </button>
              </div>
            </div>
          ) : (
            /* Live Question Card */
            <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
              
              {/* Question Header & Counter */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold uppercase">
                    {currentQuestion.category}
                  </span>
                  <span className="text-xs text-slate-400">• {currentQuestion.topic}</span>
                </div>
                <span className="text-xs font-mono font-semibold text-slate-400">
                  Question <span className="text-indigo-400 font-bold">{currentQIndex + 1}</span> of {quizQuestions.length}
                </span>
              </div>

              {/* Question Text */}
              <div className="text-sm sm:text-base font-semibold text-white leading-relaxed whitespace-pre-line">
                {currentQuestion.question}
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((opt, i) => {
                  const hasAnswered = selectedAnswers[currentQIndex] !== undefined;
                  const isUserSelection = selectedAnswers[currentQIndex] === i;
                  const isCorrect = i === currentQuestion.answerIndex;

                  let btnStyle = 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-750';

                  if (hasAnswered) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-200 font-semibold';
                    } else if (isUserSelection && !isCorrect) {
                      btnStyle = 'bg-rose-950/40 border-rose-500 text-rose-200 font-semibold';
                    } else {
                      btnStyle = 'bg-slate-900/60 border-slate-800 text-slate-500 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(i)}
                      className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between transition-all ${btnStyle}`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-mono font-bold">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {hasAnswered && (
                        <span>
                          {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                          {isUserSelection && !isCorrect && <XCircle className="w-5 h-5 text-rose-400" />}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Step-by-Step Explanation Banner */}
              {showExplanation[currentQIndex] && (
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 animate-fadeIn">
                  <div className="flex items-center space-x-1.5 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Detailed Solution & Explanation:</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Navigation Action */}
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <button
                  disabled={currentQIndex === 0}
                  onClick={() => setCurrentQIndex(prev => prev - 1)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white disabled:opacity-30"
                >
                  Previous
                </button>

                <button
                  disabled={selectedAnswers[currentQIndex] === undefined}
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md shadow-indigo-600/30 disabled:opacity-40"
                >
                  <span>{currentQIndex === quizQuestions.length - 1 ? 'Finish Assessment' : 'Next Question'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
