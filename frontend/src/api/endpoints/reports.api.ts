import { axiosInstance } from '../api/axiosInstance';
import { 
  ExecutiveDashboard, UserActivityMetrics, AttendanceHeatmap, 
  DepartmentPerformance, RevenueAnalytics, ComplaintsAnalytics, 
  LibraryAnalytics, PlacementAnalytics, TransportAnalytics, AnalyticsSearchParams 
} from '../../types/reports.types';

export const reportsApi = {
  getExecutiveDashboard: async (params?: AnalyticsSearchParams): Promise<ExecutiveDashboard> => {
    const response = await axiosInstance.get('/api/reports/executive-dashboard', { params });
    return response.data;
  },
  getUserActivityAnalytics: async (params?: AnalyticsSearchParams): Promise<UserActivityMetrics> => {
    const response = await axiosInstance.get('/api/reports/user-activity', { params });
    return response.data;
  },
  getAttendanceHeatmap: async (params?: AnalyticsSearchParams): Promise<AttendanceHeatmap> => {
    const response = await axiosInstance.get('/api/reports/attendance-heatmap', { params });
    return response.data;
  },
  getDepartmentPerformance: async (params?: AnalyticsSearchParams): Promise<DepartmentPerformance[]> => {
    const response = await axiosInstance.get('/api/reports/department-performance', { params });
    return response.data;
  },
  getRevenueAnalytics: async (params?: AnalyticsSearchParams): Promise<RevenueAnalytics> => {
    const response = await axiosInstance.get('/api/reports/revenue', { params });
    return response.data;
  },
  getComplaintsAnalytics: async (params?: AnalyticsSearchParams): Promise<ComplaintsAnalytics> => {
    const response = await axiosInstance.get('/api/reports/complaints', { params });
    return response.data;
  },
  getLibraryAnalytics: async (params?: AnalyticsSearchParams): Promise<LibraryAnalytics> => {
    const response = await axiosInstance.get('/api/reports/library', { params });
    return response.data;
  },
  getPlacementAnalytics: async (params?: AnalyticsSearchParams): Promise<PlacementAnalytics> => {
    const response = await axiosInstance.get('/api/reports/placement', { params });
    return response.data;
  },
  getTransportAnalytics: async (params?: AnalyticsSearchParams): Promise<TransportAnalytics> => {
    const response = await axiosInstance.get('/api/reports/transport', { params });
    return response.data;
  },
  exportReport: async (params: AnalyticsSearchParams & { format: 'pdf' | 'excel', type: string }): Promise<Blob> => {
    const response = await axiosInstance.get('/api/reports/export', { 
      params,
      responseType: 'blob' 
    });
    return response.data;
  }
};
