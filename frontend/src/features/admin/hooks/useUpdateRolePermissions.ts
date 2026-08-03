import { useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';

export const useUpdateRolePermissions = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ roleName, permissionNames }: { roleName: string; permissionNames: string[] }) => 
            adminApi.updateRolePermissions(roleName, permissionNames),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['roleMatrix'] });
        },
    });
};
