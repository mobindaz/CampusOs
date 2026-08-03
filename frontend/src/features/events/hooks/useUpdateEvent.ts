import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateEvent } from '../../../api/endpoints/events.api';
import { UpdateEventRequest } from '../../../types/event.types';

export function useUpdateEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string, data: UpdateEventRequest }) => updateEvent(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['event', variables.id] });
    }
  });
}
