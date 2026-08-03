import { useQuery } from '@tanstack/react-query';
import { teachersApi } from '../../../api/endpoints/teachers.api';
import { TeachersQueryParams } from '../../../types/teacher.types';

export const useTeachers = (params: TeachersQueryParams) => {
  return useQuery({
    queryKey: ['teachers', params],
    queryFn: () => teachersApi.getAll(params),
    placeholderData: (previousData) => previousData,
  });
};
