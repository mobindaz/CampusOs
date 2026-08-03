import { useMutation, useQueryClient } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';
import { AllocateRoomRequest } from '../../../types/hostel.types';

export const useAllocateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AllocateRoomRequest) => hostelApi.allocateRoom(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hostel-allocations'] });
      queryClient.invalidateQueries({ queryKey: ['hostel-rooms'] });
      queryClient.invalidateQueries({ queryKey: ['hostel-stats'] });
    },
  });
};
