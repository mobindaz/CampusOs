import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teachersApi } from '../../../api/endpoints/teachers.api';
import { UpdateTeacherRequest } from '../../../types/teacher.types';

export const useUpdateTeacher = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTeacherRequest }) => 
      teachersApi.update(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      queryClient.invalidateQueries({ queryKey: ['teacher', variables.id] });
    },
  });
};
