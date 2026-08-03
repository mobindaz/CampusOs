import { useMutation, useQueryClient } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';

export const useDeallocateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => hostelApi.deallocateRoom(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hostel-allocations'] });
      queryClient.invalidateQueries({ queryKey: ['hostel-rooms'] });
      queryClient.invalidateQueries({ queryKey: ['hostel-stats'] });
    },
  });
};
