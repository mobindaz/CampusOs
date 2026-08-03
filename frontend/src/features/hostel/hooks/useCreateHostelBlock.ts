import { useMutation, useQueryClient } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';
import { CreateHostelBlockRequest } from '../../../types/hostel.types';

export const useCreateHostelBlock = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateHostelBlockRequest) => hostelApi.createBlock(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hostel-blocks'] });
      queryClient.invalidateQueries({ queryKey: ['hostel-stats'] });
    },
  });
};
