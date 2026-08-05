import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { User as UserIcon, Lock, Eye, EyeOff, KeyRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Input } from '../../../components/ui/Input/Input';
import { Button } from '../../../components/ui/Button/Button';
import { loginSchema, LoginFormValues } from '../schemas/auth.schema';
import { useLogin } from '../hooks/useLogin';

export const LoginForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useLogin();
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false }
  });

  const onSubmit = async (data: LoginFormValues) => {
    await login(data);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="glass-card p-8 rounded-2xl w-full max-w-sm mx-auto"
    >
      <motion.div variants={itemVariants} className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-gray-400 text-sm">Sign in to Campus Life OS</p>
      </motion.div>

      {/* Temporary Static Login Notice */}
      <motion.div variants={itemVariants} className="mb-6 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 flex items-start gap-2.5">
        <KeyRound className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold block text-indigo-200">Offline / Static Mode Available</span>
          <span className="text-[11px] text-indigo-300/80">Username: <code className="text-white font-mono bg-indigo-950/60 px-1 py-0.5 rounded">admin</code> | Password: <code className="text-white font-mono bg-indigo-950/60 px-1 py-0.5 rounded">admin@static</code></span>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <motion.div variants={itemVariants}>
          <Input
            label="Email or Username"
            type="text"
            placeholder="admin or email@campuslife.edu"
            leftIcon={<UserIcon className="w-5 h-5" />}
            error={errors.email?.message}
            {...register('email')}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            leftIcon={<Lock className="w-5 h-5" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="hover:text-white transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            }
            error={errors.password?.message}
            {...register('password')}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div className="relative flex items-center justify-center">
              <input
                type="checkbox"
                className="peer sr-only"
                {...register('rememberMe')}
              />
              <div className="w-4 h-4 border border-white/20 rounded bg-surface-900 peer-checked:bg-brand-primary peer-checked:border-brand-primary transition-colors flex items-center justify-center">
                <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 14 14" fill="none">
                  <path d="M3 8L6 11L11 3.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor"/>
                </svg>
              </div>
            </div>
            <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Remember me</span>
          </label>

          <Link to="/forgot-password" className="text-sm text-brand-primary hover:text-indigo-400 transition-colors">
            Forgot password?
          </Link>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button type="submit" fullWidth isLoading={isLoading}>
            Sign In
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
};
