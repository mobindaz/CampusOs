import React, { useEffect } from 'react';
import { AuthLayout } from '../../../layouts/AuthLayout/AuthLayout';
import { ForgotPasswordForm } from '../components/ForgotPasswordForm';

export const ForgotPasswordPage: React.FC = () => {
  useEffect(() => {
    document.title = "Forgot Password — Campus Life OS";
  }, []);

  return (
    <AuthLayout>
      <ForgotPasswordForm />
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
