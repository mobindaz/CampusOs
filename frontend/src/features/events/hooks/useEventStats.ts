import { useQuery } from '@tanstack/react-query';
import { getEventStats } from '../../../api/endpoints/events.api';

export function useEventStats() {
  return useQuery({
    queryKey: ['eventsStats'],
    queryFn: getEventStats
  });
}
