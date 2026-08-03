import { useQuery } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';

export const useMyComplaints = () => {
  return useQuery({
    queryKey: ['my-complaints'],
    queryFn: () => complaintsApi.getMyComplaints()
  });
};
