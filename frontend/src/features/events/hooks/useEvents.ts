import { useQuery } from '@tanstack/react-query';
import { getEvents } from '../../../api/endpoints/events.api';
import { EventsQueryParams } from '../../../types/event.types';

export function useEvents(params: EventsQueryParams) {
  return useQuery({
    queryKey: ['events', params],
    queryFn: () => getEvents(params)
  });
}
