import { useMutation, useQueryClient } from '@tanstack/react-query';
import { markAttendance } from '../../../api/endpoints/events.api';

export function useMarkAttendance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, eventId }: { id: string, eventId: string }) => markAttendance(id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['eventRegistrations', variables.eventId] });
    }
  });
}
