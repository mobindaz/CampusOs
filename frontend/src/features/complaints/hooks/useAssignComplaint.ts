import { useMutation, useQueryClient } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';
import { AssignComplaintRequest } from '../../../types/complaint.types';

export const useAssignComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: AssignComplaintRequest }) => 
      complaintsApi.assignComplaint(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['complaints'] });
      queryClient.invalidateQueries({ queryKey: ['complaints', variables.id] });
    }
  });
};
