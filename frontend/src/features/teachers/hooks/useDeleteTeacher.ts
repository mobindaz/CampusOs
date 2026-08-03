import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teachersApi } from '../../../api/endpoints/teachers.api';

export const useDeleteTeacher = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => teachersApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      queryClient.invalidateQueries({ queryKey: ['teacherStats'] });
    },
  });
};
