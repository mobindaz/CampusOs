import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cancelRegistration } from '../../../api/endpoints/events.api';

export function useCancelRegistration() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason, eventId }: { id: string, reason?: string, eventId: string }) => cancelRegistration(id, reason),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['eventRegistrations', variables.eventId] });
      queryClient.invalidateQueries({ queryKey: ['event', variables.eventId] });
    }
  });
}
