import React from 'react';
import { useForm } from 'react-form'; // Actually using react-hook-form
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { fileComplaintSchema, FileComplaintFormData } from '../schemas/complaint.schema';
import { useFileComplaint } from '../hooks/useFileComplaint';
import { ComplaintCategory, ComplaintPriority, COMPLAINT_CATEGORY_LABELS, COMPLAINT_PRIORITY_LABELS } from '../../../types/complaint.types';
import { X, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FileComplaintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FileComplaintModal: React.FC<FileComplaintModalProps> = ({ isOpen, onClose }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useRHForm<FileComplaintFormData>({
    resolver: zodResolver(fileComplaintSchema)
  });
  const fileComplaint = useFileComplaint();

  const onSubmit = (data: FileComplaintFormData) => {
    fileComplaint.mutate(data, {
      onSuccess: () => {
        reset();
        onClose();
      }
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
            <h2 className="text-xl font-semibold text-white">File a New Complaint</h2>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Category</label>
                <select
                  {...register('category', { valueAsNumber: true })}
                  className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="">Select Category...</option>
                  {Object.entries(COMPLAINT_CATEGORY_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
                {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Priority</label>
                <select
                  {...register('priority', { valueAsNumber: true })}
                  className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="">Select Priority...</option>
                  {Object.entries(COMPLAINT_PRIORITY_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
                {errors.priority && <p className="text-red-400 text-xs mt-1">{errors.priority.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Title</label>
              <input
                type="text"
                {...register('title')}
                className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                placeholder="Brief summary of the issue"
              />
              {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
              <textarea
                {...register('description')}
                rows={4}
                className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                placeholder="Provide detailed information..."
              />
              {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
            </div>

            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                id="isAnonymous"
                {...register('isAnonymous')}
                className="rounded border-white/20 bg-[#0F172A] text-indigo-500 focus:ring-indigo-500 focus:ring-offset-[#1E293B]"
              />
              <label htmlFor="isAnonymous" className="text-sm text-slate-300">File anonymously (your name will be hidden from staff)</label>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={fileComplaint.isPending}
                className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {fileComplaint.isPending ? 'Submitting...' : 'Submit Ticket'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
