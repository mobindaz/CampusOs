import { useMutation, useQueryClient } from '@tanstack/react-query';
import { applyForDrive } from '../../../api/endpoints/placement.api';
import { ApplyForDriveRequest } from '../../../types/placement.types';

export const useApplyForDrive = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ driveId, data }: { driveId: string; data: ApplyForDriveRequest }) => applyForDrive(driveId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['placement-applications'] });
      queryClient.invalidateQueries({ queryKey: ['placement-drive', variables.driveId] });
    }
  });
};
