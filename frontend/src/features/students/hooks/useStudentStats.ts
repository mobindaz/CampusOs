import { useQuery } from '@tanstack/react-query';
import { studentsApi } from '../../../api/endpoints/students.api';

export function useStudentStats() {
  return useQuery({
    queryKey: ['student-stats'],
    queryFn: () => studentsApi.getStats().then((r) => r.data.data),
    staleTime: 60_000,
  });
}
