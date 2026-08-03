import { useMutation, useQueryClient } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';

export const useIssueBusPass = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: busApi.issuePass,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bus-passes'] });
      queryClient.invalidateQueries({ queryKey: ['transport-stats'] });
    },
  });
};
