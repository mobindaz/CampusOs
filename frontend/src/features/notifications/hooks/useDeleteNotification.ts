import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteNotification } from '../../../api/endpoints/notifications.api';

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['notificationStats'] });
    },
  });
};
