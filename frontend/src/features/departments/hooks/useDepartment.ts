import { useQuery } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';

export function useDepartment(id: string) {
  return useQuery({
    queryKey: ['departments', id],
    queryFn: () => departmentsApi.getDepartmentById(id),
    enabled: !!id,
  });
}
