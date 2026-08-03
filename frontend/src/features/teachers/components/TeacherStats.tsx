import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, GraduationCap, BookOpen, Coffee } from 'lucide-react';
import { useTeacherStats } from '../hooks/useTeacherStats';
import { cn } from '../../../lib/cn';

export const TeacherStats: React.FC = () => {
  const { data: stats, isLoading } = useTeacherStats();

  const cards = [
    { title: 'Total Faculty', value: stats?.totalTeachers ?? 0, icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
    { title: 'Active', value: stats?.activeFaculty ?? 0, icon: UserCheck, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { title: 'PhD Holders', value: stats?.phdHolders ?? 0, icon: GraduationCap, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { title: 'Professors', value: stats?.professors ?? 0, icon: BookOpen, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    { title: 'On Leave', value: stats?.onLeave ?? 0, icon: Coffee, color: 'text-rose-400', bg: 'bg-rose-400/10' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="p-4 rounded-xl bg-[#1E293B] border border-slate-700/50 shadow-lg relative overflow-hidden group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">{card.title}</p>
              {isLoading ? (
                <div className="h-8 w-16 bg-slate-700 animate-pulse rounded" />
              ) : (
                <h3 className="text-2xl font-bold text-white">{card.value}</h3>
              )}
            </div>
            <div className={cn("p-3 rounded-lg", card.bg, card.color)}>
              <card.icon size={24} />
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
        </motion.div>
      ))}
    </div>
  );
};
