import { useMutation, useQueryClient } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';
import { UpdateBusRouteRequest } from '../../../types/bus.types';

export const useUpdateBusRoute = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBusRouteRequest }) => 
      busApi.updateRoute(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['bus-routes'] });
      queryClient.invalidateQueries({ queryKey: ['bus-route', variables.id] });
    },
  });
};
