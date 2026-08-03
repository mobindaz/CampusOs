import { useMutation, useQueryClient } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';
import { PassStatus } from '../../../types/bus.types';

export const useUpdatePassStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: PassStatus }) => 
      busApi.updatePassStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bus-passes'] });
    },
  });
};
