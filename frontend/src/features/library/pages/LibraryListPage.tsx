import React, { useState } from 'react';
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
import { payFine } from '../../../api/endpoints/library.api';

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
