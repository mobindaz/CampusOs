import React from 'react';
import { BookListItem } from '../../../types/library.types';
import { BookTableRow } from './BookTableRow';
import { EmptyState } from '../../../components/shared/EmptyState';
import { Book } from 'lucide-react';

interface BookTableProps {
  books: BookListItem[];
  isLoading: boolean;
  onEdit: (book: BookListItem) => void;
  onDelete: (bookId: string) => void;
  onIssue: (book: BookListItem) => void;
}

export const BookTable: React.FC<BookTableProps> = ({ books, isLoading, onEdit, onDelete, onIssue }) => {
  if (isLoading) {
    return (
      <div className="w-full bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-4 flex flex-col gap-4">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-16 bg-slate-800/50 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 p-8">
        <EmptyState
          icon={<Book className="w-8 h-8" />}
          title="No books found"
          description="Try adjusting your filters or search term."
        />
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700 text-slate-400 text-sm uppercase tracking-wider">
            <th className="p-4 font-medium">Book Details</th>
            <th className="p-4 font-medium">ISBN</th>
            <th className="p-4 font-medium">Category</th>
            <th className="p-4 font-medium">Availability</th>
            <th className="p-4 font-medium">Location</th>
            <th className="p-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <BookTableRow
              key={book.id}
              book={book}
              onEdit={onEdit}
              onDelete={onDelete}
              onIssue={onIssue}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};
