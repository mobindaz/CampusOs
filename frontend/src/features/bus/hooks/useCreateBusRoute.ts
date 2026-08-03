import { useMutation, useQueryClient } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';

export const useCreateBusRoute = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: busApi.createRoute,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bus-routes'] });
      queryClient.invalidateQueries({ queryKey: ['transport-stats'] });
    },
  });
};
