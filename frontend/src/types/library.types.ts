export enum BookCategory {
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
