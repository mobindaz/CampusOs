import React from 'react';
import { Notification, getNotificationTypeColor, getPriorityColor, getChannelColor, getNotificationTypeIcon, NOTIFICATION_TYPE_LABELS, PRIORITY_LABELS, CHANNEL_LABELS, TARGET_TYPE_LABELS } from '../../../types/notification.types';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

export const NotificationTableRow: React.FC<{ notification: Notification }> = ({ notification }) => {
  const IconName = getNotificationTypeIcon(notification.notificationType) as keyof typeof Icons;
  const Icon = Icons[IconName] as React.ElementType || Icons.Info;

  return (
    <motion.tr 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors"
    >
      <td className="p-4">
        <div className="flex items-center space-x-3">
          <Icon size={20} className={getNotificationTypeColor(notification.notificationType)} />
          <span className="text-white font-medium truncate max-w-[200px]">{notification.title}</span>
        </div>
      </td>
      <td className="p-4 text-slate-300">{NOTIFICATION_TYPE_LABELS[notification.notificationType]}</td>
      <td className="p-4">
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getPriorityColor(notification.priority)}`}>
          {PRIORITY_LABELS[notification.priority]}
        </span>
      </td>
      <td className="p-4">
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getChannelColor(notification.channel)}`}>
          {CHANNEL_LABELS[notification.channel]}
        </span>
      </td>
      <td className="p-4 text-slate-300">{TARGET_TYPE_LABELS[notification.targetType]}</td>
      <td className="p-4 text-slate-400 text-sm">
        {notification.sentAt ? new Date(notification.sentAt).toLocaleDateString() : 'Pending'}
      </td>
      <td className="p-4 text-right text-slate-300 font-mono">
        {notification.recipientCount.toLocaleString()}
      </td>
    </motion.tr>
  );
};
