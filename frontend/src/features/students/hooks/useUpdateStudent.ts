import { useMutation, useQueryClient } from '@tanstack/react-query';
import { studentsApi } from '../../../api/endpoints/students.api';
import { UpdateStudentRequest } from '../../../types/student.types';
import { toast } from 'sonner';

export function useUpdateStudent() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateStudentRequest }) => studentsApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['student', variables.id] });
      toast.success('Student updated successfully');
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Failed to update student';
      toast.error(message);
    },
  });

  return {
    updateStudent: mutation.mutateAsync,
    isLoading: mutation.isPending,
  };
}
