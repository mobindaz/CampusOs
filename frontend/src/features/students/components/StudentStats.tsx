import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, Home, UserPlus } from 'lucide-react';
import { StudentStats as StudentStatsType } from '../../../types/student.types';
import { cn } from '../../../lib/cn';

interface StudentStatsProps {
  stats?: StudentStatsType;
  isLoading: boolean;
}

function Counter({ to, duration = 1000 }: { to: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = time - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      setCount(Math.floor(to * (1 - Math.pow(1 - percentage, 3))));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [to, duration]);

  return <span>{count}</span>;
}

export function StudentStats({ stats, isLoading }: StudentStatsProps) {
  const cards = [
    { label: 'Total Students', value: stats?.totalStudents || 0, icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
    { label: 'Active Students', value: stats?.activeStudents || 0, icon: UserCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    { label: 'Hostel Residents', value: stats?.hostelResidents || 0, icon: Home, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
    { label: 'New This Month', value: stats?.newThisMonth || 0, icon: UserPlus, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, idx) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className={cn("p-6 rounded-2xl border bg-[#1E293B] flex items-center justify-between", card.border)}
        >
          <div>
            <p className="text-sm text-gray-400 mb-1">{card.label}</p>
            <h3 className="text-3xl font-bold text-white">
              {isLoading ? <span className="opacity-50">...</span> : <Counter to={card.value} />}
            </h3>
          </div>
          <div className={cn("p-3 rounded-xl", card.bg, card.color)}>
            <card.icon className="w-6 h-6" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
