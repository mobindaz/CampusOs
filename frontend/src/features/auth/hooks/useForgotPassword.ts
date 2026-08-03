import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { authApi } from '../../../api/endpoints/auth.api';
import { ForgotPasswordRequest } from '../../../types/auth.types';

export const useForgotPassword = () => {
  const mutation = useMutation({
    mutationFn: (data: ForgotPasswordRequest) => authApi.forgotPassword(data),
    onSuccess: () => {
      toast.success('Password reset email sent if account exists');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to send reset email';
      toast.error(message);
    }
  });

  return {
    sendResetEmail: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isSuccess: mutation.isSuccess
  };
};
