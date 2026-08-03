import { useQuery } from '@tanstack/react-query';
import { getUnreadCount } from '../../../api/endpoints/notifications.api';

export const useUnreadCount = (userId: string | undefined) => {
  return useQuery({
    queryKey: ['unreadCount', userId],
    queryFn: () => getUnreadCount(userId!),
    enabled: !!userId,
    refetchInterval: 30000, 
  });
};
