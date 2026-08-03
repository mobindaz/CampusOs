import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useCreateTemplate } from '../hooks/useCreateTemplate';
import { NotificationType, NotificationChannel, NOTIFICATION_TYPE_LABELS, CHANNEL_LABELS } from '../../../types/notification.types';

export const TemplateModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const mutation = useCreateTemplate();
  const [formData, setFormData] = React.useState({
    templateCode: '', templateName: '', subject: '', body: '',
    notificationType: NotificationType.Info, channel: NotificationChannel.Email, isActive: true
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
          <h2 className="text-xl font-bold text-white">Create Template</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Code</label>
              <input type="text" required value={formData.templateCode} onChange={e => setFormData({...formData, templateCode: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
              <input type="text" required value={formData.templateName} onChange={e => setFormData({...formData, templateName: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Subject</label>
            <input type="text" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white" placeholder="e.g. Welcome {{name}}!" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Body</label>
            <textarea required rows={5} value={formData.body} onChange={e => setFormData({...formData, body: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white font-mono text-sm" />
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-700 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700">Cancel</button>
            <button type="submit" disabled={mutation.isPending} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium">
              Save Template
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
