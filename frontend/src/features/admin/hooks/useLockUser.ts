import { useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';

export const useLockUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ userId, reason, unlock = false }: { userId: string; reason?: string; unlock?: boolean }) => 
            unlock ? adminApi.unlockUser(userId) : adminApi.lockUser(userId, reason || ''),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['systemUsers'] });
        },
    });
};
