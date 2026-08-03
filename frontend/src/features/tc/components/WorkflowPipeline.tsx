import React from 'react';
import { motion } from 'framer-motion';
import { TcApplicationStep, TcStepStatus, getTcStepStatusColor } from '../../../types/tc.types';
import { Check, X, Clock, ChevronRight } from 'lucide-react';

interface WorkflowPipelineProps {
  steps: TcApplicationStep[];
  currentStepOrder: number;
}

export function WorkflowPipeline({ steps, currentStepOrder }: WorkflowPipelineProps) {
  return (
    <div className="w-full overflow-x-auto py-6">
      <div className="flex items-center min-w-max px-4">
        {steps.map((step, index) => {
          const isCurrent = step.stepOrder === currentStepOrder;
          const isPast = step.stepOrder < currentStepOrder;
          
          let icon = <Clock className="w-5 h-5 text-gray-400" />;
          let bgColor = 'bg-gray-800 border-gray-600';
          
          if (step.status === TcStepStatus.Approved) {
            icon = <Check className="w-5 h-5 text-green-500" />;
            bgColor = 'bg-green-500/10 border-green-500/50';
          } else if (step.status === TcStepStatus.Rejected) {
            icon = <X className="w-5 h-5 text-red-500" />;
            bgColor = 'bg-red-500/10 border-red-500/50';
          } else if (isCurrent) {
            icon = <Clock className="w-5 h-5 text-yellow-500" />;
            bgColor = 'bg-yellow-500/10 border-yellow-500 text-yellow-500';
          }

          return (
            <React.Fragment key={step.id}>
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
                  <p className="text-xs font-medium text-gray-200">{step.stepName}</p>
                  <p className="text-[10px] text-gray-500">{step.statusLabel}</p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="w-16 h-1 mx-2 flex items-center">
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: index * 0.1 + 0.1 }}
                    className={`h-0.5 w-full origin-left ${isPast ? 'bg-green-500/50' : 'bg-gray-700'}`} 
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
