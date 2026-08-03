import { useMutation, useQueryClient } from '@tanstack/react-query';
import { studentsApi } from '../../../api/endpoints/students.api';
import { StudentStatus } from '../../../types/student.types';
import { toast } from 'sonner';

export function useUpdateStudentStatus() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: StudentStatus }) => studentsApi.updateStatus(id, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['student', variables.id] });
      toast.success('Student status updated');
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Failed to update student status';
      toast.error(message);
    },
  });

  return {
    updateStatus: mutation.mutateAsync,
    isLoading: mutation.isPending,
  };
}
