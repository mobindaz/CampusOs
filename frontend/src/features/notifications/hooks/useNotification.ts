import { useQuery } from '@tanstack/react-query';
import { getNotificationById } from '../../../api/endpoints/notifications.api';

export const useNotification = (id: string) => {
  return useQuery({
    queryKey: ['notification', id],
    queryFn: () => getNotificationById(id),
    enabled: !!id,
  });
};
