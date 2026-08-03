import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createNotification } from '../../../api/endpoints/notifications.api';

export const useCreateNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['notificationStats'] });
    },
  });
};
