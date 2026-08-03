import { useQuery } from '@tanstack/react-query';
import { getUserNotifications } from '../../../api/endpoints/notifications.api';
import { UserNotificationsQueryParams } from '../../../types/notification.types';

export const useUserNotifications = (userId: string | undefined, params: UserNotificationsQueryParams) => {
  return useQuery({
    queryKey: ['userNotifications', userId, params],
    queryFn: () => getUserNotifications(userId!, params),
    enabled: !!userId,
    placeholderData: (prev) => prev,
  });
};
