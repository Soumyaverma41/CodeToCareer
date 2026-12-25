import React, { useState } from 'react';
import { 
  Users, 
  Sparkles, 
  Check, 
  X, 
  HelpCircle, 
  MessageSquare, 
  ChevronDown, 
  ChevronRight, 
  FileCheck,
  Send
} from 'lucide-react';
import { hrQuestionsData, questionsToAskInterviewer } from '../data/hrData';
import { HRQuestion } from '../types';

export const HRPrep: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string>(hrQuestionsData[0].id);
  
  // Interactive STAR Builder practice state
  const [practiceQuestion, setPracticeQuestion] = useState(hrQuestionsData[0].question);
  const [mySituation, setMySituation] = useState('');
  const [myTask, setMyTask] = useState('');
  const [myAction, setMyAction] = useState('');
  const [myResult, setMyResult] = useState('');
  const [assembledAnswer, setAssembledAnswer] = useState<string | null>(null);

  const categories = ['All', 'Introduction', 'Behavioral', 'Company Fit', 'Leadership & Conflict', 'Scenario Based'];

  const filteredQuestions = hrQuestionsData.filter(q => 
    selectedCategory === 'All' || q.category === selectedCategory
  );

  const handleAssembleSTAR = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mySituation || !myAction || !myResult) return;
    const full = `[Situation]: ${mySituation} \n\n[Task]: ${myTask || 'My core responsibility was to resolve this bottleneck.'} \n\n[Action]: ${myAction} \n\n[Result]: ${myResult}`;
    setAssembledAnswer(full);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Behavioral Mastery & Cultural Rounds</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            HR & Behavioral Interview Playbook
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Master behavioral rounds, Amazon Leadership Principles, Google Googliness, and campus HR interviews with the proven STAR methodology and verbatim model responses.
          </p>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Category:</span>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`filter-chip px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
              selectedCategory === c
                ? 'filter-active bg-indigo-600 text-white shadow-md border-indigo-600'
                : 'filter-inactive bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* TOP HR QUESTIONS ACCORDION */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => {
          const isOpen = expandedQuestionId === q.id;

          return (
            <div
              key={q.id}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-lg transition-all"
            >
              {/* Question Header */}
              <div
                onClick={() => setExpandedQuestionId(isOpen ? '' : q.id)}
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-indigo-300 border border-slate-700">
                      {q.category}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1">{q.question}</h3>
                  </div>
                </div>

                <button className="text-slate-400">
                  {isOpen ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              </div>

              {/* Expanded Question Deep-Dive */}
              {isOpen && (
                <div className="border-t border-slate-800 p-5 sm:p-7 space-y-6 bg-slate-950/40">
                  
                  {/* Why Asked */}
                  <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 text-xs text-slate-300">
                    <span className="text-indigo-400 font-bold block mb-1">🎯 What the Interviewer is Evaluating:</span>
                    {q.whyAsked}
                  </div>

                  {/* STAR Breakdown */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      How to Structure Your Answer (STAR Breakdown)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-indigo-400 font-bold block mb-1">Situation:</span>
                        <span className="text-slate-300">{q.starFramework.situation}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-indigo-400 font-bold block mb-1">Task:</span>
                        <span className="text-slate-300">{q.starFramework.task}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-indigo-400 font-bold block mb-1">Action:</span>
                        <span className="text-slate-300">{q.starFramework.action}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-emerald-400 font-bold block mb-1">Result:</span>
                        <span className="text-slate-300">{q.starFramework.result}</span>
                      </div>
                    </div>
                  </div>

                  {/* Sample Model Answer */}
                  <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/20 space-y-1.5">
                    <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider block">
                      💬 Verbatim High-Scoring Sample Answer:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                      {q.sampleAnswer}
                    </p>
                  </div>

                  {/* Dos & Don'ts */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
                      <span className="text-emerald-400 font-bold block flex items-center space-x-1">
                        <Check className="w-4 h-4" />
                        <span>DO'S:</span>
                      </span>
                      <ul className="space-y-1 text-slate-300">
                        {q.dos.map((d, i) => (
                          <li key={i} className="flex items-start space-x-1.5">
                            <span className="text-emerald-400 font-bold">•</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-2">
                      <span className="text-rose-400 font-bold block flex items-center space-x-1">
                        <X className="w-4 h-4" />
                        <span>DON'TS:</span>
                      </span>
                      <ul className="space-y-1 text-slate-300">
                        {q.donts.map((d, i) => (
                          <li key={i} className="flex items-start space-x-1.5">
                            <span className="text-rose-400 font-bold">•</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* INTERACTIVE STAR ANSWER BUILDER */}
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xl">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Interactive Tool</span>
          <h3 className="text-lg font-bold text-white mt-0.5">Build & Test Your Custom STAR Story</h3>
          <p className="text-xs text-slate-400 mt-1">
            Craft your own real project or internship story using the 4-step framework. Formatted into a pitch-ready answer.
          </p>
        </div>

        <form onSubmit={handleAssembleSTAR} className="space-y-3.5 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Target Question</label>
            <input
              type="text"
              value={practiceQuestion}
              onChange={(e) => setPracticeQuestion(e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Situation (Context & Problem)</label>
              <textarea
                rows={2}
                value={mySituation}
                onChange={(e) => setMySituation(e.target.value)}
                placeholder="In my internship, our database queries took 8 seconds during peak hours..."
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Task (Your Personal Goal)</label>
              <textarea
                rows={2}
                value={myTask}
                onChange={(e) => setMyTask(e.target.value)}
                placeholder="I had to optimize the SQL queries and add caching before the end of the sprint..."
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Action (What YOU specifically executed)</label>
              <textarea
                rows={2}
                value={myAction}
                onChange={(e) => setMyAction(e.target.value)}
                placeholder="I analyzed query execution plans with EXPLAIN, added compound indexes, and integrated Redis cache..."
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Result (Quantifiable metrics)</label>
              <textarea
                rows={2}
                value={myResult}
                onChange={(e) => setMyResult(e.target.value)}
                placeholder="Query latency dropped from 8s to 120ms (98% reduction), saving $400/month in server costs..."
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shadow-md shadow-indigo-600/30"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Assemble Interview Script</span>
          </button>
        </form>

        {assembledAnswer && (
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 animate-fadeIn">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
              ✅ Your Assembled STAR Response Script:
            </span>
            <div className="text-xs text-slate-200 whitespace-pre-line leading-relaxed font-sans bg-slate-900 p-3 rounded-lg border border-slate-800">
              {assembledAnswer}
            </div>
          </div>
        )}
      </div>

      {/* QUESTIONS TO ASK THE INTERVIEWER */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">End of Interview Advantage</span>
          <h3 className="text-base font-bold text-white mt-0.5">
            Top Questions to Ask the Interviewer (When they say "Do you have any questions for us?")
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Asking thoughtful questions demonstrates business acumen, curiosity, and senior mindset. Never say "No, I don't have questions."
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {questionsToAskInterviewer.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-[10px] uppercase font-bold text-indigo-400 block">{item.category}</span>
              <p className="text-xs text-slate-200 font-medium">"{item.question}"</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
