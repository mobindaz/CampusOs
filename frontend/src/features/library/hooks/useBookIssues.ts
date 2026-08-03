import { useQuery } from '@tanstack/react-query';
import { getBookIssues } from '../../../api/endpoints/library.api';
import { BookIssuesQueryParams } from '../../../types/library.types';

export const useBookIssues = (params: BookIssuesQueryParams) => {
  return useQuery({
    queryKey: ['book-issues', params],
    queryFn: () => getBookIssues(params),
    placeholderData: (previousData) => previousData,
  });
};
