import React from 'react';
import { motion } from 'framer-motion';
import { Bus, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { useTransportStats } from '../hooks/useTransportStats';
import { cn } from '../../../lib/cn';

export const TransportStats: React.FC = () => {
  const { data: stats, isLoading } = useTransportStats();

  const cards = [
    {
      title: 'Total Routes',
      value: stats?.totalRoutes ?? 0,
      icon: <Bus className="w-5 h-5 text-indigo-400" />,
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20'
    },
    {
      title: 'Active Buses',
      value: stats?.activeBuses ?? 0,
      icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20'
    },
    {
      title: 'Total Pass Holders',
      value: stats?.totalPassHolders ?? 0,
      icon: <Users className="w-5 h-5 text-cyan-400" />,
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20'
    },
    {
      title: 'Monthly Revenue',
      value: `₹${(stats?.monthlyRevenue ?? 0).toLocaleString()}`,
      icon: <AlertCircle className="w-5 h-5 text-amber-400" />,
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="p-5 rounded-xl bg-[#1E293B] border border-slate-800 shadow-sm relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-sm font-medium text-slate-400">{card.title}</h3>
            <div className={cn("p-2 rounded-lg border", card.bg, card.border)}>
              {card.icon}
            </div>
          </div>
          <div className="relative z-10">
            {isLoading ? (
              <div className="h-8 w-24 bg-slate-800 animate-pulse rounded" />
            ) : (
              <p className="text-2xl font-semibold text-slate-100">{card.value}</p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
