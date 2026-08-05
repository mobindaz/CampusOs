import axiosInstance from '../axiosInstance';
import {
  ExamListItem,
  ExamDetail,
  ExamResult,
  CreateExamRequest,
  UpdateExamRequest,
  EnterMarksRequest,
  BulkEnterMarksRequest,
  ReportCard,
  ExamStats,
  ExamsQueryParams,
} from '../../types/exam.types';

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export const examsApi = {
  getExams: async (params?: ExamsQueryParams): Promise<PaginatedList<ExamListItem>> => {
    const response = await axiosInstance.get('/api/exams', { params });
    return response.data;
  },

  getExamById: async (id: string): Promise<ExamDetail> => {
    const response = await axiosInstance.get(`/api/exams/${id}`);
    return response.data;
  },

  createExam: async (data: CreateExamRequest): Promise<ExamDetail> => {
    const response = await axiosInstance.post('/api/exams', data);
    return response.data;
  },

  updateExam: async (id: string, data: UpdateExamRequest): Promise<ExamDetail> => {
    const response = await axiosInstance.put(`/api/exams/${id}`, data);
    return response.data;
  },

  deleteExam: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/api/exams/${id}`);
  },

  publishResults: async (examId: string): Promise<ExamDetail> => {
    const response = await axiosInstance.post(`/api/exams/${examId}/publish-results`);
    return response.data;
  },

  enterMarks: async (examId: string, data: EnterMarksRequest): Promise<ExamResult> => {
    const response = await axiosInstance.post(`/api/exams/${examId}/marks`, data);
    return response.data;
  },

  bulkEnterMarks: async (examId: string, data: BulkEnterMarksRequest): Promise<{ count: number }> => {
    const response = await axiosInstance.post(`/api/exams/${examId}/marks/bulk`, data);
    return response.data;
  },

  getExamResults: async (
    examId: string,
    params?: { pageNumber?: number; pageSize?: number }
  ): Promise<PaginatedList<ExamResult>> => {
    const response = await axiosInstance.get(`/api/exams/${examId}/results`, { params });
    return response.data;
  },

  getStudentReportCard: async (studentId: string, academicYear?: string): Promise<ReportCard> => {
    const response = await axiosInstance.get(`/api/exams/report-card/${studentId}`, {
      params: { academicYear },
    });
    return response.data;
  },

  getStats: async (params?: { semester?: number; academicYear?: string }): Promise<ExamStats> => {
    const response = await axiosInstance.get('/api/exams/stats', { params });
    return response.data;
  },

  exportExams: async (params?: ExamsQueryParams & { format?: 'excel' | 'pdf' }): Promise<Blob> => {
    const response = await axiosInstance.get('/api/exams/export', {
      params,
      responseType: 'blob',
    });
    return response.data;
  },
};
