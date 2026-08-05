import React from 'react';
import { motion } from 'framer-motion';
import { TCClearanceStage, StageStatus, getStageStatusColor } from '../../../types/tc.types';
import { Check, X, Clock } from 'lucide-react';

interface WorkflowPipelineProps {
  steps: TCClearanceStage[];
  currentStepOrder?: number;
}

export function WorkflowPipeline({ steps = [], currentStepOrder = 1 }: WorkflowPipelineProps) {
  return (
    <div className="w-full overflow-x-auto py-6">
      <div className="flex items-center min-w-max px-4">
        {steps.map((step, index) => {
          const isCurrent = step.stepOrder === currentStepOrder;
          const isPast = step.stepOrder < currentStepOrder;
          
          let icon = <Clock className="w-5 h-5 text-slate-400" />;
          let bgColor = 'bg-slate-800 border-slate-600';
          
          if (step.status === StageStatus.Cleared) {
            icon = <Check className="w-5 h-5 text-emerald-400" />;
            bgColor = 'bg-emerald-500/10 border-emerald-500/50';
          } else if (step.status === StageStatus.DueMarked) {
            icon = <X className="w-5 h-5 text-amber-400" />;
            bgColor = 'bg-amber-500/10 border-amber-500/50';
          } else if (isCurrent) {
            icon = <Clock className="w-5 h-5 text-cyan-400" />;
            bgColor = 'bg-cyan-500/10 border-cyan-500 text-cyan-400';
          }

          return (
            <React.Fragment key={step.id || index}>
              <div className="relative flex flex-col items-center group">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center z-10 relative bg-[#1E293B] ${bgColor}`}
                >
                  {icon}
                </motion.div>
                
                <div className="absolute top-14 text-center w-32">
                  <p className="text-xs font-medium text-slate-200">{step.stageName || step.stageTypeLabel}</p>
                  <p className="text-[10px] text-slate-400">{step.statusLabel}</p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="w-16 h-1 mx-2 flex items-center">
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: index * 0.1 + 0.1 }}
                    className={`h-0.5 w-full origin-left ${isPast ? 'bg-emerald-500/50' : 'bg-slate-700'}`} 
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
