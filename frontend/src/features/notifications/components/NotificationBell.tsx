import React from 'react';
import { Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { useUnreadCount } from '../hooks/useUnreadCount';
import { useNavigate } from 'react-router-dom';

export const NotificationBell: React.FC<{ userId: string }> = ({ userId }) => {
  const { data } = useUnreadCount(userId);
  const navigate = useNavigate();

  return (
    <button 
      onClick={() => navigate('/notifications')}
      className="relative p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-slate-800"
    >
      <Bell size={20} />
      {data && data.unreadCount > 0 && (
        <motion.span 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-slate-900"
        >
          {data.unreadCount > 99 ? '99+' : data.unreadCount}
        </motion.span>
      )}
    </button>
  );
};
