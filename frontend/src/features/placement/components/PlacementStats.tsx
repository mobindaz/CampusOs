import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Building2, Briefcase } from 'lucide-react';
import { usePlacementStats } from '../hooks/usePlacementStats';

export const PlacementStats = () => {
  const { data: stats, isLoading } = usePlacementStats();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-[#1E293B] p-6 rounded-xl border border-slate-800/50 animate-pulse h-32" />
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: 'Highest Package',
      value: `${stats?.highestPackageLpa || 0} LPA`,
      icon: TrendingUp,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10'
    },
    {
      title: 'Average Package',
      value: `${stats?.averagePackageLpa || 0} LPA`,
      icon: Briefcase,
      color: 'text-indigo-400',
      bg: 'bg-indigo-400/10'
    },
    {
      title: 'Students Placed',
      value: stats?.totalStudentsPlaced || 0,
      icon: Users,
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10'
    },
    {
      title: 'Partner Companies',
      value: stats?.partnerCompaniesVisited || 0,
      icon: Building2,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statCards.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-[#1E293B] p-6 rounded-xl border border-slate-800/50 flex items-center justify-between"
        >
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">{stat.title}</p>
            <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
          </div>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg}`}>
            <stat.icon className={`w-6 h-6 ${stat.color}`} />
          </div>
        </motion.div>
      ))}
    </div>
  );
};
