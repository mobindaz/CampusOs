import React from 'react';
import { RevenueAnalytics } from '../../../types/reports.types';
import { motion } from 'framer-motion';

interface Props {
  data: RevenueAnalytics | undefined;
  isLoading: boolean;
}

export const RevenueAnalyticsWidget: React.FC<Props> = ({ data, isLoading }) => {
  if (isLoading || !data) return <div className="h-96 bg-[#1E293B] rounded-xl animate-pulse" />;

  return (
    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Revenue Overview</h3>
        <div className="text-right">
          <p className="text-2xl font-bold text-emerald-400">₹{data.totalRevenueCollected.toLocaleString()}</p>
          <p className="text-xs text-slate-400">Total Collected</p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-4">Revenue by Fee Type</h4>
          <div className="space-y-4">
            {data.revenueByFeeType.map((fee, i) => (
              <motion.div key={fee.feeType} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white">{fee.feeType}</span>
                  <span className="text-slate-300">₹{fee.amount.toLocaleString()} ({fee.percentage}%)</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${fee.percentage}%` }} 
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-emerald-500 rounded-full" 
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
