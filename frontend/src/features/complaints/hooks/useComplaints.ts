import { useQuery } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';
import { ComplaintsQueryParams } from '../../../types/complaint.types';

export const useComplaints = (params: ComplaintsQueryParams) => {
  return useQuery({
    queryKey: ['complaints', params],
    queryFn: () => complaintsApi.getComplaints(params),
    placeholderData: (previousData) => previousData
  });
};
