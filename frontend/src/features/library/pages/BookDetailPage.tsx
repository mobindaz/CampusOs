import React from 'react';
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
