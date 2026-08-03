import { useMutation, useQueryClient } from '@tanstack/react-query';
import { returnBook } from '../../../api/endpoints/library.api';

export const useReturnBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: returnBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['book-issues'] });
      queryClient.invalidateQueries({ queryKey: ['library-stats'] });
    },
  });
};
