import { useQuery } from '@tanstack/react-query';
import { getStats } from '../../../api/endpoints/library.api';

export const useLibraryStats = () => {
  return useQuery({
    queryKey: ['library-stats'],
    queryFn: getStats,
  });
};
