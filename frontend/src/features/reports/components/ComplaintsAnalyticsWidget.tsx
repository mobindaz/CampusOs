import React from 'react';
import { ComplaintsAnalytics } from '../../../types/reports.types';
import { motion } from 'framer-motion';

interface Props {
  data: ComplaintsAnalytics | undefined;
  isLoading: boolean;
}

export const ComplaintsAnalyticsWidget: React.FC<Props> = ({ data, isLoading }) => {
  if (isLoading || !data) return <div className="h-96 bg-[#1E293B] rounded-xl animate-pulse" />;

  return (
    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Complaints & SLA</h3>
        <div className="text-right">
          <p className="text-2xl font-bold text-rose-400">{data.pendingCount}</p>
          <p className="text-xs text-slate-400">Pending Complaints</p>
        </div>
      </div>

      <div className="flex justify-center mb-8">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
            <motion.circle 
              cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent"
              strokeDasharray={377}
              initial={{ strokeDashoffset: 377 }}
              animate={{ strokeDashoffset: 377 - (377 * data.resolutionSlaPercentage) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={data.resolutionSlaPercentage >= 90 ? "text-emerald-500" : data.resolutionSlaPercentage >= 75 ? "text-amber-500" : "text-rose-500"} 
            />
          </svg>
          <div className="absolute text-center">
            <span className="text-2xl font-bold text-white">{data.resolutionSlaPercentage}%</span>
            <span className="block text-xs text-slate-400">SLA Met</span>
          </div>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium text-slate-400 mb-4">Category Breakdown</h4>
        <div className="space-y-4">
          {data.categoryBreakdown.map((cat, i) => (
            <motion.div key={cat.category} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white">{cat.category}</span>
                <span className="text-slate-300">{cat.count} ({cat.percentage}%)</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: `${cat.percentage}%` }} 
                  transition={{ duration: 1 }}
                  className="h-full bg-indigo-500 rounded-full" 
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
