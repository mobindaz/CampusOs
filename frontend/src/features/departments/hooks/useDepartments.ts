import { useQuery } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';
import { DepartmentsQueryParams } from '../../../types/department.types';

export function useDepartments(params?: DepartmentsQueryParams) {
  return useQuery({
    queryKey: ['departments', params],
    queryFn: () => departmentsApi.getDepartments(params),
  });
}
