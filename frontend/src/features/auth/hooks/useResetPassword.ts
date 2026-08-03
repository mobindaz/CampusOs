import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { authApi } from '../../../api/endpoints/auth.api';
import { ResetPasswordRequest } from '../../../types/auth.types';

export const useResetPassword = () => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data: ResetPasswordRequest) => authApi.resetPassword(data),
    onSuccess: () => {
      toast.success('Password reset successfully');
      navigate('/login');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to reset password';
      toast.error(message);
    }
  });

  return {
    resetPassword: mutation.mutateAsync,
    isLoading: mutation.isPending
  };
};
