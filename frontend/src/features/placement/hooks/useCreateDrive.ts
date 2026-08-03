import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createDrive } from '../../../api/endpoints/placement.api';
import { CreatePlacementDriveRequest } from '../../../types/placement.types';

export const useCreateDrive = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreatePlacementDriveRequest) => createDrive(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['placement-drives'] });
    }
  });
};
