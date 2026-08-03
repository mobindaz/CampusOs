import { axiosInstance } from '../axiosInstance';
import { 
  TeacherListItem, 
  TeacherDetail, 
  CreateTeacherRequest, 
  UpdateTeacherRequest, 
  TeachersQueryParams,
  TeacherStats,
  PaginatedList,
  TeacherSubject,
  TeacherDocument,
  TeacherStatus
} from '../../types/teacher.types';

export const teachersApi = {
  getAll: async (params: TeachersQueryParams): Promise<PaginatedList<TeacherListItem>> => {
    const response = await axiosInstance.get('/api/teachers', { params });
    return response.data;
  },
  
  getById: async (id: string): Promise<TeacherDetail> => {
    const response = await axiosInstance.get(`/api/teachers/${id}`);
    return response.data;
  },
  
  create: async (data: CreateTeacherRequest): Promise<TeacherDetail> => {
    const response = await axiosInstance.post('/api/teachers', data);
    return response.data;
  },
  
  update: async (id: string, data: UpdateTeacherRequest): Promise<TeacherDetail> => {
    const response = await axiosInstance.put(`/api/teachers/${id}`, data);
    return response.data;
  },
  
  updateStatus: async (id: string, status: TeacherStatus, reason?: string): Promise<TeacherDetail> => {
    const response = await axiosInstance.patch(`/api/teachers/${id}/status`, { status, reason });
    return response.data;
  },
  
  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/api/teachers/${id}`);
  },
  
  getStats: async (): Promise<TeacherStats> => {
    const response = await axiosInstance.get('/api/teachers/stats');
    return response.data;
  },
  
  exportTeachers: async (params: TeachersQueryParams & { format: 'excel' | 'pdf' }): Promise<Blob> => {
    const response = await axiosInstance.get('/api/teachers/export', { 
      params,
      responseType: 'blob' 
    });
    return response.data;
  },
  
  assignSubject: async (teacherId: string, data: { subjectId: string; semester: number }): Promise<TeacherSubject> => {
    const response = await axiosInstance.post(`/api/teachers/${teacherId}/subjects`, data);
    return response.data;
  },
  
  removeSubject: async (teacherId: string, subjectId: string): Promise<void> => {
    await axiosInstance.delete(`/api/teachers/${teacherId}/subjects/${subjectId}`);
  },
  
  uploadDocument: async (teacherId: string, formData: FormData): Promise<TeacherDocument> => {
    const response = await axiosInstance.post(`/api/teachers/${teacherId}/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },
  
  deleteDocument: async (teacherId: string, documentId: string): Promise<void> => {
    await axiosInstance.delete(`/api/teachers/${teacherId}/documents/${documentId}`);
  },
  
  getDocuments: async (teacherId: string): Promise<TeacherDocument[]> => {
    const response = await axiosInstance.get(`/api/teachers/${teacherId}/documents`);
    return response.data;
  }
};
