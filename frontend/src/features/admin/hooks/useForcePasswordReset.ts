import { useMutation } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';

export const useForcePasswordReset = () => {
    return useMutation({
        mutationFn: ({ userId, newPassword }: { userId: string; newPassword?: string }) => 
            adminApi.resetPassword(userId, newPassword),
    });
};
