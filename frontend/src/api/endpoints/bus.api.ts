import axiosInstance from '../../api/axiosInstance';
import { 
  BusRoute, 
  BusPass, 
  CreateBusRouteRequest, 
  UpdateBusRouteRequest, 
  IssueBusPassRequest, 
  TransportStats, 
  BusRoutesQueryParams,
  BusPassesQueryParams,
  PaginatedList,
  PassStatus
} from '../../types/bus.types';

export const busApi = {
  getRoutes: async (params?: BusRoutesQueryParams): Promise<PaginatedList<BusRoute>> => {
    const { data } = await axiosInstance.get('/api/v1/transport/routes', { params });
    return data;
  },
  
  getRouteById: async (id: string): Promise<BusRoute> => {
    const { data } = await axiosInstance.get(`/api/v1/transport/routes/${id}`);
    return data;
  },

  createRoute: async (payload: CreateBusRouteRequest): Promise<BusRoute> => {
    const { data } = await axiosInstance.post('/api/v1/transport/routes', payload);
    return data;
  },

  updateRoute: async (id: string, payload: UpdateBusRouteRequest): Promise<BusRoute> => {
    const { data } = await axiosInstance.put(`/api/v1/transport/routes/${id}`, payload);
    return data;
  },

  deleteRoute: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/api/v1/transport/routes/${id}`);
  },

  getPasses: async (params?: BusPassesQueryParams): Promise<PaginatedList<BusPass>> => {
    const { data } = await axiosInstance.get('/api/v1/transport/passes', { params });
    return data;
  },

  issuePass: async (payload: IssueBusPassRequest): Promise<BusPass> => {
    const { data } = await axiosInstance.post('/api/v1/transport/passes', payload);
    return data;
  },

  updatePassStatus: async (id: string, status: PassStatus): Promise<BusPass> => {
    const { data } = await axiosInstance.patch(`/api/v1/transport/passes/${id}/status`, { status });
    return data;
  },

  getStudentPass: async (studentId: string): Promise<BusPass> => {
    const { data } = await axiosInstance.get(`/api/v1/transport/passes/student/${studentId}`);
    return data;
  },

  getStats: async (): Promise<TransportStats> => {
    const { data } = await axiosInstance.get('/api/v1/transport/stats');
    return data;
  },

  exportTransport: async (type: 'excel' | 'pdf', entity: 'routes' | 'passes'): Promise<Blob> => {
    const { data } = await axiosInstance.get(`/api/v1/transport/export`, {
      params: { type, entity },
      responseType: 'blob',
    });
    return data;
  }
};
