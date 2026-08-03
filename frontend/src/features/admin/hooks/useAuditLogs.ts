import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';

export const useAuditLogs = (params: { page: number; pageSize: number; severity?: number; search?: string }) => {
    return useQuery({
        queryKey: ['auditLogs', params],
        queryFn: () => adminApi.getAuditLogs(params),
    });
};
