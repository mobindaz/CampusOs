import { useQuery } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useTCWorkflowConfig = (deptId?: string) => {
  return useQuery({
    queryKey: ['tcWorkflowConfig', deptId],
    queryFn: () => tcApi.getWorkflowConfig(deptId),
  });
};
