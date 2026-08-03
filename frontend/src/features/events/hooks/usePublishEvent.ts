import { useMutation, useQueryClient } from '@tanstack/react-query';
import { publishEvent } from '../../../api/endpoints/events.api';

export function usePublishEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: publishEvent,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['event', id] });
    }
  });
}
