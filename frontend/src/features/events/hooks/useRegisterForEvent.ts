import { useMutation, useQueryClient } from '@tanstack/react-query';
import { registerForEvent } from '../../../api/endpoints/events.api';

export function useRegisterForEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: registerForEvent,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['eventRegistrations', variables.eventId] });
      queryClient.invalidateQueries({ queryKey: ['event', variables.eventId] });
      queryClient.invalidateQueries({ queryKey: ['events'] });
    }
  });
}
