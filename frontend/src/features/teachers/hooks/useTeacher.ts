import { useQuery } from '@tanstack/react-query';
import { teachersApi } from '../../../api/endpoints/teachers.api';

export const useTeacher = (id: string) => {
  return useQuery({
    queryKey: ['teacher', id],
    queryFn: () => teachersApi.getById(id),
    enabled: !!id,
  });
};
