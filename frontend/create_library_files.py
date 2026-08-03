import os
import textwrap

base_dir = r"C:\Users\user\.gemini\antigravity\scratch\CampusLifeOS\frontend\src"

files = {
    r"types\library.types.ts": """export enum BookCategory {
  Textbook = 1,
  Reference = 2,
  Journal = 3,
  Magazine = 4,
  Fiction = 5,
  NonFiction = 6,
  ResearchPaper = 7,
  EBook = 8
}

export enum BookStatus {
  Available = 1,
  Issued = 2,
  Reserved = 3,
  Lost = 4,
  Damaged = 5,
  UnderMaintenance = 6
}

export enum BorrowStatus {
  Issued = 1,
  Returned = 2,
  Overdue = 3,
  Lost = 4
}

export interface BookListItem {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  edition: string;
  category: BookCategory;
  status: BookStatus;
  totalCopies: number;
  availableCopies: number;
  rackLocation: string;
  coverImageUrl?: string;
  createdAt: string;
}

export interface BookDetail extends BookListItem {
  description: string;
  language: string;
  pages: number;
  price: number;
  purchaseDate: string;
  updatedAt: string;
}

export interface BookIssue {
  id: string;
  bookId: string;
  bookTitle: string;
  borrowerId: string;
  borrowerName: string;
  borrowerType: 'Student' | 'Teacher' | 'Staff';
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  status: BorrowStatus;
  fineAmount: number;
  isFinePaid: boolean;
  remarks?: string;
}

export interface CreateBookRequest {
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  edition: string;
  category: BookCategory;
  totalCopies: number;
  rackLocation: string;
  description?: string;
  language?: string;
  pages?: number;
  price?: number;
  purchaseDate?: string;
}

export interface UpdateBookRequest extends Partial<CreateBookRequest> {
  status?: BookStatus;
}

export interface IssueBookRequest {
  bookId: string;
  borrowerId: string;
  dueDays: number;
  remarks?: string;
}

export interface ReturnBookRequest {
  issueId: string;
  returnDate: string;
  payFine: boolean;
  remarks?: string;
}

export interface LibraryStats {
  totalBooks: number;
  totalCopies: number;
  issuedCount: number;
  overdueAlerts: number;
  fineCollected: number;
}

export interface BooksQueryParams {
  searchTerm?: string;
  category?: BookCategory;
  status?: BookStatus;
  isAvailableOnly?: boolean;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export interface BookIssuesQueryParams {
  searchTerm?: string;
  borrowerId?: string;
  bookId?: string;
  status?: BorrowStatus;
  isOverdueOnly?: boolean;
  pageNumber?: number;
  pageSize?: number;
}

export const BOOK_CATEGORY_LABELS: Record<number, string> = {
  [BookCategory.Textbook]: 'Textbook',
  [BookCategory.Reference]: 'Reference',
  [BookCategory.Journal]: 'Journal',
  [BookCategory.Magazine]: 'Magazine',
  [BookCategory.Fiction]: 'Fiction',
  [BookCategory.NonFiction]: 'Non-Fiction',
  [BookCategory.ResearchPaper]: 'Research Paper',
  [BookCategory.EBook]: 'E-Book'
};

export const BOOK_STATUS_LABELS: Record<number, string> = {
  [BookStatus.Available]: 'Available',
  [BookStatus.Issued]: 'Issued',
  [BookStatus.Reserved]: 'Reserved',
  [BookStatus.Lost]: 'Lost',
  [BookStatus.Damaged]: 'Damaged',
  [BookStatus.UnderMaintenance]: 'Under Maintenance'
};

export const BORROW_STATUS_LABELS: Record<number, string> = {
  [BorrowStatus.Issued]: 'Issued',
  [BorrowStatus.Returned]: 'Returned',
  [BorrowStatus.Overdue]: 'Overdue',
  [BorrowStatus.Lost]: 'Lost'
};

export function getBookStatusColor(status: BookStatus): string {
  switch (status) {
    case BookStatus.Available: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case BookStatus.Issued: return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case BookStatus.Reserved: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case BookStatus.Lost:
    case BookStatus.Damaged: return 'bg-red-500/10 text-red-500 border-red-500/20';
    case BookStatus.UnderMaintenance: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
  }
}

export function getBorrowStatusColor(status: BorrowStatus): string {
  switch (status) {
    case BorrowStatus.Issued: return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case BorrowStatus.Returned: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case BorrowStatus.Overdue: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case BorrowStatus.Lost: return 'bg-red-500/10 text-red-500 border-red-500/20';
    default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
  }
}
""",
    r"api\endpoints\library.api.ts": """import axiosInstance from '../axiosInstance';
import {
  BookListItem, BookDetail, BookIssue,
  CreateBookRequest, UpdateBookRequest, IssueBookRequest, ReturnBookRequest,
  LibraryStats, BooksQueryParams, BookIssuesQueryParams
} from '../../types/library.types';

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export const getBooks = async (params: BooksQueryParams): Promise<PaginatedList<BookListItem>> => {
  const { data } = await axiosInstance.get('/api/library/books', { params });
  return data;
};

export const getBookById = async (id: string): Promise<BookDetail> => {
  const { data } = await axiosInstance.get(`/api/library/books/${id}`);
  return data;
};

export const createBook = async (payload: CreateBookRequest): Promise<BookDetail> => {
  const { data } = await axiosInstance.post('/api/library/books', payload);
  return data;
};

export const updateBook = async ({ id, payload }: { id: string; payload: UpdateBookRequest }): Promise<BookDetail> => {
  const { data } = await axiosInstance.put(`/api/library/books/${id}`, payload);
  return data;
};

export const deleteBook = async (id: string): Promise<null> => {
  const { data } = await axiosInstance.delete(`/api/library/books/${id}`);
  return data;
};

export const issueBook = async (payload: IssueBookRequest): Promise<BookIssue> => {
  const { data } = await axiosInstance.post('/api/library/issues', payload);
  return data;
};

export const returnBook = async (payload: ReturnBookRequest): Promise<BookIssue> => {
  const { data } = await axiosInstance.post(`/api/library/issues/${payload.issueId}/return`, payload);
  return data;
};

export const payFine = async (issueId: string): Promise<BookIssue> => {
  const { data } = await axiosInstance.post(`/api/library/issues/${issueId}/pay-fine`);
  return data;
};

export const getBookIssues = async (params: BookIssuesQueryParams): Promise<PaginatedList<BookIssue>> => {
  const { data } = await axiosInstance.get('/api/library/issues', { params });
  return data;
};

export const getStats = async (): Promise<LibraryStats> => {
  const { data } = await axiosInstance.get('/api/library/stats');
  return data;
};

export const exportBooks = async (params: BooksQueryParams & { format: 'excel' | 'pdf' }): Promise<Blob> => {
  const { data } = await axiosInstance.get('/api/library/books/export', {
    params,
    responseType: 'blob'
  });
  return data;
};
""",
    r"features\library\schemas\library.schema.ts": """import { z } from 'zod';
import { BookCategory } from '../../../types/library.types';

export const createBookSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  author: z.string().min(1, 'Author is required'),
  isbn: z.string().min(1, 'ISBN is required'),
  publisher: z.string().min(1, 'Publisher is required'),
  edition: z.string().min(1, 'Edition is required'),
  category: z.nativeEnum(BookCategory, { errorMap: () => ({ message: 'Category is required' }) }),
  totalCopies: z.coerce.number().min(1, 'At least 1 copy is required'),
  rackLocation: z.string().min(1, 'Rack location is required'),
  description: z.string().optional(),
  language: z.string().optional(),
  pages: z.coerce.number().optional(),
  price: z.coerce.number().optional(),
  purchaseDate: z.string().optional()
});

export type CreateBookFormData = z.infer<typeof createBookSchema>;

export const issueBookSchema = z.object({
  bookId: z.string().min(1, 'Book is required'),
  borrowerId: z.string().min(1, 'Borrower is required'),
  dueDays: z.coerce.number().min(1, 'Due days must be at least 1'),
  remarks: z.string().optional()
});

export type IssueBookFormData = z.infer<typeof issueBookSchema>;

export const returnBookSchema = z.object({
  returnDate: z.string().min(1, 'Return date is required'),
  payFine: z.boolean().default(false),
  remarks: z.string().optional()
});

export type ReturnBookFormData = z.infer<typeof returnBookSchema>;
""",
    r"features\library\hooks\useBooks.ts": """import { useQuery } from '@tanstack/react-query';
import { getBooks } from '../../../api/endpoints/library.api';
import { BooksQueryParams } from '../../../types/library.types';

export const useBooks = (params: BooksQueryParams) => {
  return useQuery({
    queryKey: ['books', params],
    queryFn: () => getBooks(params),
    placeholderData: (previousData) => previousData,
  });
};
""",
    r"features\library\hooks\useBook.ts": """import { useQuery } from '@tanstack/react-query';
import { getBookById } from '../../../api/endpoints/library.api';

export const useBook = (id: string) => {
  return useQuery({
    queryKey: ['book', id],
    queryFn: () => getBookById(id),
    enabled: !!id,
  });
};
""",
    r"features\library\hooks\useCreateBook.ts": """import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBook } from '../../../api/endpoints/library.api';

export const useCreateBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['library-stats'] });
    },
  });
};
""",
    r"features\library\hooks\useUpdateBook.ts": """import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateBook } from '../../../api/endpoints/library.api';

export const useUpdateBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateBook,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['book', variables.id] });
    },
  });
};
""",
    r"features\library\hooks\useDeleteBook.ts": """import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteBook } from '../../../api/endpoints/library.api';

export const useDeleteBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['library-stats'] });
    },
  });
};
""",
    r"features\library\hooks\useIssueBook.ts": """import { useMutation, useQueryClient } from '@tanstack/react-query';
import { issueBook } from '../../../api/endpoints/library.api';

export const useIssueBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: issueBook,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['book', variables.bookId] });
      queryClient.invalidateQueries({ queryKey: ['book-issues'] });
      queryClient.invalidateQueries({ queryKey: ['library-stats'] });
    },
  });
};
""",
    r"features\library\hooks\useReturnBook.ts": """import { useMutation, useQueryClient } from '@tanstack/react-query';
import { returnBook } from '../../../api/endpoints/library.api';

export const useReturnBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: returnBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['book-issues'] });
      queryClient.invalidateQueries({ queryKey: ['library-stats'] });
    },
  });
};
""",
    r"features\library\hooks\useBookIssues.ts": """import { useQuery } from '@tanstack/react-query';
import { getBookIssues } from '../../../api/endpoints/library.api';
import { BookIssuesQueryParams } from '../../../types/library.types';

export const useBookIssues = (params: BookIssuesQueryParams) => {
  return useQuery({
    queryKey: ['book-issues', params],
    queryFn: () => getBookIssues(params),
    placeholderData: (previousData) => previousData,
  });
};
""",
    r"features\library\hooks\useLibraryStats.ts": """import { useQuery } from '@tanstack/react-query';
import { getStats } from '../../../api/endpoints/library.api';

export const useLibraryStats = () => {
  return useQuery({
    queryKey: ['library-stats'],
    queryFn: getStats,
  });
};
""",
    r"features\library\hooks\useExportBooks.ts": """import { useMutation } from '@tanstack/react-query';
import { exportBooks } from '../../../api/endpoints/library.api';
import { BooksQueryParams } from '../../../types/library.types';

export const useExportBooks = () => {
  return useMutation({
    mutationFn: (params: BooksQueryParams & { format: 'excel' | 'pdf' }) => exportBooks(params),
    onSuccess: (data, variables) => {
      const url = window.URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `books_export.${variables.format === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    }
  });
};
""",
    r"features\library\components\LibraryStats.tsx": """import React from 'react';
import { Book, Copy, ArrowRightLeft, AlertTriangle, DollarSign } from 'lucide-react';
import { useLibraryStats } from '../hooks/useLibraryStats';
import { motion } from 'framer-motion';

export const LibraryStats: React.FC = () => {
  const { data: stats, isLoading } = useLibraryStats();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-[#1E293B] border border-slate-800 rounded-xl p-4 animate-pulse h-28" />
        ))}
      </div>
    );
  }

  const statCards = [
    { label: 'Total Titles', value: stats?.totalBooks || 0, icon: <Book className="w-5 h-5 text-indigo-400" />, bg: 'bg-indigo-500/10' },
    { label: 'Total Copies', value: stats?.totalCopies || 0, icon: <Copy className="w-5 h-5 text-blue-400" />, bg: 'bg-blue-500/10' },
    { label: 'Issued Books', value: stats?.issuedCount || 0, icon: <ArrowRightLeft className="w-5 h-5 text-emerald-400" />, bg: 'bg-emerald-500/10' },
    { label: 'Overdue Alerts', value: stats?.overdueAlerts || 0, icon: <AlertTriangle className="w-5 h-5 text-amber-400" />, bg: 'bg-amber-500/10' },
    { label: 'Fine Collected', value: `$${stats?.fineCollected || 0}`, icon: <DollarSign className="w-5 h-5 text-rose-400" />, bg: 'bg-rose-500/10' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {statCards.map((card, idx) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-[#1E293B] border border-slate-800 rounded-xl p-4 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-slate-400 font-medium mb-1">{card.label}</p>
            <h3 className="text-2xl font-bold text-white">{card.value}</h3>
          </div>
          <div className={`p-3 rounded-lg ${card.bg}`}>
            {card.icon}
          </div>
        </motion.div>
      ))}
    </div>
  );
};
""",
    r"features\library\components\BookFilters.tsx": """import React from 'react';
import { SearchInput } from '../../../components/shared/SearchInput';
import { Select } from '../../../components/shared/Select';
import { BookCategory, BOOK_CATEGORY_LABELS, BookStatus, BOOK_STATUS_LABELS } from '../../../types/library.types';

interface BookFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  category?: BookCategory;
  onCategoryChange: (value?: BookCategory) => void;
  status?: BookStatus;
  onStatusChange: (value?: BookStatus) => void;
  isAvailableOnly: boolean;
  onAvailabilityChange: (value: boolean) => void;
}

export const BookFilters: React.FC<BookFiltersProps> = ({
  searchTerm, onSearchChange,
  category, onCategoryChange,
  status, onStatusChange,
  isAvailableOnly, onAvailabilityChange
}) => {
  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...Object.entries(BOOK_CATEGORY_LABELS).map(([k, v]) => ({ value: k, label: v }))
  ];

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    ...Object.entries(BOOK_STATUS_LABELS).map(([k, v]) => ({ value: k, label: v }))
  ];

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6 bg-[#1E293B] p-4 rounded-xl border border-slate-800">
      <div className="w-full md:w-1/3">
        <SearchInput
          placeholder="Search by title, author, ISBN..."
          value={searchTerm}
          onChange={onSearchChange}
        />
      </div>
      <div className="flex flex-wrap gap-4 w-full md:w-auto">
        <Select
          options={categoryOptions}
          value={category?.toString() || ''}
          onChange={(e) => onCategoryChange(e.target.value ? Number(e.target.value) : undefined)}
          className="w-40"
        />
        <Select
          options={statusOptions}
          value={status?.toString() || ''}
          onChange={(e) => onStatusChange(e.target.value ? Number(e.target.value) : undefined)}
          className="w-40"
        />
        <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={isAvailableOnly}
            onChange={(e) => onAvailabilityChange(e.target.checked)}
            className="rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500"
          />
          <span>Available Only</span>
        </label>
      </div>
    </div>
  );
};
""",
    r"features\library\components\BookTableRow.tsx": """import React from 'react';
import { BookListItem, BOOK_CATEGORY_LABELS, getBookStatusColor } from '../../../types/library.types';
import { Badge } from '../../../components/shared/Badge';
import { MoreHorizontal, Edit, Trash2, ArrowRightLeft } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

interface BookTableRowProps {
  book: BookListItem;
  onEdit: (book: BookListItem) => void;
  onDelete: (bookId: string) => void;
  onIssue: (book: BookListItem) => void;
}

export const BookTableRow: React.FC<BookTableRowProps> = ({ book, onEdit, onDelete, onIssue }) => {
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
      <td className="p-4 text-right">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="p-2 hover:bg-slate-700 rounded-md text-slate-400 transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content className="bg-[#1E293B] border border-slate-700 rounded-md shadow-xl py-1 min-w-[160px] z-50">
              <DropdownMenu.Item
                className="px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer flex items-center gap-2 outline-none"
                onClick={() => onIssue(book)}
                disabled={book.availableCopies <= 0}
              >
                <ArrowRightLeft className="w-4 h-4" /> Issue Book
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer flex items-center gap-2 outline-none"
                onClick={() => onEdit(book)}
              >
                <Edit className="w-4 h-4" /> Edit Details
              </DropdownMenu.Item>
              <DropdownMenu.Separator className="h-px bg-slate-700 my-1" />
              <DropdownMenu.Item
                className="px-3 py-2 text-sm text-red-400 hover:bg-slate-700 hover:text-red-300 cursor-pointer flex items-center gap-2 outline-none"
                onClick={() => onDelete(book.id)}
              >
                <Trash2 className="w-4 h-4" /> Delete
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </td>
    </tr>
  );
};
""",
    r"features\library\components\BookTable.tsx": """import React from 'react';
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
""",
    r"features\library\components\IssueBookModal.tsx": """import React from 'react';
import { Modal } from '../../../components/shared/Modal';
import { useForm } from 'react-form-hooks'; // Assuming custom or react-hook-form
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
""",
    r"features\library\components\ReturnBookModal.tsx": """import React from 'react';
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
""",
    r"features\library\components\BookIssuesTable.tsx": """import React from 'react';
import { BookIssue, BORROW_STATUS_LABELS, getBorrowStatusColor, BorrowStatus } from '../../../types/library.types';
import { Badge } from '../../../components/shared/Badge';
import { EmptyState } from '../../../components/shared/EmptyState';
import { ClipboardList, Undo2, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

interface BookIssuesTableProps {
  issues: BookIssue[];
  isLoading: boolean;
  onReturn: (issue: BookIssue) => void;
  onPayFine: (issueId: string) => void;
}

export const BookIssuesTable: React.FC<BookIssuesTableProps> = ({ issues, isLoading, onReturn, onPayFine }) => {
  if (isLoading) {
    return (
      <div className="w-full bg-[#1E293B] rounded-xl border border-slate-800 p-4 flex flex-col gap-4">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-16 bg-slate-800/50 rounded animate-pulse" />)}
      </div>
    );
  }

  if (issues.length === 0) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 p-8">
        <EmptyState icon={<ClipboardList className="w-8 h-8" />} title="No issues found" description="No books are currently issued matching your criteria." />
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[900px]">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700 text-slate-400 text-sm uppercase tracking-wider">
            <th className="p-4 font-medium">Book</th>
            <th className="p-4 font-medium">Borrower</th>
            <th className="p-4 font-medium">Issue / Due Date</th>
            <th className="p-4 font-medium">Status</th>
            <th className="p-4 font-medium">Fine</th>
            <th className="p-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {issues.map(issue => (
            <tr key={issue.id} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
              <td className="p-4">
                <p className="font-medium text-slate-200">{issue.bookTitle}</p>
                <p className="text-xs text-slate-400">ID: {issue.bookId.slice(0,8)}</p>
              </td>
              <td className="p-4">
                <p className="text-slate-200">{issue.borrowerName}</p>
                <Badge variant="outline" className="text-[10px] mt-1">{issue.borrowerType}</Badge>
              </td>
              <td className="p-4 text-sm text-slate-300">
                <p>Issued: {format(new Date(issue.issueDate), 'MMM d, yyyy')}</p>
                <p className={`font-medium ${new Date() > new Date(issue.dueDate) && issue.status === BorrowStatus.Issued ? 'text-red-400' : ''}`}>
                  Due: {format(new Date(issue.dueDate), 'MMM d, yyyy')}
                </p>
              </td>
              <td className="p-4">
                <Badge className={getBorrowStatusColor(issue.status)}>
                  {BORROW_STATUS_LABELS[issue.status]}
                </Badge>
              </td>
              <td className="p-4">
                {issue.fineAmount > 0 ? (
                  <span className={`font-medium ${issue.isFinePaid ? 'text-emerald-400' : 'text-rose-400'}`}>
                    ${issue.fineAmount} {issue.isFinePaid ? '(Paid)' : ''}
                  </span>
                ) : (
                  <span className="text-slate-500">-</span>
                )}
              </td>
              <td className="p-4 text-right">
                <div className="flex justify-end gap-2">
                  {issue.fineAmount > 0 && !issue.isFinePaid && (
                    <button onClick={() => onPayFine(issue.id)} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors" title="Pay Fine">
                      <DollarSign className="w-4 h-4" />
                    </button>
                  )}
                  {issue.status === BorrowStatus.Issued && (
                    <button onClick={() => onReturn(issue)} className="p-2 text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium">
                      <Undo2 className="w-4 h-4" /> Return
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
""",
    r"features\library\components\BookFormModal.tsx": """import React from 'react';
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
""",
    r"features\library\components\ExportLibraryMenu.tsx": """import React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';
import { useExportBooks } from '../hooks/useExportBooks';

export const ExportLibraryMenu: React.FC = () => {
  const { mutate: exportData, isPending } = useExportBooks();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button disabled={isPending} className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700 disabled:opacity-50">
          <Download className="w-4 h-4" />
          <span>Export</span>
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="bg-[#1E293B] border border-slate-700 rounded-md shadow-xl py-1 min-w-[140px] z-50">
          <DropdownMenu.Item
            className="px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer flex items-center gap-2 outline-none"
            onClick={() => exportData({ format: 'excel' })}
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Export Excel
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer flex items-center gap-2 outline-none"
            onClick={() => exportData({ format: 'pdf' })}
          >
            <FileText className="w-4 h-4 text-rose-400" /> Export PDF
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
""",
    r"features\library\pages\LibraryListPage.tsx": """import React, { useState } from 'react';
import { LibraryStats } from '../components/LibraryStats';
import { BookFilters } from '../components/BookFilters';
import { BookTable } from '../components/BookTable';
import { BookIssuesTable } from '../components/BookIssuesTable';
import { BookFormModal } from '../components/BookFormModal';
import { IssueBookModal } from '../components/IssueBookModal';
import { ReturnBookModal } from '../components/ReturnBookModal';
import { ExportLibraryMenu } from '../components/ExportLibraryMenu';
import { useBooks } from '../hooks/useBooks';
import { useBookIssues } from '../hooks/useBookIssues';
import { useDeleteBook } from '../hooks/useDeleteBook';
import { BookListItem, BookCategory, BookStatus, BookIssue } from '../../../types/library.types';
import { Pagination } from '../../../components/shared/Pagination';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { payFine } from '../../../api/endpoints/library.api'; // Just using direct import for simpler fine paying if no hook

export const LibraryListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'issues'>('catalog');

  // Book Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState<BookCategory>();
  const [status, setStatus] = useState<BookStatus>();
  const [isAvailableOnly, setIsAvailableOnly] = useState(false);
  const [bookPage, setBookPage] = useState(1);

  // Issues Filters state
  const [issuesPage, setIssuesPage] = useState(1);

  // Modals state
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookToEdit, setBookToEdit] = useState<BookListItem | null>(null);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [bookToIssue, setBookToIssue] = useState<BookListItem | null>(null);
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [issueToReturn, setIssueToReturn] = useState<BookIssue | null>(null);

  // Queries
  const { data: booksData, isLoading: isBooksLoading } = useBooks({
    searchTerm, category, status, isAvailableOnly, pageNumber: bookPage, pageSize: 10
  });

  const { data: issuesData, isLoading: isIssuesLoading, refetch: refetchIssues } = useBookIssues({
    pageNumber: issuesPage, pageSize: 10
  });

  const { mutate: deleteBook } = useDeleteBook();

  // Handlers
  const handleEditBook = (book: BookListItem) => {
    setBookToEdit(book);
    setIsBookModalOpen(true);
  };

  const handleCreateBook = () => {
    setBookToEdit(null);
    setIsBookModalOpen(true);
  };

  const handleDeleteBook = (id: string) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBook(id);
    }
  };

  const handleIssueBook = (book: BookListItem) => {
    setBookToIssue(book);
    setIsIssueModalOpen(true);
  };

  const handleReturnBook = (issue: BookIssue) => {
    setIssueToReturn(issue);
    setIsReturnModalOpen(true);
  };

  const handlePayFine = async (issueId: string) => {
    if (window.confirm('Confirm fine payment received?')) {
      try {
        await payFine(issueId);
        refetchIssues();
      } catch (err) {
        console.error('Failed to pay fine', err);
      }
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen bg-[#0F172A] text-slate-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Library Management</h1>
          <p className="text-slate-400 mt-1">Manage books, inventory, issues, and fines.</p>
        </div>
        <div className="flex items-center gap-3">
          <ExportLibraryMenu />
          <button onClick={handleCreateBook} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
            <Plus className="w-5 h-5" /> Add Book
          </button>
        </div>
      </div>

      <LibraryStats />

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-800/50 p-1 rounded-xl mb-6 w-fit">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'catalog' ? 'bg-[#1E293B] text-white shadow-sm border border-slate-700' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Book Catalog
        </button>
        <button
          onClick={() => setActiveTab('issues')}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'issues' ? 'bg-[#1E293B] text-white shadow-sm border border-slate-700' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Issued Books & Fines
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'catalog' ? (
          <motion.div key="catalog" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <BookFilters
              searchTerm={searchTerm} onSearchChange={setSearchTerm}
              category={category} onCategoryChange={setCategory}
              status={status} onStatusChange={setStatus}
              isAvailableOnly={isAvailableOnly} onAvailabilityChange={setIsAvailableOnly}
            />
            <BookTable
              books={booksData?.items || []}
              isLoading={isBooksLoading}
              onEdit={handleEditBook}
              onDelete={handleDeleteBook}
              onIssue={handleIssueBook}
            />
            {booksData && booksData.totalPages > 1 && (
              <div className="mt-6 flex justify-center">
                <Pagination currentPage={bookPage} totalPages={booksData.totalPages} onPageChange={setBookPage} />
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div key="issues" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <BookIssuesTable
              issues={issuesData?.items || []}
              isLoading={isIssuesLoading}
              onReturn={handleReturnBook}
              onPayFine={handlePayFine}
            />
            {issuesData && issuesData.totalPages > 1 && (
              <div className="mt-6 flex justify-center">
                <Pagination currentPage={issuesPage} totalPages={issuesData.totalPages} onPageChange={setIssuesPage} />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <BookFormModal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} bookToEdit={bookToEdit} />
      <IssueBookModal isOpen={isIssueModalOpen} onClose={() => setIsIssueModalOpen(false)} book={bookToIssue} />
      <ReturnBookModal isOpen={isReturnModalOpen} onClose={() => setIsReturnModalOpen(false)} issue={issueToReturn} />
    </div>
  );
};
""",
    r"features\library\pages\BookDetailPage.tsx": """import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBook } from '../hooks/useBook';
import { ArrowLeft, BookOpen, Hash, MapPin, Calendar, Globe } from 'lucide-react';
import { Badge } from '../../../components/shared/Badge';
import { BOOK_CATEGORY_LABELS, getBookStatusColor } from '../../../types/library.types';

export const BookDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: book, isLoading } = useBook(id || '');

  if (isLoading) {
    return <div className="p-8 text-center text-slate-400">Loading book details...</div>;
  }

  if (!book) {
    return <div className="p-8 text-center text-slate-400">Book not found.</div>;
  }

  return (
    <div className="p-6 max-w-5xl mx-auto min-h-screen bg-[#0F172A] text-slate-200">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Library
      </button>

      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="flex flex-col md:flex-row">
          {/* Cover */}
          <div className="w-full md:w-1/3 bg-slate-800/50 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-slate-800">
            {book.coverImageUrl ? (
              <img src={book.coverImageUrl} alt={book.title} className="w-48 md:w-full max-w-[240px] rounded-lg shadow-2xl object-cover aspect-[2/3]" />
            ) : (
              <div className="w-48 h-72 bg-slate-700 rounded-lg flex flex-col items-center justify-center text-slate-500 shadow-2xl">
                <BookOpen className="w-12 h-12 mb-2 opacity-50" />
                <span>No Cover</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="w-full md:w-2/3 p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{book.title}</h1>
                <p className="text-xl text-indigo-400">{book.author}</p>
              </div>
              <Badge className={getBookStatusColor(book.status)}>
                {book.availableCopies > 0 ? 'Available' : 'Unavailable'}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="outline">{BOOK_CATEGORY_LABELS[book.category]}</Badge>
              <Badge variant="outline">{book.edition} Edition</Badge>
            </div>

            <p className="text-slate-300 leading-relaxed mb-8">{book.description || 'No description available for this book.'}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8">
              <div>
                <p className="text-slate-500 text-sm mb-1 flex items-center gap-1"><Hash className="w-4 h-4" /> ISBN</p>
                <p className="font-medium">{book.isbn}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm mb-1 flex items-center gap-1"><BookOpen className="w-4 h-4" /> Publisher</p>
                <p className="font-medium">{book.publisher}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm mb-1 flex items-center gap-1"><MapPin className="w-4 h-4" /> Rack Location</p>
                <p className="font-medium">{book.rackLocation}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm mb-1 flex items-center gap-1"><Globe className="w-4 h-4" /> Language</p>
                <p className="font-medium">{book.language || 'English'}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm mb-1 flex items-center gap-1"><Calendar className="w-4 h-4" /> Added On</p>
                <p className="font-medium">{new Date(book.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm mb-1 flex items-center gap-1"><BookOpen className="w-4 h-4" /> Pages</p>
                <p className="font-medium">{book.pages || '-'}</p>
              </div>
            </div>

            <div className="bg-[#0F172A] border border-slate-700 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Availability</p>
                <p className="text-lg">
                  <span className="font-bold text-white">{book.availableCopies}</span>
                  <span className="text-slate-500"> / {book.totalCopies} copies available</span>
                </p>
              </div>
              <button disabled={book.availableCopies <= 0} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg transition-colors font-medium">
                Issue Book
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
""",
    r"features\library\index.ts": """export * from './pages/LibraryListPage';
export * from './pages/BookDetailPage';
export * from '../../types/library.types';
"""
}

# The user already has shared components according to prompt:
# Pagination, SearchInput, Badge, Modal, ConfirmDialog, Select, EmptyState, DataTable
# We rely on them being at src/components/shared/*

for rel_path, content in files.items():
    full_path = os.path.join(base_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)

print(f"Created {len(files)} files successfully.")
