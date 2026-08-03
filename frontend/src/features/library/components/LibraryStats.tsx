import React from 'react';
import { Book, Copy, ArrowRightLeft, AlertTriangle, DollarSign } from 'lucide-react';
import { useLibraryStats } from '../hooks/useLibraryStats';
import { motion } from 'framer-motion';

export const LibraryStats: React.FC = () => {
  const { data: stats, isLoading } = useLibraryStats();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-[#1E293B] border border-slate-800 rounded-xl p-4 animate-pulse h-28" />
        ))}
      </div>
    );
  }

  const statCards = [
    { label: 'Total Titles', value: stats?.totalBooks || 0, icon: <Book className="w-5 h-5 text-indigo-400" />, bg: 'bg-indigo-500/10' },
    { label: 'Total Copies', value: stats?.totalCopies || 0, icon: <Copy className="w-5 h-5 text-blue-400" />, bg: 'bg-blue-500/10' },
    { label: 'Issued Books', value: stats?.issuedCount || 0, icon: <ArrowRightLeft className="w-5 h-5 text-emerald-400" />, bg: 'bg-emerald-500/10' },
    { label: 'Overdue Alerts', value: stats?.overdueAlerts || 0, icon: <AlertTriangle className="w-5 h-5 text-amber-400" />, bg: 'bg-amber-500/10' },
    { label: 'Fine Collected', value: `$${stats?.fineCollected || 0}`, icon: <DollarSign className="w-5 h-5 text-rose-400" />, bg: 'bg-rose-500/10' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {statCards.map((card, idx) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-[#1E293B] border border-slate-800 rounded-xl p-4 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-slate-400 font-medium mb-1">{card.label}</p>
            <h3 className="text-2xl font-bold text-white">{card.value}</h3>
          </div>
          <div className={`p-3 rounded-lg ${card.bg}`}>
            {card.icon}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
