import React from 'react';
import { TcApplicationStep, TcApprovalHistory, TcApprovalAction } from '../../../types/tc.types';
import { Check, X, SkipForward, ArrowUpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function ApprovalTimeline({ history }: { history: TcApprovalHistory[] }) {
  return (
    <div className="space-y-4">
      {history.map((item, idx) => (
        <motion.div 
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="flex gap-4 items-start"
        >
          <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-gray-800">
            {item.action === TcApprovalAction.Approved && <Check className="w-4 h-4 text-green-500" />}
            {item.action === TcApprovalAction.Rejected && <X className="w-4 h-4 text-red-500" />}
            {item.action === TcApprovalAction.Skipped && <SkipForward className="w-4 h-4 text-blue-500" />}
            {item.action === TcApprovalAction.Submitted && <ArrowUpCircle className="w-4 h-4 text-cyan-500" />}
          </div>
          <div className="flex-1 pb-4 border-b border-gray-700/50">
            <div className="flex justify-between items-center mb-1">
              <span className="font-semibold text-white">{item.actionLabel}</span>
              <span className="text-xs text-gray-400">{new Date(item.actionAt).toLocaleString()}</span>
            </div>
            <p className="text-sm text-gray-300">by {item.actionByName} ({item.actionByRole}) at step: {item.stepName}</p>
            {item.remarks && <p className="text-sm mt-2 text-gray-400 bg-gray-800/50 p-2 rounded">{item.remarks}</p>}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
