import React from 'react';
import { TCHistoryLog } from '../../../types/tc.types';
import { Check, X, SkipForward, ArrowUpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function ApprovalTimeline({ history = [] }: { history: TCHistoryLog[] }) {
  return (
    <div className="space-y-4">
      {history.map((item, idx) => {
        const actionText = item.action || 'Updated';
        const isApproved = actionText.toLowerCase().includes('clear') || actionText.toLowerCase().includes('approve');
        const isRejected = actionText.toLowerCase().includes('due') || actionText.toLowerCase().includes('reject');

        return (
          <motion.div 
            key={item.id || idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex gap-4 items-start"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-slate-800 border border-white/10">
              {isApproved && <Check className="w-4 h-4 text-emerald-400" />}
              {isRejected && <X className="w-4 h-4 text-amber-400" />}
              {!isApproved && !isRejected && <ArrowUpCircle className="w-4 h-4 text-cyan-400" />}
            </div>
            <div className="flex-1 pb-4 border-b border-white/5">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-white">{item.action}</span>
                <span className="text-xs text-slate-400">{item.timestamp ? new Date(item.timestamp).toLocaleString() : ''}</span>
              </div>
              <p className="text-sm text-slate-300">by {item.performedByName || 'System'}</p>
              {item.details && <p className="text-sm mt-2 text-slate-400 bg-slate-800/50 p-2.5 rounded-lg border border-white/5">{item.details}</p>}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
