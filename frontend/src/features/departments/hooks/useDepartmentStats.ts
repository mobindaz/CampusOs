import { useQuery } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';

export function useDepartmentStats() {
  return useQuery({
    queryKey: ['departmentStats'],
    queryFn: () => departmentsApi.getStats(),
  });
}
