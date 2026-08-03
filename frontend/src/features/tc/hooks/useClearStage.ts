import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useClearStage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { stageId: string; remarks?: string } }) => tcApi.clearStage(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tcApplication', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['tcApplications'] });
    },
  });
};
