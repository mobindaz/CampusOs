import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../../api/endpoints/admin.api';
import { SettingCategory } from '../../../types/admin.types';

export const useSystemSettings = (category?: SettingCategory) => {
    return useQuery({
        queryKey: ['systemSettings', category],
        queryFn: () => adminApi.getSettings(category),
    });
};
