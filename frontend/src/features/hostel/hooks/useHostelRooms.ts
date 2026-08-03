import { useQuery } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';
import { HostelRoomsQueryParams } from '../../../types/hostel.types';

export const useHostelRooms = (params: HostelRoomsQueryParams) => {
  return useQuery({
    queryKey: ['hostel-rooms', params],
    queryFn: () => hostelApi.getRooms(params),
  });
};

export const useHostelRoom = (id: string) => {
  return useQuery({
    queryKey: ['hostel-room', id],
    queryFn: () => hostelApi.getRoomById(id),
    enabled: !!id,
  });
};
