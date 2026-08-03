import { axiosInstance } from '../axiosInstance';
import {
  AttendanceRecord,
  MarkAttendanceRequest,
  BulkMarkAttendanceRequest,
  AttendanceSummary,
  AttendanceShortage,
  AttendanceStats,
  AttendanceQueryParams,
  AttendanceStatus
} from '../../types/attendance.types';

interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export const attendanceApi = {
  mark: async (data: MarkAttendanceRequest): Promise<AttendanceRecord> => {
    const response = await axiosInstance.post('/attendance', data);
    return response.data;
  },

  bulkMark: async (data: BulkMarkAttendanceRequest): Promise<{ count: number }> => {
    const response = await axiosInstance.post('/attendance/bulk', data);
    return response.data;
  },

  getRecords: async (params: AttendanceQueryParams): Promise<PaginatedList<AttendanceRecord>> => {
    const response = await axiosInstance.get('/attendance', { params });
    return response.data;
  },

  getStudentSummary: async (studentId: string, courseId?: string): Promise<AttendanceSummary> => {
    const response = await axiosInstance.get(`/attendance/student/${studentId}/summary`, { params: { courseId } });
    return response.data;
  },

  getShortageList: async (params: AttendanceQueryParams): Promise<AttendanceShortage[]> => {
    const response = await axiosInstance.get('/attendance/shortage', { params });
    return response.data;
  },

  getStats: async (params: AttendanceQueryParams): Promise<AttendanceStats> => {
    const response = await axiosInstance.get('/attendance/stats', { params });
    return response.data;
  },

  updateRecord: async (id: string, status: AttendanceStatus, remarks?: string): Promise<AttendanceRecord> => {
    const response = await axiosInstance.put(`/attendance/${id}`, { status, remarks });
    return response.data;
  },

  deleteRecord: async (id: string): Promise<null> => {
    const response = await axiosInstance.delete(`/attendance/${id}`);
    return response.data;
  },

  exportAttendance: async (params: AttendanceQueryParams): Promise<Blob> => {
    const response = await axiosInstance.get('/attendance/export', {
      params,
      responseType: 'blob'
    });
    return response.data;
  }
};
