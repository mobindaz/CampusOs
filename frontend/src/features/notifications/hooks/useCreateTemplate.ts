import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTemplate } from '../../../api/endpoints/notifications.api';

export const useCreateTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTemplate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notificationTemplates'] });
    },
  });
};
