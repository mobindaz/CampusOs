import { useQuery } from '@tanstack/react-query';
import { getEventRegistrations } from '../../../api/endpoints/events.api';

export function useEventRegistrations(eventId: string | undefined) {
  return useQuery({
    queryKey: ['eventRegistrations', eventId],
    queryFn: () => eventId ? getEventRegistrations(eventId) : Promise.reject('No ID'),
    enabled: !!eventId
  });
}
