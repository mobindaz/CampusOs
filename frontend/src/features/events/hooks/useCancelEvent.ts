import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cancelEvent } from '../../../api/endpoints/events.api';

export function useCancelEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: cancelEvent,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['event', id] });
    }
  });
}
