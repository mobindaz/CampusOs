import { useMutation, useQueryClient } from '@tanstack/react-query';
import { archiveNotification } from '../../../api/endpoints/notifications.api';

export const useArchiveNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: archiveNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userNotifications'] });
    },
  });
};
