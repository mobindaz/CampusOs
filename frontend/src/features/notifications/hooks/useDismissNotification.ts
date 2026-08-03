import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dismissNotification } from '../../../api/endpoints/notifications.api';

export const useDismissNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: dismissNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userNotifications'] });
    },
  });
};
