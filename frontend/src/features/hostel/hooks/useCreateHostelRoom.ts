import { useMutation, useQueryClient } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';
import { CreateHostelRoomRequest } from '../../../types/hostel.types';

export const useCreateHostelRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateHostelRoomRequest) => hostelApi.createRoom(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hostel-rooms'] });
      queryClient.invalidateQueries({ queryKey: ['hostel-stats'] });
    },
  });
};
