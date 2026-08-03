import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teachersApi } from '../../../api/endpoints/teachers.api';
import { CreateTeacherRequest } from '../../../types/teacher.types';

export const useCreateTeacher = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTeacherRequest) => teachersApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      queryClient.invalidateQueries({ queryKey: ['teacherStats'] });
    },
  });
};
