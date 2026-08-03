import { useQuery } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';

export const useTransportStats = () => {
  return useQuery({
    queryKey: ['transport-stats'],
    queryFn: busApi.getStats,
  });
};
