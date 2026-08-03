import { useQuery } from '@tanstack/react-query';
import { getNotifications } from '../../../api/endpoints/notifications.api';
import { NotificationsQueryParams } from '../../../types/notification.types';

export const useNotifications = (params: NotificationsQueryParams) => {
  return useQuery({
    queryKey: ['notifications', 'admin', params],
    queryFn: () => getNotifications(params),
    placeholderData: (prev) => prev,
  });
};
