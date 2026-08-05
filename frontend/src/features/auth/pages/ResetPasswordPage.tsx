import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AuthLayout } from '../../../layouts/AuthLayout/AuthLayout';
import { ResetPasswordForm } from '../components/ResetPasswordForm';
import { ShieldAlert } from 'lucide-react';

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    document.title = "Reset Password — Campus Life OS";
  }, []);

  if (!token) {
    return (
      <AuthLayout>
        <div className="glass-card p-8 rounded-2xl w-full max-w-sm mx-auto text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Invalid Link</h2>
          <p className="text-gray-400 text-sm mb-6">
            The password reset link is invalid or has expired. Please request a new one.
          </p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <ResetPasswordForm />
    </AuthLayout>
  );
};

export default ResetPasswordPage;
