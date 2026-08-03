import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBook } from '../../../api/endpoints/library.api';

export const useCreateBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      queryClient.invalidateQueries({ queryKey: ['library-stats'] });
    },
  });
};
