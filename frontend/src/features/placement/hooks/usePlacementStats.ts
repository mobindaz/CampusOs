import { useQuery } from '@tanstack/react-query';
import { getStats } from '../../../api/endpoints/placement.api';

export const usePlacementStats = () => {
  return useQuery({
    queryKey: ['placement-stats'],
    queryFn: getStats
  });
};
