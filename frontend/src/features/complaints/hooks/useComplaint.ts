import { useQuery } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';

export const useComplaint = (id: string | undefined) => {
  return useQuery({
    queryKey: ['complaints', id],
    queryFn: () => complaintsApi.getComplaintById(id!),
    enabled: !!id
  });
};
