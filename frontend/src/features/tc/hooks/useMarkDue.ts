import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useMarkDue = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { stageId: string; description: string; amount?: number } }) => tcApi.markDue(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tcApplication', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['tcApplications'] });
    },
  });
};
