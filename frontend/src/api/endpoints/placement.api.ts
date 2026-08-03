import { axiosInstance } from '../../api/axiosInstance';
import { 
  Company, CreateCompanyRequest, 
  PlacementDrive, CreatePlacementDriveRequest, 
  PlacementDrivesQueryParams, PaginatedList, 
  StudentPlacementApplication, ApplyForDriveRequest, 
  UpdateApplicationStatusRequest, PlacementStats,
  PlacementApplicationsQueryParams
} from '../../types/placement.types';

export const getCompanies = async (): Promise<Company[]> => {
  const response = await axiosInstance.get('/api/placement/companies');
  return response.data;
};

export const createCompany = async (data: CreateCompanyRequest): Promise<Company> => {
  const response = await axiosInstance.post('/api/placement/companies', data);
  return response.data;
};

export const getDrives = async (params: PlacementDrivesQueryParams): Promise<PaginatedList<PlacementDrive>> => {
  const response = await axiosInstance.get('/api/placement/drives', { params });
  return response.data;
};

export const getDriveById = async (id: string): Promise<PlacementDrive> => {
  const response = await axiosInstance.get(`/api/placement/drives/${id}`);
  return response.data;
};

export const createDrive = async (data: CreatePlacementDriveRequest): Promise<PlacementDrive> => {
  const response = await axiosInstance.post('/api/placement/drives', data);
  return response.data;
};

export const updateDrive = async (id: string, data: Partial<CreatePlacementDriveRequest>): Promise<PlacementDrive> => {
  const response = await axiosInstance.put(`/api/placement/drives/${id}`, data);
  return response.data;
};

export const deleteDrive = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/api/placement/drives/${id}`);
};

export const applyForDrive = async (driveId: string, data: ApplyForDriveRequest): Promise<StudentPlacementApplication> => {
  const response = await axiosInstance.post(`/api/placement/drives/${driveId}/apply`, data);
  return response.data;
};

export const getApplications = async (params: PlacementApplicationsQueryParams): Promise<PaginatedList<StudentPlacementApplication>> => {
  const response = await axiosInstance.get('/api/placement/applications', { params });
  return response.data;
};

export const updateApplicationStatus = async (id: string, data: UpdateApplicationStatusRequest): Promise<StudentPlacementApplication> => {
  const response = await axiosInstance.put(`/api/placement/applications/${id}/status`, data);
  return response.data;
};

export const getStats = async (): Promise<PlacementStats> => {
  const response = await axiosInstance.get('/api/placement/stats');
  return response.data;
};

export const exportPlacement = async (params: any, format: 'excel' | 'pdf'): Promise<Blob> => {
  const response = await axiosInstance.get(`/api/placement/export/${format}`, {
    params,
    responseType: 'blob'
  });
  return response.data;
};
