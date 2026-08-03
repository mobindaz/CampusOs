import React from 'react';
import { Building2, Bed, Users, Percent } from 'lucide-react';
import { motion } from 'framer-motion';
import { HostelStats as IHostelStats } from '../../../types/hostel.types';

interface HostelStatsProps {
  stats: IHostelStats;
  isLoading: boolean;
}

export const HostelStats: React.FC<HostelStatsProps> = ({ stats, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-[#1E293B] rounded-xl p-5 border border-slate-700/50 animate-pulse h-28" />
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: 'Total Blocks',
      value: stats.totalBlocks,
      icon: <Building2 className="w-5 h-5 text-indigo-400" />,
      bg: 'bg-indigo-500/10',
    },
    {
      title: 'Total Beds',
      value: stats.totalBeds,
      icon: <Bed className="w-5 h-5 text-cyan-400" />,
      bg: 'bg-cyan-500/10',
    },
    {
      title: 'Occupied Beds',
      value: stats.occupiedBeds,
      icon: <Users className="w-5 h-5 text-emerald-400" />,
      bg: 'bg-emerald-500/10',
    },
    {
      title: 'Occupancy Rate',
      value: `${stats.occupancyRate.toFixed(1)}%`,
      icon: <Percent className="w-5 h-5 text-amber-400" />,
      bg: 'bg-amber-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-[#1E293B] rounded-xl p-5 border border-slate-700/50 flex items-center justify-between shadow-lg"
        >
          <div>
            <p className="text-sm font-medium text-slate-400">{card.title}</p>
            <h3 className="text-2xl font-bold text-white mt-1">{card.value}</h3>
          </div>
          <div className={`p-3 rounded-lg ${card.bg}`}>
            {card.icon}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
