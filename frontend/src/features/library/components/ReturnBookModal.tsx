import React from 'react';
import { Modal } from '../../../components/shared/Modal';
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { returnBookSchema, ReturnBookFormData } from '../schemas/library.schema';
import { useReturnBook } from '../hooks/useReturnBook';
import { BookIssue } from '../../../types/library.types';

interface ReturnBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  issue: BookIssue | null;
}

export const ReturnBookModal: React.FC<ReturnBookModalProps> = ({ isOpen, onClose, issue }) => {
  const { register, handleSubmit, watch, reset } = useRHForm<ReturnBookFormData>({
    resolver: zodResolver(returnBookSchema),
    defaultValues: { returnDate: new Date().toISOString().split('T')[0], payFine: false }
  });

  const { mutate: returnBook, isPending } = useReturnBook();

  React.useEffect(() => {
    if (isOpen && issue) {
      reset({ returnDate: new Date().toISOString().split('T')[0], payFine: false, remarks: '' });
    }
  }, [isOpen, issue, reset]);

  const onSubmit = (data: ReturnBookFormData) => {
    if (!issue) return;
    returnBook({ issueId: issue.id, ...data }, {
      onSuccess: () => {
        onClose();
        reset();
      }
    });
  };

  if (!issue) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Return Book">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 mb-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-400">Book</p>
            <p className="font-medium text-white">{issue.bookTitle}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Borrower</p>
            <p className="font-medium text-white">{issue.borrowerName}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Issue Date</p>
            <p className="text-sm text-slate-300">{new Date(issue.issueDate).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Due Date</p>
            <p className={`text-sm font-medium ${new Date() > new Date(issue.dueDate) ? 'text-red-400' : 'text-slate-300'}`}>
              {new Date(issue.dueDate).toLocaleDateString()}
            </p>
          </div>
        </div>

        {issue.fineAmount > 0 && (
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="text-rose-400 font-medium">Overdue Fine Pending</p>
              <p className="text-sm text-rose-300/80">This book is overdue.</p>
            </div>
            <p className="text-xl font-bold text-rose-500">${issue.fineAmount}</p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Return Date</label>
          <input
            type="date"
            {...register('returnDate')}
            className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {issue.fineAmount > 0 && (
          <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer p-2 bg-slate-800/30 rounded-lg border border-slate-700">
            <input
              type="checkbox"
              {...register('payFine')}
              className="rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500"
            />
            <span>Fine Paid (${issue.fineAmount})</span>
          </label>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Remarks</label>
          <textarea
            {...register('remarks')}
            className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            rows={2}
            placeholder="Any damage or notes?"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={isPending} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors disabled:opacity-50">
            {isPending ? 'Processing...' : 'Confirm Return'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
