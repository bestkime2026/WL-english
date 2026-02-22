import React from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, ArrowRight, ExternalLink, BookOpen } from 'lucide-react';
import { Type } from '../types';

interface ScoreSummaryProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export const ScoreSummary: React.FC<ScoreSummaryProps> = ({ score, total, onRestart }) => {
  const percentage = Math.round((score / total) * 100);

  const getFeedback = () => {
    if (percentage === 100) return { title: "完美！", message: "你已经完全掌握了这些语法点！", color: "text-emerald-500 dark:text-emerald-400" };
    if (percentage >= 80) return { title: "优秀！", message: "表现非常出色，继续加油！", color: "text-blue-500 dark:text-blue-400" };
    if (percentage >= 60) return { title: "不错！", message: "及格了，再多练习一下会更好。", color: "text-amber-500 dark:text-amber-400" };
    return { title: "加油！", message: "基础还需要巩固，多看看解析哦。", color: "text-rose-500 dark:text-rose-400" };
  };

  const feedback = getFeedback();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-[40px] shadow-xl overflow-hidden border border-slate-100 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="p-12 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-full mb-8">
          <Trophy className="w-12 h-12 text-indigo-500 dark:text-indigo-400" />
        </div>

        <h2 className={`text-4xl font-black mb-2 ${feedback.color}`}>{feedback.title}</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 text-lg">{feedback.message}</p>

        <div className="flex items-center justify-center gap-12 mb-12">
          <div>
            <div className="text-5xl font-black text-slate-900 dark:text-slate-100 mb-1">{score}/{total}</div>
            <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">最终得分</div>
          </div>
          <div className="w-px h-16 bg-slate-100 dark:bg-slate-800" />
          <div>
            <div className="text-5xl font-black text-slate-900 dark:text-slate-100 mb-1">{percentage}%</div>
            <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">正确率</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl text-left border border-slate-100 dark:border-slate-800">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
              推荐复习
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center justify-between group cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400">
                <span>非谓语动词详解</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
              <li className="flex items-center justify-between group cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400">
                <span>定语从句引导词辨析</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
            </ul>
          </div>
          <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl text-left border border-indigo-100 dark:border-indigo-800">
            <h4 className="font-bold text-indigo-900 dark:text-indigo-300 mb-2">学习小贴士</h4>
            <p className="text-sm text-indigo-700 dark:text-indigo-400 leading-relaxed">
              语法学习重在语感，建议每天大声朗读 5 个经典复合句。
            </p>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-black rounded-3xl hover:bg-slate-800 dark:hover:bg-white transition-all active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-slate-200 dark:shadow-none"
        >
          <RotateCcw className="w-5 h-5" />
          重新开始练习
        </button>
      </div>
    </motion.div>
  );
};
