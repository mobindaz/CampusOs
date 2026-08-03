import { useQuery } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';
import { BusPassesQueryParams } from '../../../types/bus.types';

export const useBusPasses = (params?: BusPassesQueryParams) => {
  return useQuery({
    queryKey: ['bus-passes', params],
    queryFn: () => busApi.getPasses(params),
  });
};
