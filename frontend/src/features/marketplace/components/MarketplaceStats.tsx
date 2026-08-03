import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, CheckCircle, BookOpen, Smartphone } from 'lucide-react';
import { useMarketplaceStats } from '../hooks/useMarketplaceStats';
import { cn } from '../../../lib/cn';

export const MarketplaceStats: React.FC = () => {
  const { data: stats, isLoading } = useMarketplaceStats();

  const cards = [
    {
      title: 'Active Listings',
      value: stats?.activeListingsCount || 0,
      icon: ShoppingBag,
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-500/10',
    },
    {
      title: 'Total Items Sold',
      value: stats?.totalItemsSold || 0,
      icon: CheckCircle,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Books & Notes',
      value: stats?.booksNotesCount || 0,
      icon: BookOpen,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10',
    },
    {
      title: 'Electronics',
      value: stats?.electronicsCount || 0,
      icon: Smartphone,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-slate-800 animate-pulse h-28 rounded-xl border border-slate-700"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-slate-800 rounded-xl p-5 border border-slate-700/50 flex items-center shadow-lg"
        >
          <div className={cn("p-3 rounded-lg mr-4", card.bgColor, card.color)}>
            <card.icon size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">{card.title}</p>
            <p className="text-2xl font-bold text-white mt-1">{card.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
