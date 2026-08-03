import React from 'react';
import { useForm } from 'react-form'; // Note: Based on instructions, maybe use react-hook-form? I will use react-hook-form.
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { FeeInvoice, PaymentMethod, PAYMENT_METHOD_LABELS } from '../../../types/fee.types';
import { recordPaymentSchema, RecordPaymentFormData } from '../schemas/fee.schema';
import { useRecordPayment } from '../hooks/useRecordPayment';

interface RecordPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: FeeInvoice | null;
}

export const RecordPaymentModal: React.FC<RecordPaymentModalProps> = ({ isOpen, onClose, invoice }) => {
  const { mutate: recordPayment, isPending } = useRecordPayment();

  const { register, handleSubmit, formState: { errors }, reset } = useRHForm<RecordPaymentFormData>({
    resolver: zodResolver(recordPaymentSchema),
    defaultValues: {
      invoiceId: invoice?.id || '',
      amount: invoice?.dueAmount || 0,
      paymentMethod: PaymentMethod.Cash,
      transactionReference: '',
      remarks: '',
    }
  });

  React.useEffect(() => {
    if (isOpen && invoice) {
      reset({
        invoiceId: invoice.id,
        amount: invoice.dueAmount,
        paymentMethod: PaymentMethod.Cash,
        transactionReference: '',
        remarks: '',
      });
    }
  }, [isOpen, invoice, reset]);

  if (!isOpen || !invoice) return null;

  const onSubmit = (data: RecordPaymentFormData) => {
    recordPayment(data, {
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
            <h2 className="text-lg font-semibold text-white">Record Payment</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
            <div className="bg-[#0F172A] p-4 rounded-lg border border-slate-800 space-y-1">
              <div className="text-sm text-slate-400">Invoice: <span className="text-slate-200">{invoice.invoiceNumber}</span></div>
              <div className="text-sm text-slate-400">Student: <span className="text-slate-200">{invoice.studentName}</span></div>
              <div className="text-sm text-slate-400">Due Amount: <span className="text-amber-500 font-semibold">${invoice.dueAmount}</span></div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Amount Paid *</label>
              <input
                type="number"
                step="0.01"
                {...register('amount')}
                className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
              />
              {errors.amount && <p className="mt-1 text-sm text-red-500">{errors.amount.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Payment Method *</label>
              <select
                {...register('paymentMethod', { valueAsNumber: true })}
                className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
              >
                {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
              {errors.paymentMethod && <p className="mt-1 text-sm text-red-500">{errors.paymentMethod.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Transaction Ref (Optional)</label>
              <input
                type="text"
                {...register('transactionReference')}
                className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                placeholder="e.g., TXN123456789"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Remarks (Optional)</label>
              <textarea
                {...register('remarks')}
                className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500 resize-none"
                rows={3}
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
                {isPending ? 'Saving...' : 'Record Payment'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
