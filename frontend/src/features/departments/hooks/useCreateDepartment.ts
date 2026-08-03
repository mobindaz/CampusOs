import { useMutation, useQueryClient } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';
import { CreateDepartmentRequest } from '../../../types/department.types';

export function useCreateDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateDepartmentRequest) => departmentsApi.createDepartment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['departments'] });
      queryClient.invalidateQueries({ queryKey: ['departmentStats'] });
    },
  });
}
