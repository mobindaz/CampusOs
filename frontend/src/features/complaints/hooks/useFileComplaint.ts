import { useMutation, useQueryClient } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';
import { FileComplaintRequest } from '../../../types/complaint.types';

export const useFileComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: FileComplaintRequest) => complaintsApi.fileComplaint(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['complaints'] });
      queryClient.invalidateQueries({ queryKey: ['my-complaints'] });
      queryClient.invalidateQueries({ queryKey: ['complaint-stats'] });
    }
  });
};
