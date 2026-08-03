import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useIssueCertificate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, characterAndConduct }: { id: string; characterAndConduct?: string }) => tcApi.issueCertificate(id, characterAndConduct),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tcApplication', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['tcApplications'] });
      queryClient.invalidateQueries({ queryKey: ['tcStats'] });
    },
  });
};
