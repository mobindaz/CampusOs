import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuth } from '../../../hooks/useAuth';
import { LoginRequest } from '../../../types/auth.types';
import { authApi } from '../../../api/endpoints/auth.api';

export const useLogin = () => {
  const { login: contextLogin } = useAuth();

  const mutation = useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: async (data, variables) => {
      await contextLogin(variables);
      toast.success('Successfully logged in');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to login';
      toast.error(message);
    }
  });

  return {
    login: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error
  };
};
