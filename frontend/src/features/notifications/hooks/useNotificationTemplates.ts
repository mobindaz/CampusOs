import { useQuery } from '@tanstack/react-query';
import { getTemplates } from '../../../api/endpoints/notifications.api';

export const useNotificationTemplates = () => {
  return useQuery({
    queryKey: ['notificationTemplates'],
    queryFn: getTemplates,
  });
};
