import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { studentsApi } from '../../../api/endpoints/students.api';
import { StudentsQueryParams } from '../../../types/student.types';

export function useStudents(params: StudentsQueryParams) {
  return useQuery({
    queryKey: ['students', params],
    queryFn: () => studentsApi.getAll(params).then((r) => r.data.data),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
  });
}
