import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';

export const useSystemUsers = (params: { page: number; pageSize: number; search?: string; role?: string }) => {
    return useQuery({
        queryKey: ['systemUsers', params],
        queryFn: () => adminApi.getUsers(params),
    });
};
