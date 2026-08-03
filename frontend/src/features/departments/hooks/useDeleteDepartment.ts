import { useMutation, useQueryClient } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';

export function useDeleteDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => departmentsApi.deleteDepartment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['departments'] });
      queryClient.invalidateQueries({ queryKey: ['departmentStats'] });
    },
  });
}
