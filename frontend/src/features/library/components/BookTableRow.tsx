import React, { useState } from 'react';
import { BookListItem, BOOK_CATEGORY_LABELS, getBookStatusColor } from '../../../types/library.types';
import { Badge } from '../../../components/shared/Badge';
import { MoreHorizontal, Edit, Trash2, ArrowRightLeft } from 'lucide-react';

interface BookTableRowProps {
  book: BookListItem;
  onEdit: (book: BookListItem) => void;
  onDelete: (bookId: string) => void;
  onIssue: (book: BookListItem) => void;
}

export const BookTableRow: React.FC<BookTableRowProps> = ({ book, onEdit, onDelete, onIssue }) => {
  const [open, setOpen] = useState(false);

  return (
    <tr className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
      <td className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-14 bg-slate-800 rounded flex items-center justify-center overflow-hidden shrink-0">
            {book.coverImageUrl ? (
              <img src={book.coverImageUrl} alt={book.title} className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs text-slate-500">No Img</span>
            )}
          </div>
          <div>
            <p className="font-medium text-slate-200 line-clamp-1">{book.title}</p>
            <p className="text-sm text-slate-400 line-clamp-1">{book.author}</p>
          </div>
        </div>
      </td>
      <td className="p-4 text-slate-300 text-sm">{book.isbn}</td>
      <td className="p-4">
        <Badge variant="outline" className="text-xs">
          {BOOK_CATEGORY_LABELS[book.category]}
        </Badge>
      </td>
      <td className="p-4">
        <div className="flex flex-col gap-1">
          <Badge className={`w-fit ${getBookStatusColor(book.status)}`}>
            {book.availableCopies > 0 ? `Available: ${book.availableCopies}/${book.totalCopies}` : 'Out of Stock'}
          </Badge>
        </div>
      </td>
      <td className="p-4 text-slate-300 text-sm">{book.rackLocation}</td>
      <td className="p-4 text-right relative">
        <button 
          onClick={() => setOpen(!open)}
          className="p-2 hover:bg-slate-700 rounded-md text-slate-400 transition-colors"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>

        {open && (
          <div 
            onClick={() => setOpen(false)}
            className="absolute right-4 top-12 bg-[#1E293B] border border-slate-700 rounded-md shadow-xl py-1 min-w-[160px] z-50 text-left"
          >
            <button
              className="w-full px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2 disabled:opacity-50"
              onClick={() => onIssue(book)}
              disabled={book.availableCopies <= 0}
            >
              <ArrowRightLeft className="w-4 h-4" /> Issue Book
            </button>
            <button
              className="w-full px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2"
              onClick={() => onEdit(book)}
            >
              <Edit className="w-4 h-4" /> Edit Details
            </button>
            <div className="h-px bg-slate-700 my-1" />
            <button
              className="w-full px-3 py-2 text-sm text-red-400 hover:bg-slate-700 hover:text-red-300 flex items-center gap-2"
              onClick={() => onDelete(book.id)}
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};
