import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Percent, TrendingUp } from 'lucide-react';
import { useExamStats } from '../hooks/useExamStats';

export const ExamStats: React.FC = () => {
  const { data: stats, isLoading } = useExamStats();

  const cards = [
    {
      title: 'Scheduled Exams',
      value: stats?.totalScheduled ?? 0,
      icon: <Calendar className="w-6 h-6 text-indigo-400" />,
      color: 'bg-indigo-500/10',
    },
    {
      title: 'Completed',
      value: stats?.totalCompleted ?? 0,
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-400" />,
      color: 'bg-emerald-500/10',
    },
    {
      title: 'Pass Rate',
      value: `${stats?.averagePassRate.toFixed(1) ?? 0}%`,
      icon: <TrendingUp className="w-6 h-6 text-cyan-400" />,
      color: 'bg-cyan-500/10',
    },
    {
      title: 'Avg Score',
      value: `${stats?.averageScorePercentage.toFixed(1) ?? 0}%`,
      icon: <Percent className="w-6 h-6 text-amber-400" />,
      color: 'bg-amber-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="bg-[#1E293B] border border-slate-700/50 rounded-xl p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-400">{card.title}</p>
              {isLoading ? (
                <div className="h-8 w-16 bg-slate-700 animate-pulse rounded mt-1" />
              ) : (
                <p className="text-2xl font-bold text-slate-100 mt-1">{card.value}</p>
              )}
            </div>
            <div className={`p-3 rounded-lg ${card.color}`}>{card.icon}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
