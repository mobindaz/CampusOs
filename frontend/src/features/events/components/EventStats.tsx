import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Activity, CheckCircle2, CheckSquare, TrendingUp } from 'lucide-react';
import { EventStats as EventStatsType } from '../../../types/event.types';

interface EventStatsProps {
  stats?: EventStatsType;
  isLoading?: boolean;
}

export const EventStats: React.FC<EventStatsProps> = ({ stats, isLoading }) => {
  const cards = [
    { label: 'Total Events', value: stats?.totalEvents || 0, icon: Calendar, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
    { label: 'Upcoming', value: stats?.upcomingEvents || 0, icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    { label: 'Ongoing', value: stats?.ongoingEvents || 0, icon: TrendingUp, color: 'text-fuchsia-400', bg: 'bg-fuchsia-400/10' },
    { label: 'Completed', value: stats?.completedEvents || 0, icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Registrations', value: stats?.totalRegistrations || 0, icon: Users, color: 'text-orange-400', bg: 'bg-orange-400/10' },
    { label: 'Avg Attendance', value: `${stats?.averageAttendanceRate || 0}%`, icon: CheckSquare, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {cards.map((card, idx) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-[#1E293B] border border-gray-800 rounded-xl p-4 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">{card.label}</span>
            <div className={`p-1.5 rounded-lg ${card.bg}`}>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </div>
          </div>
          {isLoading ? (
            <div className="h-8 w-16 bg-gray-700 rounded animate-pulse" />
          ) : (
            <span className="text-2xl font-bold text-gray-50">{card.value}</span>
          )}
        </motion.div>
      ))}
    </div>
  );
};
