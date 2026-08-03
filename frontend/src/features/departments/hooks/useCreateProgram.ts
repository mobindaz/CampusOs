import { useMutation, useQueryClient } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';
import { CreateProgramRequest } from '../../../types/department.types';

export function useCreateProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProgramRequest) => departmentsApi.createProgram(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['programs'] });
      queryClient.invalidateQueries({ queryKey: ['departmentStats'] });
    },
  });
}
