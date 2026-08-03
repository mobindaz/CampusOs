import { useQuery } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';

export const useStudentHostelAllocation = (studentId: string) => {
  return useQuery({
    queryKey: ['student-hostel-allocation', studentId],
    queryFn: () => hostelApi.getStudentAllocation(studentId),
    enabled: !!studentId,
  });
};
