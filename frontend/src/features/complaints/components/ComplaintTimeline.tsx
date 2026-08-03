import React from 'react';
import { ComplaintTimelineEvent } from '../../../types/complaint.types';
import { CheckCircle2, MessageSquare, Clock, UserCheck } from 'lucide-react';
import { cn } from '../../../lib/cn';

interface ComplaintTimelineProps {
  events: ComplaintTimelineEvent[];
}

export const ComplaintTimeline: React.FC<ComplaintTimelineProps> = ({ events }) => {
  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {events.map((event, eventIdx) => {
          const isLast = eventIdx === events.length - 1;
          
          let Icon = Clock;
          let iconBg = 'bg-slate-500/20 text-slate-400';
          
          if (event.action.includes('Created')) {
            Icon = Clock;
            iconBg = 'bg-cyan-500/20 text-cyan-400';
          } else if (event.action.includes('Status')) {
            Icon = CheckCircle2;
            iconBg = 'bg-indigo-500/20 text-indigo-400';
          } else if (event.action.includes('Assigned')) {
            Icon = UserCheck;
            iconBg = 'bg-amber-500/20 text-amber-400';
          } else if (event.action.includes('Comment')) {
            Icon = MessageSquare;
            iconBg = 'bg-emerald-500/20 text-emerald-400';
          }

          return (
            <li key={event.id}>
              <div className="relative pb-8">
                {!isLast && (
                  <span className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-white/10" aria-hidden="true" />
                )}
                <div className="relative flex items-start space-x-3">
                  <div className={cn("relative px-1", iconBg, "rounded-full p-2 border border-white/5 ring-4 ring-[#1E293B]")}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1 py-1.5">
                    <div className="text-sm text-slate-300">
                      <span className="font-medium text-white mr-2">{event.performedBy}</span>
                      {event.action}
                    </div>
                    {event.details && (
                      <div className="mt-2 text-sm text-slate-400 bg-white/5 rounded-lg p-3 border border-white/5">
                        {event.details}
                      </div>
                    )}
                    <div className="mt-2 text-xs text-slate-500">
                      {new Date(event.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
