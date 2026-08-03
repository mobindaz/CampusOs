import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { authApi } from '../../../api/endpoints/auth.api';
import { VerifyEmailRequest } from '../../../types/auth.types';

export const useVerifyEmail = () => {
  const mutation = useMutation({
    mutationFn: (data: VerifyEmailRequest) => authApi.verifyEmail(data),
    onSuccess: () => {
      toast.success('Email verified successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to verify email';
      toast.error(message);
    }
  });

  return {
    verifyEmail: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isSuccess: mutation.isSuccess,
    error: mutation.error
  };
};
