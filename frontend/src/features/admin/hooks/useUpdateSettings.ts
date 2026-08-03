import { useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';
import { UpdateSettingItem } from '../../../types/admin.types';

export const useUpdateSettings = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (settings: UpdateSettingItem[]) => adminApi.updateSettings(settings),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['systemSettings'] });
        },
    });
};
