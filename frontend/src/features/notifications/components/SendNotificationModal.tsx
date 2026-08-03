import React from 'react';
import { useForm } from 'react-form-hooks'; // Assume standard setup, falling back to basic if needed
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useCreateNotification } from '../hooks/useCreateNotification';
import { NotificationType, NotificationPriority, NotificationChannel, NotificationTargetType, NOTIFICATION_TYPE_LABELS, PRIORITY_LABELS, CHANNEL_LABELS, TARGET_TYPE_LABELS } from '../../../types/notification.types';

export const SendNotificationModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const mutation = useCreateNotification();
  const [formData, setFormData] = React.useState({
    title: '', message: '', notificationType: NotificationType.Info,
    priority: NotificationPriority.Normal, channel: NotificationChannel.InApp,
    targetType: NotificationTargetType.Everyone
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData as any, { onSuccess: onClose });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-800 rounded-xl max-w-2xl w-full border border-slate-700 shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">Send Notification</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
            <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Message</label>
            <textarea required rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Type</label>
              <select value={formData.notificationType} onChange={e => setFormData({...formData, notificationType: Number(e.target.value)})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white">
                {Object.entries(NOTIFICATION_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Priority</label>
              <select value={formData.priority} onChange={e => setFormData({...formData, priority: Number(e.target.value)})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white">
                {Object.entries(PRIORITY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-700 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700">Cancel</button>
            <button type="submit" disabled={mutation.isPending} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium">
              {mutation.isPending ? 'Sending...' : 'Send Notification'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
