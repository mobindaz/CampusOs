import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateApplicationStatus } from '../../../api/endpoints/placement.api';
import { UpdateApplicationStatusRequest } from '../../../types/placement.types';

export const useUpdateApplicationStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateApplicationStatusRequest }) => updateApplicationStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['placement-applications'] });
    }
  });
};
