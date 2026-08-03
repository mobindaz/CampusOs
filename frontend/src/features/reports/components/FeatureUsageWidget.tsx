import React from 'react';
import { UserActivityMetrics } from '../../../types/reports.types';
import { motion } from 'framer-motion';

interface Props {
  data: UserActivityMetrics | undefined;
  isLoading: boolean;
}

export const FeatureUsageWidget: React.FC<Props> = ({ data, isLoading }) => {
  if (isLoading || !data) return <div className="h-64 bg-[#1E293B] rounded-xl animate-pulse" />;

  return (
    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-6">Most Used Features</h3>
      <div className="space-y-6">
        {data.mostUsedFeatures.map((f, i) => (
          <div key={f.featureName}>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white">{f.featureName}</span>
              <span className="text-slate-400">{f.accessCount} uses ({f.percentageOfTotal}%)</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: `${f.percentageOfTotal}%` }} 
                transition={{ duration: 1, delay: i * 0.1 }}
                className="h-full bg-cyan-500 rounded-full" 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
