import { useMutation } from '@tanstack/react-query';
import { exportEvents } from '../../../api/endpoints/events.api';
import { EventsQueryParams } from '../../../types/event.types';

export function useExportEvents() {
  return useMutation({
    mutationFn: ({ params, format }: { params: EventsQueryParams, format: 'excel' | 'pdf' }) => exportEvents(params, format),
    onSuccess: (blob, variables) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `events-export.${variables.format === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    }
  });
}
