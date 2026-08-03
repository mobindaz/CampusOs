import { axiosInstance } from '../../api/axiosInstance';
import {
  PaginatedList,
  ComplaintListItem,
  ComplaintDetail,
  ComplaintComment,
  FileComplaintRequest,
  UpdateComplaintStatusRequest,
  AssignComplaintRequest,
  AddCommentRequest,
  ComplaintStats,
  ComplaintsQueryParams
} from '../../types/complaint.types';

export const complaintsApi = {
  getComplaints: async (params: ComplaintsQueryParams): Promise<PaginatedList<ComplaintListItem>> => {
    const response = await axiosInstance.get('/complaints', { params });
    return response.data;
  },

  getComplaintById: async (id: string): Promise<ComplaintDetail> => {
    const response = await axiosInstance.get(`/complaints/${id}`);
    return response.data;
  },

  fileComplaint: async (data: FileComplaintRequest): Promise<ComplaintDetail> => {
    const response = await axiosInstance.post('/complaints', data);
    return response.data;
  },

  updateStatus: async (id: string, data: UpdateComplaintStatusRequest): Promise<ComplaintDetail> => {
    const response = await axiosInstance.patch(`/complaints/${id}/status`, data);
    return response.data;
  },

  assignComplaint: async (id: string, data: AssignComplaintRequest): Promise<ComplaintDetail> => {
    const response = await axiosInstance.patch(`/complaints/${id}/assign`, data);
    return response.data;
  },

  addComment: async (id: string, data: AddCommentRequest): Promise<ComplaintComment> => {
    const response = await axiosInstance.post(`/complaints/${id}/comments`, data);
    return response.data;
  },

  deleteComplaint: async (id: string): Promise<null> => {
    const response = await axiosInstance.delete(`/complaints/${id}`);
    return response.data;
  },

  getMyComplaints: async (): Promise<ComplaintListItem[]> => {
    const response = await axiosInstance.get('/complaints/my');
    return response.data;
  },

  getStats: async (): Promise<ComplaintStats> => {
    const response = await axiosInstance.get('/complaints/stats');
    return response.data;
  },

  exportComplaints: async (params: ComplaintsQueryParams & { format: 'excel' | 'pdf' }): Promise<Blob> => {
    const response = await axiosInstance.get('/complaints/export', {
      params,
      responseType: 'blob'
    });
    return response.data;
  }
};
