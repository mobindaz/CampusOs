import { useQuery } from '@tanstack/react-query';
import { getStats } from '../../../api/endpoints/notifications.api';

export const useNotificationStats = () => {
  return useQuery({
    queryKey: ['notificationStats'],
    queryFn: getStats,
  });
};
