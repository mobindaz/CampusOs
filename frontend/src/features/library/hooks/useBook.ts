import { useQuery } from '@tanstack/react-query';
import { getBookById } from '../../../api/endpoints/library.api';

export const useBook = (id: string) => {
  return useQuery({
    queryKey: ['book', id],
    queryFn: () => getBookById(id),
    enabled: !!id,
  });
};
