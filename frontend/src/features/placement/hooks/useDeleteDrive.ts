import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteDrive } from '../../../api/endpoints/placement.api';

export const useDeleteDrive = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => deleteDrive(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['placement-drives'] });
    }
  });
};
