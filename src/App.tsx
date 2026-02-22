import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Send,
  Filter,
  GraduationCap,
  Sparkles,
  LayoutGrid,
  BarChart3,
  Moon,
  Sun
} from 'lucide-react';
import { INITIAL_QUESTIONS } from './constants';
import { Type } from './types';
import { ExplanationModal } from './components/ExplanationModal';
import { ScoreSummary } from './components/ScoreSummary';
import { cn } from './lib/utils';

export default function App() {
  const [questions] = useState<Type.Question[]>(INITIAL_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState<Type.Difficulty | 'All'>('All');
  const [isFinished, setIsFinished] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const filteredQuestions = useMemo(() => {
    if (difficultyFilter === 'All') return questions;
    return questions.filter(q => q.difficulty === difficultyFilter);
  }, [questions, difficultyFilter]);

  const currentQuestion = filteredQuestions[currentIndex];

  const handleSelectAnswer = (answer: string) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer
    }));
  };

  const handleSubmit = () => {
    if (!userAnswers[currentQuestion.id]) return;
    setIsSubmitted(true);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsSubmitted(false);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setUserAnswers({});
    setIsSubmitted(false);
    setShowExplanation(false);
    setIsFinished(false);
    setDifficultyFilter('All');
  };

  const score = useMemo(() => {
    return filteredQuestions.reduce((acc, q) => {
      return acc + (userAnswers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
  }, [filteredQuestions, userAnswers]);

  const progress = ((currentIndex + 1) / filteredQuestions.length) * 100;

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-12 px-4 transition-colors duration-300">
        <ScoreSummary
          score={score}
          total={filteredQuestions.length}
          onRestart={handleRestart}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900 selection:text-indigo-900 dark:selection:text-indigo-100 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight">GrammarMaster</h1>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">初中英语语法互动</p>
            </div>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-full border border-slate-100 dark:border-slate-700">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={difficultyFilter}
                onChange={(e) => {
                  setDifficultyFilter(e.target.value as any);
                  setCurrentIndex(0);
                  setUserAnswers({});
                  setIsSubmitted(false);
                }}
                className="bg-transparent text-sm font-bold text-slate-600 dark:text-slate-300 outline-none cursor-pointer"
              >
                <option value="All">全部难度</option>
                <option value="Junior">初级 (Junior)</option>
                <option value="Middle">中级 (Middle)</option>
                <option value="Senior">高级 (Senior)</option>
              </select>
            </div>

            <div className="flex flex-col items-end">
              <div className="text-sm font-black text-slate-900 dark:text-slate-100">
                {currentIndex + 1} <span className="text-slate-400 dark:text-slate-600 mx-1">/</span> {filteredQuestions.length}
              </div>
              <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">当前进度</div>
            </div>

            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all active:scale-90"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            {/* Question Header */}
            <div className="flex flex-wrap items-center gap-3">
              <span className={cn(
                "px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border",
                currentQuestion.difficulty === 'Junior' && "bg-emerald-50 text-emerald-600 border-emerald-100",
                currentQuestion.difficulty === 'Middle' && "bg-amber-50 text-amber-600 border-amber-100",
                currentQuestion.difficulty === 'Senior' && "bg-rose-50 text-rose-600 border-rose-100",
              )}>
                {currentQuestion.difficulty}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 text-xs font-black uppercase tracking-widest">
                {currentQuestion.category}
              </span>
            </div>

            {/* Sentence Display */}
            <div className="bg-white dark:bg-slate-900 rounded-[40px] p-12 shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden transition-colors duration-300">
              <div className="absolute top-0 left-0 w-2 h-full bg-indigo-500" />
              <h2 className="text-3xl md:text-4xl font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                {currentQuestion.sentence.split('______').map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className={cn(
                        "inline-flex items-center justify-center min-w-[160px] px-4 py-1 mx-2 border-b-4 transition-all duration-300",
                        userAnswers[currentQuestion.id]
                          ? "border-indigo-500 text-indigo-600 dark:text-indigo-400 font-bold"
                          : "border-slate-200 dark:border-slate-700 text-transparent"
                      )}>
                        {userAnswers[currentQuestion.id] || "\u00A0"}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </h2>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => {
                const isSelected = userAnswers[currentQuestion.id] === option;
                const isCorrect = isSubmitted && option === currentQuestion.correctAnswer;
                const isWrong = isSubmitted && isSelected && option !== currentQuestion.correctAnswer;

                return (
                  <button
                    key={option}
                    disabled={isSubmitted}
                    onClick={() => handleSelectAnswer(option)}
                    className={cn(
                      "group relative p-8 rounded-3xl border-2 text-center transition-all duration-200 active:scale-[0.98]",
                      !isSubmitted && "hover:border-indigo-500 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/20",
                      isSelected && !isSubmitted && "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/30 shadow-md",
                      !isSelected && !isSubmitted && "border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900",
                      isCorrect && "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 shadow-emerald-100 dark:shadow-none",
                      isWrong && "border-rose-500 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 shadow-rose-100 dark:shadow-none",
                      isSubmitted && !isSelected && !isCorrect && "opacity-50 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50"
                    )}
                  >
                    <span className="text-2xl font-bold">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-8">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => currentIndex > 0 && setCurrentIndex(prev => prev - 1)}
                  disabled={currentIndex === 0}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400 disabled:opacity-30 transition-all"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest hidden sm:block">
                  第 {currentIndex + 1} 题
                </div>
              </div>

              <div className="flex items-center gap-4">
                {isSubmitted ? (
                  <button
                    onClick={handleNext}
                    className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 flex items-center gap-3"
                  >
                    {currentIndex === filteredQuestions.length - 1 ? "查看最终评分" : "下一题"}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!userAnswers[currentQuestion.id]}
                    className="px-10 py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200 flex items-center gap-3"
                  >
                    提交答案
                    <Send className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Stats Footer */}
      <footer className="fixed bottom-0 inset-x-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-4 px-6 hidden md:block transition-colors duration-300">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <LayoutGrid className="w-3 h-3" />
              <span>分类: {currentQuestion.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-3 h-3" />
              <span>当前正确数: {score}</span>
            </div>
          </div>
          <div>© 2024 GrammarMaster Learning System</div>
        </div>
      </footer>

      {/* Modals */}
      <ExplanationModal
        isOpen={showExplanation}
        onClose={() => setShowExplanation(false)}
        question={currentQuestion}
        userAnswer={userAnswers[currentQuestion.id]}
        isCorrect={userAnswers[currentQuestion.id] === currentQuestion.correctAnswer}
      />
    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
