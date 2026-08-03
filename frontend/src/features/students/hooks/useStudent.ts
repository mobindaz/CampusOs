import { useQuery } from '@tanstack/react-query';
import { studentsApi } from '../../../api/endpoints/students.api';

export function useStudent(id?: string) {
  return useQuery({
    queryKey: ['student', id],
    queryFn: () => studentsApi.getById(id!).then((r) => r.data.data),
    enabled: !!id,
    staleTime: 30_000,
  });
}
