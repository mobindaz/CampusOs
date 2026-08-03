import { useMutation, useQueryClient } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';

export const useDeleteBusRoute = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: busApi.deleteRoute,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bus-routes'] });
      queryClient.invalidateQueries({ queryKey: ['transport-stats'] });
    },
  });
};
