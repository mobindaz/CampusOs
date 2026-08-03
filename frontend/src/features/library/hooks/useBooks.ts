import { useQuery } from '@tanstack/react-query';
import { getBooks } from '../../../api/endpoints/library.api';
import { BooksQueryParams } from '../../../types/library.types';

export const useBooks = (params: BooksQueryParams) => {
  return useQuery({
    queryKey: ['books', params],
    queryFn: () => getBooks(params),
    placeholderData: (previousData) => previousData,
  });
};
