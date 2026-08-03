import { axiosInstance } from '../axiosInstance';
import { 
  StudentListItem, StudentDetail, StudentDocument, StudentStats, 
  StudentsQueryParams, CreateStudentRequest, UpdateStudentRequest, StudentStatus, PaginatedList 
} from '../../types/student.types';

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export const studentsApi = {
  getAll: (params: StudentsQueryParams) => 
    axiosInstance.get<ApiResponse<PaginatedList<StudentListItem>>>('/api/v1/students', { params }),
    
  getById: (id: string) => 
    axiosInstance.get<ApiResponse<StudentDetail>>(`/api/v1/students/${id}`),
    
  create: (data: CreateStudentRequest) => 
    axiosInstance.post<ApiResponse<StudentDetail>>('/api/v1/students', data),
    
  update: (id: string, data: UpdateStudentRequest) => 
    axiosInstance.put<ApiResponse<StudentDetail>>(`/api/v1/students/${id}`, data),
    
  updateStatus: (id: string, status: StudentStatus) => 
    axiosInstance.patch<ApiResponse<StudentDetail>>(`/api/v1/students/${id}/status`, { status }),
    
  delete: (id: string) => 
    axiosInstance.delete<ApiResponse<null>>(`/api/v1/students/${id}`),
    
  getStats: () => 
    axiosInstance.get<ApiResponse<StudentStats>>('/api/v1/students/stats'),
    
  exportStudents: (params: StudentsQueryParams & { format: 'excel' | 'pdf' }) => 
    axiosInstance.get<Blob>('/api/v1/students/export', { params, responseType: 'blob' }).then(res => res.data),
    
  uploadDocument: (studentId: string, data: FormData) => 
    axiosInstance.post<ApiResponse<StudentDocument>>(`/api/v1/students/${studentId}/documents`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
    
  deleteDocument: (studentId: string, documentId: string) => 
    axiosInstance.delete<ApiResponse<null>>(`/api/v1/students/${studentId}/documents/${documentId}`),
    
  getDocuments: (studentId: string) => 
    axiosInstance.get<ApiResponse<StudentDocument[]>>(`/api/v1/students/${studentId}/documents`),
};
