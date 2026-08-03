import { useQuery } from '@tanstack/react-query';
import { getStats } from '../../../api/endpoints/fees.api';

export const useFeeStats = () => {
  return useQuery({
    queryKey: ['fee-stats'],
    queryFn: getStats,
  });
};
