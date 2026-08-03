import axiosInstance from '../../api/axiosInstance';
import {
  Department,
  CourseProgram,
  CreateDepartmentRequest,
  UpdateDepartmentRequest,
  CreateProgramRequest,
  UpdateProgramRequest,
  DepartmentStats,
  DepartmentsQueryParams
} from '../../types/department.types';

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export const departmentsApi = {
  getDepartments: async (params?: DepartmentsQueryParams): Promise<PaginatedList<Department>> => {
    const response = await axiosInstance.get('/departments', { params });
    return response.data;
  },

  getDepartmentById: async (id: string): Promise<Department> => {
    const response = await axiosInstance.get(`/departments/${id}`);
    return response.data;
  },

  createDepartment: async (data: CreateDepartmentRequest): Promise<Department> => {
    const response = await axiosInstance.post('/departments', data);
    return response.data;
  },

  updateDepartment: async (id: string, data: UpdateDepartmentRequest): Promise<Department> => {
    const response = await axiosInstance.put(`/departments/${id}`, data);
    return response.data;
  },

  deleteDepartment: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/departments/${id}`);
  },

  getPrograms: async (params?: DepartmentsQueryParams): Promise<PaginatedList<CourseProgram>> => {
    const response = await axiosInstance.get('/programs', { params });
    return response.data;
  },

  createProgram: async (data: CreateProgramRequest): Promise<CourseProgram> => {
    const response = await axiosInstance.post('/programs', data);
    return response.data;
  },

  updateProgram: async (id: string, data: UpdateProgramRequest): Promise<CourseProgram> => {
    const response = await axiosInstance.put(`/programs/${id}`, data);
    return response.data;
  },

  getStats: async (): Promise<DepartmentStats> => {
    const response = await axiosInstance.get('/departments/stats');
    return response.data;
  },

  exportDepartments: async (params?: DepartmentsQueryParams, format: 'excel' | 'pdf' = 'excel'): Promise<Blob> => {
    const response = await axiosInstance.get(`/departments/export/${format}`, {
      params,
      responseType: 'blob',
    });
    return response.data;
  }
};
