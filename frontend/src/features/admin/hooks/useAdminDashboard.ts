import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';

export const useAdminDashboard = () => {
    return useQuery({
        queryKey: ['adminDashboard'],
        queryFn: adminApi.getDashboard,
    });
};
