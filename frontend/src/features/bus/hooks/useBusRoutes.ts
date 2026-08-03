import { useQuery } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';
import { BusRoutesQueryParams } from '../../../types/bus.types';

export const useBusRoutes = (params?: BusRoutesQueryParams) => {
  return useQuery({
    queryKey: ['bus-routes', params],
    queryFn: () => busApi.getRoutes(params),
  });
};
