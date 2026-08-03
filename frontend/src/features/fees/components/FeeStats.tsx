import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, AlertCircle, Clock } from 'lucide-react';
import { FeeStats as FeeStatsType } from '../../../types/fee.types';
import { cn } from '../../../lib/cn';

interface FeeStatsProps {
  stats?: FeeStatsType;
  isLoading?: boolean;
}

export const FeeStats: React.FC<FeeStatsProps> = ({ stats, isLoading }) => {
  const formatCurrency = (amount: number = 0) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const cards = [
    {
      title: 'Total Billed',
      value: formatCurrency(stats?.totalBilled),
      icon: <DollarSign className="w-5 h-5 text-indigo-400" />,
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
    },
    {
      title: 'Total Collected',
      value: formatCurrency(stats?.totalCollected),
      icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
    },
    {
      title: 'Pending Dues',
      value: formatCurrency(stats?.pendingDues),
      icon: <Clock className="w-5 h-5 text-amber-400" />,
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
    },
    {
      title: 'Overdue Amount',
      value: formatCurrency(stats?.overdueAmount),
      icon: <AlertCircle className="w-5 h-5 text-red-400" />,
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="bg-[#1E293B] border border-slate-700/50 rounded-xl p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-400">{card.title}</p>
              {isLoading ? (
                <div className="h-7 w-24 bg-slate-700/50 rounded animate-pulse" />
              ) : (
                <p className="text-2xl font-bold text-slate-100">{card.value}</p>
              )}
            </div>
            <div className={cn("p-3 rounded-lg border", card.bg, card.border)}>
              {card.icon}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
