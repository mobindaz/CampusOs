import axiosInstance from '../axiosInstance';
import { TCApplication, TCVerification, TCWorkflowConfig, TCStats } from '../../types/tc.types';

export interface PaginatedList<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export const tcApi = {
  getApplications: async (params?: any): Promise<PaginatedList<TCApplication>> => {
    const response = await axiosInstance.get('/tc/applications', { params });
    return response.data;
  },

  getById: async (id: string): Promise<TCApplication> => {
    const response = await axiosInstance.get(`/tc/applications/${id}`);
    return response.data;
  },

  apply: async (data: { reasonForLeaving: string }): Promise<TCApplication> => {
    const response = await axiosInstance.post('/tc/applications', data);
    return response.data;
  },

  clearStage: async (id: string, data: { stageId: string; remarks?: string }): Promise<TCApplication> => {
    const response = await axiosInstance.post(`/tc/applications/${id}/clear-stage`, data);
    return response.data;
  },

  markDue: async (id: string, data: { stageId: string; description: string; amount?: number }): Promise<TCApplication> => {
    const response = await axiosInstance.post(`/tc/applications/${id}/mark-due`, data);
    return response.data;
  },

  resolveDue: async (dueId: string, data: { resolutionRemarks?: string }): Promise<TCApplication> => {
    const response = await axiosInstance.post(`/tc/dues/${dueId}/resolve`, data);
    return response.data;
  },

  issueCertificate: async (id: string, characterAndConduct?: string): Promise<TCApplication> => {
    const response = await axiosInstance.post(`/tc/applications/${id}/issue`, { characterAndConduct });
    return response.data;
  },

  verify: async (certNo: string): Promise<TCVerification> => {
    const response = await axiosInstance.get(`/tc/verify/${certNo}`);
    return response.data;
  },

  getWorkflowConfig: async (deptId?: string): Promise<TCWorkflowConfig> => {
    const response = await axiosInstance.get('/tc/workflow-config', { params: { deptId } });
    return response.data;
  },

  saveWorkflowConfig: async (data: Partial<TCWorkflowConfig>): Promise<TCWorkflowConfig> => {
    const response = await axiosInstance.post('/tc/workflow-config', data);
    return response.data;
  },

  getStats: async (): Promise<TCStats> => {
    const response = await axiosInstance.get('/tc/stats');
    return response.data;
  },

  exportTCs: async (params?: any): Promise<Blob> => {
    const response = await axiosInstance.get('/tc/export', {
      params,
      responseType: 'blob',
    });
    return response.data;
  },

  getApplicationById: async (id: string): Promise<TCApplication> => tcApi.getById(id),
  getMyApplications: async (studentId: string): Promise<PaginatedList<TCApplication>> => tcApi.getApplications({ studentId }),
  processStep: async (id: string, data: any): Promise<TCApplication> => tcApi.clearStage(id, data),
  getWorkflowTemplates: async (): Promise<TCWorkflowConfig> => tcApi.getWorkflowConfig(),
  applyForTc: async (data: any): Promise<TCApplication> => tcApi.apply(data),
};
