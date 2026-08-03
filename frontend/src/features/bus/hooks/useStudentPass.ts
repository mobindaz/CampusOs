import { useQuery } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';

export const useStudentPass = (studentId: string) => {
  return useQuery({
    queryKey: ['student-pass', studentId],
    queryFn: () => busApi.getStudentPass(studentId),
    enabled: !!studentId,
  });
};
