import { useMutation } from '@tanstack/react-query';
import { exportNotifications } from '../../../api/endpoints/notifications.api';
import { NotificationsQueryParams } from '../../../types/notification.types';

export const useExportNotifications = () => {
  return useMutation({
    mutationFn: (params: NotificationsQueryParams & { type: 'excel' | 'pdf' }) => exportNotifications(params),
    onSuccess: (blob, variables) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `notifications_export_${new Date().getTime()}.${variables.type === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    },
  });
};
