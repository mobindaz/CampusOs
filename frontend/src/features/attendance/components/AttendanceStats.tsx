import React from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { AttendanceStats as StatsType } from '../../../types/attendance.types';

interface AttendanceStatsProps {
  stats: StatsType;
  isLoading: boolean;
}

export const AttendanceStats: React.FC<AttendanceStatsProps> = ({ stats, isLoading }) => {
  const percentPresent = stats?.totalStudents > 0 
    ? Math.round((stats.presentToday / stats.totalStudents) * 100) 
    : 0;

  const cards = [
    {
      title: "Today's Present",
      value: `${percentPresent}%`,
      subtitle: `${stats?.presentToday || 0} / ${stats?.totalStudents || 0} Students`,
      icon: Users,
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-500/10'
    },
    {
      title: 'Total Present',
      value: stats?.presentToday || 0,
      subtitle: 'Recorded today',
      icon: CheckCircle,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10'
    },
    {
      title: 'Total Absent',
      value: stats?.absentToday || 0,
      subtitle: 'Recorded today',
      icon: XCircle,
      color: 'text-rose-500',
      bgColor: 'bg-rose-500/10'
    },
    {
      title: 'Shortage Alerts',
      value: stats?.shortageCount || 0,
      subtitle: 'Students < 75%',
      icon: AlertTriangle,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-[#1E293B] rounded-xl p-5 border border-slate-800"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium">{card.title}</p>
              {isLoading ? (
                <div className="h-8 w-16 bg-slate-700 animate-pulse rounded mt-2"></div>
              ) : (
                <h3 className="text-2xl font-bold text-white mt-1">{card.value}</h3>
              )}
              <p className="text-slate-500 text-xs mt-1">{card.subtitle}</p>
            </div>
            <div className={`p-3 rounded-lg ${card.bgColor} ${card.color}`}>
              <card.icon size={20} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
