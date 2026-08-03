import { useQuery } from '@tanstack/react-query';
import { teachersApi } from '../../../api/endpoints/teachers.api';

export const useTeacherStats = () => {
  return useQuery({
    queryKey: ['teacherStats'],
    queryFn: () => teachersApi.getStats(),
  });
};
