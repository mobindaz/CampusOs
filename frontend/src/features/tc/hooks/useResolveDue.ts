import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useResolveDue = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ dueId, data }: { dueId: string; data: { resolutionRemarks?: string } }) => tcApi.resolveDue(dueId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tcApplication'] });
      queryClient.invalidateQueries({ queryKey: ['tcApplications'] });
    },
  });
};
