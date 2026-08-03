import React from 'react';
import { Modal } from '../../../components/shared/Modal';
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { issueBookSchema, IssueBookFormData } from '../schemas/library.schema';
import { useIssueBook } from '../hooks/useIssueBook';
import { BookListItem } from '../../../types/library.types';

interface IssueBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: BookListItem | null;
}

export const IssueBookModal: React.FC<IssueBookModalProps> = ({ isOpen, onClose, book }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useRHForm<IssueBookFormData>({
    resolver: zodResolver(issueBookSchema),
    defaultValues: { dueDays: 14 }
  });

  const { mutate: issueBook, isPending } = useIssueBook();

  React.useEffect(() => {
    if (isOpen && book) {
      reset({ bookId: book.id, dueDays: 14, borrowerId: '', remarks: '' });
    }
  }, [isOpen, book, reset]);

  const onSubmit = (data: IssueBookFormData) => {
    issueBook(data, {
      onSuccess: () => {
        onClose();
        reset();
      }
    });
  };

  if (!book) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Issue Book">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 mb-4">
          <p className="text-sm text-slate-400">Selected Book</p>
          <p className="font-medium text-white">{book.title}</p>
          <p className="text-xs text-slate-500">ISBN: {book.isbn}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Borrower ID</label>
          <input
            {...register('borrowerId')}
            className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            placeholder="Student/Teacher ID"
          />
          {errors.borrowerId && <p className="text-red-400 text-xs mt-1">{errors.borrowerId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Due Days</label>
          <select
            {...register('dueDays')}
            className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          >
            <option value="7">7 Days</option>
            <option value="14">14 Days</option>
            <option value="30">30 Days</option>
          </select>
          {errors.dueDays && <p className="text-red-400 text-xs mt-1">{errors.dueDays.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Remarks (Optional)</label>
          <textarea
            {...register('remarks')}
            className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
            rows={3}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isPending ? 'Issuing...' : 'Issue Book'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
