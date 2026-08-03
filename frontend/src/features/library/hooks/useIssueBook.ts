import { useMutation, useQueryClient } from '@tanstack/react-query';
import { issueBook } from '../../../api/endpoints/library.api';

export const useIssueBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: issueBook,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['book', variables.bookId] });
      queryClient.invalidateQueries({ queryKey: ['book-issues'] });
      queryClient.invalidateQueries({ queryKey: ['library-stats'] });
    },
  });
};
