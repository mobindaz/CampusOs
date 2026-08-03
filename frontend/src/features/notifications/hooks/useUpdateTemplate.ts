import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateTemplate } from '../../../api/endpoints/notifications.api';
import { NotificationTemplate } from '../../../types/notification.types';

export const useUpdateTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<NotificationTemplate> }) => updateTemplate(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notificationTemplates'] });
    },
  });
};
