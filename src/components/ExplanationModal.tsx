import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, AlertCircle, BookOpen, ChevronRight } from 'lucide-react';
import { Type } from '../types';
import Markdown from 'react-markdown';

interface ExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: Type.Question;
  userAnswer: string;
  isCorrect: boolean;
}

export const ExplanationModal: React.FC<ExplanationModalProps> = ({
  isOpen,
  onClose,
  question,
  userAnswer,
  isCorrect,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl z-[60] overflow-hidden border border-slate-100 dark:border-slate-800"
          >
            <div className={isCorrect ? "bg-emerald-500 p-6 text-white" : "bg-rose-500 p-6 text-white"}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="w-8 h-8" />
                  ) : (
                    <AlertCircle className="w-8 h-8" />
                  )}
                  <div>
                    <h3 className="text-xl font-bold">
                      {isCorrect ? "回答正确！" : "回答错误"}
                    </h3>
                    <p className="opacity-90 text-sm">
                      {isCorrect ? "太棒了，继续保持！" : "别灰心，看看解析学习一下。"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-8 max-h-[70vh] overflow-y-auto">
              <div className="space-y-8">
                {/* Answer Comparison */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">你的选择</span>
                    <span className={isCorrect ? "text-lg font-semibold text-emerald-600 dark:text-emerald-400" : "text-lg font-semibold text-rose-600 dark:text-rose-400"}>
                      {userAnswer}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800">
                    <span className="text-xs font-bold text-emerald-400 dark:text-emerald-500 uppercase tracking-wider block mb-1">正确答案</span>
                    <span className="text-lg font-semibold text-emerald-700 dark:text-emerald-300">
                      {question.correctAnswer}
                    </span>
                  </div>
                </div>

                {/* Analysis Section */}
                <section>
                  <div className="flex items-center gap-2 mb-3 text-slate-800 dark:text-slate-200 font-bold">
                    <BookOpen className="w-5 h-5 text-indigo-500" />
                    <h4>题目解析</h4>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 text-slate-600 dark:text-slate-400 leading-relaxed border border-slate-100 dark:border-slate-800">
                    {question.explanation.analysis}
                  </div>
                </section>

                {/* Grammar Rule */}
                <section>
                  <div className="flex items-center gap-2 mb-3 text-slate-800 dark:text-slate-200 font-bold">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-[10px] text-indigo-600 dark:text-indigo-400">R</div>
                    <h4>语法规则</h4>
                  </div>
                  <div className="bg-indigo-50/50 dark:bg-indigo-900/20 rounded-2xl p-5 text-slate-700 dark:text-slate-300 border border-indigo-100/50 dark:border-indigo-800/50">
                    <p className="font-medium text-indigo-900 dark:text-indigo-300 mb-2">{question.explanation.rule}</p>
                    <div className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400 italic">
                      <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <p>例句：{question.explanation.example}</p>
                    </div>
                  </div>
                </section>

                {/* Common Mistakes */}
                <section>
                  <div className="flex items-center gap-2 mb-3 text-slate-800 dark:text-slate-200 font-bold">
                    <div className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center text-[10px] text-amber-600 dark:text-amber-400">!</div>
                    <h4>常见误区</h4>
                  </div>
                  <div className="bg-amber-50/50 dark:bg-amber-900/20 rounded-2xl p-5 text-amber-900 dark:text-amber-300 border border-amber-100/50 dark:border-amber-800/50 text-sm">
                    {question.explanation.commonMistake}
                  </div>
                </section>
              </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={onClose}
                className="px-8 py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-2xl hover:bg-slate-800 dark:hover:bg-white transition-all active:scale-95"
              >
                我知道了
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
