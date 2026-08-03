import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteEvent } from '../../../api/endpoints/events.api';

export function useDeleteEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['eventsStats'] });
      queryClient.invalidateQueries({ queryKey: ['upcomingEvents'] });
    }
  });
}
