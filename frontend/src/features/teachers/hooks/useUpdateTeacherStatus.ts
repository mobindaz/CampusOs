import { useMutation, useQueryClient } from '@tanstack/react-query';
import { teachersApi } from '../../../api/endpoints/teachers.api';
import { TeacherStatus } from '../../../types/teacher.types';

export const useUpdateTeacherStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status, reason }: { id: string; status: TeacherStatus; reason?: string }) => 
      teachersApi.updateStatus(id, status, reason),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      queryClient.invalidateQueries({ queryKey: ['teacher', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['teacherStats'] });
    },
  });
};
