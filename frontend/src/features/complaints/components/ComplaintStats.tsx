import React from 'react';
import { useComplaintStats } from '../hooks/useComplaintStats';
import { AlertCircle, CheckCircle2, Clock, Ticket } from 'lucide-react';
import { motion } from 'framer-motion';

export const ComplaintStats: React.FC = () => {
  const { data: stats, isLoading } = useComplaintStats();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-[#1E293B] animate-pulse h-24 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const items = [
    { title: 'Total Open', value: stats.totalOpen, icon: Ticket, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { title: 'In Progress', value: stats.inProgress, icon: Clock, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { title: 'Resolved Rate', value: `${stats.resolvedRatePercent}%`, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Urgent Alerts', value: stats.urgentAlerts, icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={index}
            className="bg-[#1E293B] border border-white/5 rounded-xl p-5 flex items-center justify-between"
          >
            <div>
              <p className="text-slate-400 text-sm font-medium">{item.title}</p>
              <h3 className="text-2xl font-bold text-white mt-1">{item.value}</h3>
            </div>
            <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${item.bg} ${item.color}`}>
              <Icon className="w-6 h-6" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
