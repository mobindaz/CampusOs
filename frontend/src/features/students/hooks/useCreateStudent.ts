import { useMutation, useQueryClient } from '@tanstack/react-query';
import { studentsApi } from '../../../api/endpoints/students.api';
import { CreateStudentRequest } from '../../../types/student.types';
import { toast } from 'sonner';

export function useCreateStudent() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: CreateStudentRequest) => studentsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student enrolled successfully');
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Failed to create student';
      toast.error(message);
    },
  });

  return {
    createStudent: mutation.mutateAsync,
    isLoading: mutation.isPending,
  };
}
