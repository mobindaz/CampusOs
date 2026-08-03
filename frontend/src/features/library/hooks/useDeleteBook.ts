import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteBook } from '../../../api/endpoints/library.api';

export const useDeleteBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['library-stats'] });
    },
  });
};
