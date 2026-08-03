import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, Check, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Input } from '../../../components/ui/Input/Input';
import { Button } from '../../../components/ui/Button/Button';
import { resetPasswordSchema, ResetPasswordFormValues } from '../schemas/auth.schema';
import { useResetPassword } from '../hooks/useResetPassword';

export const ResetPasswordForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  
  const { resetPassword, isLoading } = useResetPassword();
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token: token || '' }
  });

  const newPassword = watch('newPassword', '');

  const requirements = [
    { label: '8+ characters', met: newPassword.length >= 8 },
    { label: 'Uppercase letter', met: /[A-Z]/.test(newPassword) },
    { label: 'Lowercase letter', met: /[a-z]/.test(newPassword) },
    { label: 'Number', met: /[0-9]/.test(newPassword) },
    { label: 'Special character', met: /[@$!%*?&]/.test(newPassword) },
  ];

  const metCount = requirements.filter(r => r.met).length;
  let strengthColor = 'bg-surface-900';
  if (metCount > 0) strengthColor = 'bg-red-500';
  if (metCount > 2) strengthColor = 'bg-yellow-500';
  if (metCount > 4) strengthColor = 'bg-emerald-500';

  const onSubmit = async (data: ResetPasswordFormValues) => {
    await resetPassword({
      token: data.token,
      newPassword: data.newPassword,
      confirmPassword: data.confirmPassword
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8 rounded-2xl w-full max-w-sm mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Set New Password</h2>
        <p className="text-gray-400 text-sm">Create a strong password for your account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <input type="hidden" {...register('token')} />

        <div>
          <Input
            label="New Password"
            type={showNew ? 'text' : 'password'}
            placeholder="Enter new password"
            leftIcon={<Lock className="w-5 h-5" />}
            rightIcon={
              <button type="button" onClick={() => setShowNew(!showNew)} className="hover:text-white transition-colors focus:outline-none">
                {showNew ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            }
            error={errors.newPassword?.message}
            {...register('newPassword')}
          />
          
          <div className="mt-3">
            <div className="flex gap-1 h-1 mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`flex-1 rounded-full ${i <= metCount ? strengthColor : 'bg-surface-900'} transition-colors duration-300`} />
              ))}
            </div>
            <div className="space-y-1 mt-2">
              {requirements.map((req, i) => (
                <div key={i} className="flex items-center text-xs">
                  {req.met ? <Check className="w-3 h-3 text-emerald-500 mr-2" /> : <X className="w-3 h-3 text-gray-600 mr-2" />}
                  <span className={req.met ? 'text-gray-300' : 'text-gray-600'}>{req.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Input
          label="Confirm Password"
          type={showConfirm ? 'text' : 'password'}
          placeholder="Confirm new password"
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={
            <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="hover:text-white transition-colors focus:outline-none">
              {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          }
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Button type="submit" fullWidth isLoading={isLoading}>
          Reset Password
        </Button>
      </form>
    </motion.div>
  );
};
