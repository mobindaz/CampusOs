import { useQuery } from '@tanstack/react-query';
import { departmentsApi } from '../../../api/endpoints/departments.api';
import { DepartmentsQueryParams } from '../../../types/department.types';

export function useCoursePrograms(params?: DepartmentsQueryParams) {
  return useQuery({
    queryKey: ['programs', params],
    queryFn: () => departmentsApi.getPrograms(params),
  });
}
