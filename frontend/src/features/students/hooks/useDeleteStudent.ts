import { useMutation, useQueryClient } from '@tanstack/react-query';
import { studentsApi } from '../../../api/endpoints/students.api';
import { toast } from 'sonner';

export function useDeleteStudent() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: string) => studentsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student removed successfully');
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Failed to delete student';
      toast.error(message);
    },
  });

  return {
    deleteStudent: mutation.mutateAsync,
    isLoading: mutation.isPending,
  };
}
