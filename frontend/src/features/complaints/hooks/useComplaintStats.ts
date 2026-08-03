import { useQuery } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';

export const useComplaintStats = () => {
  return useQuery({
    queryKey: ['complaint-stats'],
    queryFn: () => complaintsApi.getStats()
  });
};
