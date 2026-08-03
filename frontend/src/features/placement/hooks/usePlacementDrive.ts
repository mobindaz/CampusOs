import { useQuery } from '@tanstack/react-query';
import { getDriveById } from '../../../api/endpoints/placement.api';

export const usePlacementDrive = (id: string) => {
  return useQuery({
    queryKey: ['placement-drive', id],
    queryFn: () => getDriveById(id),
    enabled: !!id
  });
};
