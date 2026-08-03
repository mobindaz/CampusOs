import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';

export const useSystemHealth = () => {
    return useQuery({
        queryKey: ['systemHealth'],
        queryFn: adminApi.getHealth,
        refetchInterval: 15000,
    });
};
