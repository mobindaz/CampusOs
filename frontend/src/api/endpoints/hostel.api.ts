import axiosInstance from '../axiosInstance';
import {
  HostelBlock,
  HostelRoom,
  RoomAllocation,
  CreateHostelBlockRequest,
  CreateHostelRoomRequest,
  AllocateRoomRequest,
  HostelStats,
  HostelRoomsQueryParams,
  AllocationsQueryParams,
} from '../../types/hostel.types';

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
}

export const hostelApi = {
  getBlocks: async (): Promise<HostelBlock[]> => {
    const response = await axiosInstance.get('/api/hostels/blocks');
    return response.data;
  },

  createBlock: async (data: CreateHostelBlockRequest): Promise<HostelBlock> => {
    const response = await axiosInstance.post('/api/hostels/blocks', data);
    return response.data;
  },

  getRooms: async (params: HostelRoomsQueryParams): Promise<PaginatedList<HostelRoom>> => {
    const response = await axiosInstance.get('/api/hostels/rooms', { params });
    return response.data;
  },

  getRoomById: async (id: string): Promise<HostelRoom> => {
    const response = await axiosInstance.get(`/api/hostels/rooms/${id}`);
    return response.data;
  },

  createRoom: async (data: CreateHostelRoomRequest): Promise<HostelRoom> => {
    const response = await axiosInstance.post('/api/hostels/rooms', data);
    return response.data;
  },

  getAllocations: async (params: AllocationsQueryParams): Promise<PaginatedList<RoomAllocation>> => {
    const response = await axiosInstance.get('/api/hostels/allocations', { params });
    return response.data;
  },

  allocateRoom: async (data: AllocateRoomRequest): Promise<RoomAllocation> => {
    const response = await axiosInstance.post('/api/hostels/allocations', data);
    return response.data;
  },

  deallocateRoom: async (id: string): Promise<null> => {
    const response = await axiosInstance.post(`/api/hostels/allocations/${id}/deallocate`);
    return response.data;
  },

  getStudentAllocation: async (studentId: string): Promise<RoomAllocation> => {
    const response = await axiosInstance.get(`/api/hostels/allocations/student/${studentId}`);
    return response.data;
  },

  getStats: async (): Promise<HostelStats> => {
    const response = await axiosInstance.get('/api/hostels/stats');
    return response.data;
  },

  exportHostel: async (format: 'excel' | 'pdf'): Promise<Blob> => {
    const response = await axiosInstance.get(`/api/hostels/export`, {
      params: { format },
      responseType: 'blob',
    });
    return response.data;
  },
};
