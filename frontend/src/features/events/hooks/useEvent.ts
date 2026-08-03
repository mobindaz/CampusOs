import { useQuery } from '@tanstack/react-query';
import { getEventById } from '../../../api/endpoints/events.api';

export function useEvent(id: string | undefined) {
  return useQuery({
    queryKey: ['event', id],
    queryFn: () => id ? getEventById(id) : Promise.reject('No ID'),
    enabled: !!id
  });
}
