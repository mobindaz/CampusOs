import { useMutation, useQueryClient } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';
import { UpdateComplaintStatusRequest } from '../../../types/complaint.types';

export const useUpdateComplaintStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateComplaintStatusRequest }) => 
      complaintsApi.updateStatus(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['complaints'] });
      queryClient.invalidateQueries({ queryKey: ['complaints', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['complaint-stats'] });
    }
  });
};
