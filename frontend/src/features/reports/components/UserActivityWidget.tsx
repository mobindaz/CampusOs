import React from 'react';
import { UserActivityMetrics } from '../../../types/reports.types';
import { motion } from 'framer-motion';

interface Props {
  data: UserActivityMetrics | undefined;
  isLoading: boolean;
}

export const UserActivityWidget: React.FC<Props> = ({ data, isLoading }) => {
  if (isLoading || !data) return <div className="h-96 bg-[#1E293B] rounded-xl animate-pulse" />;

  return (
    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-6">User Activity Rankings</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-4">Most Active Students</h4>
          <div className="space-y-4">
            {data.mostActiveStudents.map((s, i) => (
              <motion.div key={s.studentId} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center justify-between p-3 rounded-lg bg-[#0F172A]">
                <div>
                  <p className="text-white font-medium text-sm">{s.fullName}</p>
                  <p className="text-xs text-slate-400">{s.departmentName}</p>
                </div>
                <div className="text-right">
                  <p className="text-cyan-400 font-bold">{s.activityScore}</p>
                  <p className="text-xs text-slate-500">Score</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-4">Inactive Students (Needs Attention)</h4>
          <div className="space-y-4">
            {data.inactiveStudents.map((s, i) => (
              <motion.div key={s.studentId} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center justify-between p-3 rounded-lg bg-[#0F172A] border border-rose-500/20">
                <div>
                  <p className="text-white font-medium text-sm">{s.fullName}</p>
                  <p className="text-xs text-slate-400">{s.departmentName}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-rose-500/10 text-rose-500">
                    {s.inactiveDaysCount} days inactive
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
