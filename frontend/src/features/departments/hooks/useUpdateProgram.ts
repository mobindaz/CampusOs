import { useMutation, useQueryClient } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';
import { UpdateProgramRequest } from '../../../types/department.types';

export function useUpdateProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProgramRequest }) =>
      departmentsApi.updateProgram(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['programs'] });
    },
  });
}
