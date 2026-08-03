import { useQuery } from '@tanstack/react-query';
import { getUpcomingEvents } from '../../../api/endpoints/events.api';

export function useUpcomingEvents(count: number = 5) {
  return useQuery({
    queryKey: ['upcomingEvents', count],
    queryFn: () => getUpcomingEvents(count)
  });
}
