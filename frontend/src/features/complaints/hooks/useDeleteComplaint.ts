import { useMutation, useQueryClient } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';

export const useDeleteComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => complaintsApi.deleteComplaint(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['complaints'] });
      queryClient.invalidateQueries({ queryKey: ['my-complaints'] });
      queryClient.invalidateQueries({ queryKey: ['complaint-stats'] });
    }
  });
};
