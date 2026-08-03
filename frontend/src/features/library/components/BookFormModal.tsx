import React from 'react';
import { Modal } from '../../../components/shared/Modal';
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createBookSchema, CreateBookFormData } from '../schemas/library.schema';
import { useCreateBook } from '../hooks/useCreateBook';
import { useUpdateBook } from '../hooks/useUpdateBook';
import { BookListItem, BookCategory, BOOK_CATEGORY_LABELS } from '../../../types/library.types';

interface BookFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookToEdit?: BookListItem | null;
}

export const BookFormModal: React.FC<BookFormModalProps> = ({ isOpen, onClose, bookToEdit }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useRHForm<CreateBookFormData>({
    resolver: zodResolver(createBookSchema)
  });

  const { mutate: createBook, isPending: isCreating } = useCreateBook();
  const { mutate: updateBook, isPending: isUpdating } = useUpdateBook();

  React.useEffect(() => {
    if (isOpen) {
      if (bookToEdit) {
        reset({ ...bookToEdit });
      } else {
        reset({ category: BookCategory.Textbook, totalCopies: 1 });
      }
    }
  }, [isOpen, bookToEdit, reset]);

  const onSubmit = (data: CreateBookFormData) => {
    if (bookToEdit) {
      updateBook({ id: bookToEdit.id, payload: data }, { onSuccess: onClose });
    } else {
      createBook(data, { onSuccess: onClose });
    }
  };

  const isPending = isCreating || isUpdating;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={bookToEdit ? 'Edit Book' : 'Add New Book'} size="lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
            <input {...register('title')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-indigo-500" />
            {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Author</label>
            <input {...register('author')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-indigo-500" />
            {errors.author && <p className="text-red-400 text-xs mt-1">{errors.author.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">ISBN</label>
            <input {...register('isbn')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-indigo-500" />
            {errors.isbn && <p className="text-red-400 text-xs mt-1">{errors.isbn.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Publisher</label>
            <input {...register('publisher')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-indigo-500" />
            {errors.publisher && <p className="text-red-400 text-xs mt-1">{errors.publisher.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Category</label>
            <select {...register('category')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-indigo-500">
              {Object.entries(BOOK_CATEGORY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Edition</label>
            <input {...register('edition')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Total Copies</label>
            <input type="number" {...register('totalCopies')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Rack Location</label>
            <input {...register('rackLocation')} placeholder="e.g., Rack A1, Row 3" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-indigo-500" />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={isPending} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50">
            {isPending ? 'Saving...' : 'Save Book'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
