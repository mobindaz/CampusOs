import { useQuery } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';

export const useHostelStats = () => {
  return useQuery({
    queryKey: ['hostel-stats'],
    queryFn: hostelApi.getStats,
  });
};
