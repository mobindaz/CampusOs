import { useQuery } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useVerifyTC = (certNo: string) => {
  return useQuery({
    queryKey: ['tcVerify', certNo],
    queryFn: () => tcApi.verify(certNo),
    enabled: !!certNo,
    retry: false,
  });
};
