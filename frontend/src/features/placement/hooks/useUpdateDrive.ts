import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateDrive } from '../../../api/endpoints/placement.api';
import { CreatePlacementDriveRequest } from '../../../types/placement.types';

export const useUpdateDrive = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreatePlacementDriveRequest> }) => updateDrive(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['placement-drives'] });
      queryClient.invalidateQueries({ queryKey: ['placement-drive', variables.id] });
    }
  });
};
