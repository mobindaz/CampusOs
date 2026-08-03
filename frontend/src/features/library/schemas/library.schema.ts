import { z } from 'zod';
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
