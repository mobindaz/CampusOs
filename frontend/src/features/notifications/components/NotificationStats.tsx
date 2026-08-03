import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Send, CheckCircle, Radio } from 'lucide-react';
import { useNotificationStats } from '../hooks/useNotificationStats';

export const NotificationStats: React.FC = () => {
  const { data: stats, isLoading } = useNotificationStats();

  if (isLoading || !stats) {
    return <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-pulse">
      {[1,2,3,4].map(i => <div key={i} className="h-24 bg-slate-800 rounded-xl" />)}
    </div>;
  }

  const cards = [
    { title: 'Total Sent', value: stats.totalNotifications, icon: Bell, color: 'text-indigo-400' },
    { title: 'Sent Today', value: stats.totalSentToday, icon: Send, color: 'text-cyan-400' },
    { title: 'Unread Global', value: stats.totalUnreadGlobal, icon: CheckCircle, color: 'text-amber-400' },
    { title: 'Broadcasts', value: stats.totalBroadcasts, icon: Radio, color: 'text-fuchsia-400' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {cards.map((card, i) => (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          key={card.title} 
          className="bg-slate-800 p-5 rounded-xl border border-slate-700 flex items-center shadow-lg"
        >
          <div className={`p-3 rounded-lg bg-slate-900/50 mr-4 ${card.color}`}>
            <card.icon size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">{card.title}</p>
            <p className="text-2xl font-bold text-white">{card.value.toLocaleString()}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
