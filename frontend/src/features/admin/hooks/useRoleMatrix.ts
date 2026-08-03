import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';

export const useRoleMatrix = () => {
    return useQuery({
        queryKey: ['roleMatrix'],
        queryFn: adminApi.getRoleMatrix,
    });
};
