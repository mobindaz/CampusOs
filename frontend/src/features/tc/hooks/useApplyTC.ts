import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useApplyTC = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { reasonForLeaving: string }) => tcApi.apply(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tcApplications'] });
      queryClient.invalidateQueries({ queryKey: ['tcStats'] });
    },
  });
};
