import axiosInstance from '../axiosInstance';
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
