import { useQuery } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';

export const useBusRoute = (id: string) => {
  return useQuery({
    queryKey: ['bus-route', id],
    queryFn: () => busApi.getRouteById(id),
    enabled: !!id,
  });
};
