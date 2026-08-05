import React, { useEffect } from 'react';
import { AuthLayout } from '../../../layouts/AuthLayout/AuthLayout';
import { LoginForm } from '../components/LoginForm';

export const LoginPage: React.FC = () => {
  useEffect(() => {
    document.title = "Login — Campus Life OS";
  }, []);

  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;
