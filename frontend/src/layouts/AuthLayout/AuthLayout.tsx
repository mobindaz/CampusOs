import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Shield, Zap, Users } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-surface-950 overflow-hidden">
      {/* Left Panel - Hidden on mobile, 50% on desktop */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 bg-gradient-to-br from-surface-900 to-surface-950 overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          animate={{ y: [-20, 20, -20], x: [-20, 20, -20] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] left-[20%] w-64 h-64 bg-brand-primary/20 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{ y: [20, -20, 20], x: [20, -20, 20] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[20%] right-[20%] w-72 h-72 bg-brand-secondary/20 rounded-full blur-[80px]"
        />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 text-white mb-16">
            <div className="p-2.5 bg-brand-primary rounded-xl">
              <GraduationCap className="w-8 h-8" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Campus Life OS</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Empowering <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
                Campus Life
              </span>
            </h1>
            <p className="text-lg text-gray-400 max-w-md">
              The all-in-one platform to manage academics, administration, and student life efficiently.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 space-y-6">
          <FeatureItem icon={<Zap className="w-5 h-5 text-brand-primary" />} title="Lightning Fast" desc="Optimized for performance and speed." />
          <FeatureItem icon={<Shield className="w-5 h-5 text-brand-secondary" />} title="Enterprise Security" desc="Bank-grade encryption and role-based access." />
          <FeatureItem icon={<Users className="w-5 h-5 text-indigo-400" />} title="Unified Experience" desc="One platform for students, faculty, and admins." />
        </div>
      </div>

      {/* Right Panel - Form Container */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 lg:p-12 relative bg-surface-850">
        <div className="lg:hidden flex items-center gap-3 text-white mb-12">
          <div className="p-2 bg-brand-primary rounded-lg">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">Campus Life OS</span>
        </div>
        
        <div className="w-full max-w-md z-10">
          {children}
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    className="flex items-start gap-4"
  >
    <div className="p-2 bg-surface-800 rounded-lg border border-white/5">
      {icon}
    </div>
    <div>
      <h3 className="text-white font-medium">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  </motion.div>
);
