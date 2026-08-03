import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { generateInvoiceSchema, GenerateInvoiceFormData } from '../schemas/fee.schema';
import { useGenerateInvoice } from '../hooks/useGenerateInvoice';

interface GenerateInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GenerateInvoiceModal: React.FC<GenerateInvoiceModalProps> = ({ isOpen, onClose }) => {
  const { mutate: generateInvoice, isPending } = useGenerateInvoice();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<GenerateInvoiceFormData>({
    resolver: zodResolver(generateInvoiceSchema),
  });

  if (!isOpen) return null;

  const onSubmit = (data: GenerateInvoiceFormData) => {
    generateInvoice(data, {
      onSuccess: () => {
        onClose();
        reset();
      }
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#1E293B] border border-slate-700 rounded-xl shadow-xl w-full max-w-md overflow-hidden"
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <h2 className="text-lg font-semibold text-white">Generate Invoice</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Student ID *</label>
              <input
                type="text"
                {...register('studentId')}
                className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
              />
              {errors.studentId && <p className="mt-1 text-sm text-red-500">{errors.studentId.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Fee Structure ID *</label>
              <input
                type="text"
                {...register('feeStructureId')}
                className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
              />
              {errors.feeStructureId && <p className="mt-1 text-sm text-red-500">{errors.feeStructureId.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Due Date *</label>
              <input
                type="date"
                {...register('dueDate')}
                className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
              />
              {errors.dueDate && <p className="mt-1 text-sm text-red-500">{errors.dueDate.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Remarks (Optional)</label>
              <textarea
                {...register('remarks')}
                className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500 resize-none"
                rows={2}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
              >
                {isPending ? 'Generating...' : 'Generate Invoice'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
