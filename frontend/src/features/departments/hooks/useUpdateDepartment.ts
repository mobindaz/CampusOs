import { useMutation, useQueryClient } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';
import { UpdateDepartmentRequest } from '../../../types/department.types';

export function useUpdateDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateDepartmentRequest }) =>
      departmentsApi.updateDepartment(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['departments'] });
      queryClient.invalidateQueries({ queryKey: ['departments', id] });
    },
  });
}
