import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useSaveWorkflowConfig = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Parameters<typeof tcApi.saveWorkflowConfig>[0]) => tcApi.saveWorkflowConfig(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tcWorkflowConfig'] });
    },
  });
};
