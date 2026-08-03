import React from 'react';
import { useUserNotifications } from '../hooks/useUserNotifications';
import { useMarkAsRead } from '../hooks/useMarkAsRead';
import { useMarkAllAsRead } from '../hooks/useMarkAllAsRead';
import { getNotificationTypeIcon, getNotificationTypeColor, getPriorityColor, PRIORITY_LABELS } from '../../../types/notification.types';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

export const NotificationInbox: React.FC<{ userId: string }> = ({ userId }) => {
  const { data, isLoading } = useUserNotifications(userId, { pageSize: 50 });
  const markAsRead = useMarkAsRead();
  const markAll = useMarkAllAsRead();

  if (isLoading) return <div className="text-slate-400 p-8 text-center">Loading inbox...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Your Notifications</h2>
        <button onClick={() => markAll.mutate(userId)} className="text-sm text-indigo-400 hover:text-indigo-300">
          Mark all as read
        </button>
      </div>
      
      <div className="space-y-3">
        {data?.items.map(n => {
          const IconName = getNotificationTypeIcon(n.notificationType) as keyof typeof Icons;
          const Icon = Icons[IconName] as React.ElementType || Icons.Info;
          return (
            <motion.div 
              key={n.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl border ${n.isRead ? 'bg-slate-900 border-slate-800' : 'bg-slate-800 border-indigo-500/30'} flex gap-4`}
              onClick={() => !n.isRead && markAsRead.mutate(n.id)}
            >
              <div className={`mt-1 ${getNotificationTypeColor(n.notificationType)}`}>
                <Icon size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className={`text-lg ${n.isRead ? 'text-slate-300' : 'text-white font-bold'}`}>{n.notificationTitle}</h4>
                  <span className="text-xs text-slate-500">{new Date(n.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-slate-400 mt-1 line-clamp-2">{n.notificationMessage}</p>
                <div className="mt-3 flex gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${getPriorityColor(n.priority)}`}>
                    {PRIORITY_LABELS[n.priority]}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
        {(!data?.items || data.items.length === 0) && (
          <div className="text-center p-12 text-slate-500 bg-slate-900/50 rounded-xl border border-slate-800">
            You have no notifications.
          </div>
        )}
      </div>
    </div>
  );
};
