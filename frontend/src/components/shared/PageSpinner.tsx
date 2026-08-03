import React from 'react';
import { motion } from 'framer-motion';

interface PageSpinnerProps {
  label?: string;
}

export const PageSpinner: React.FC<PageSpinnerProps> = ({ label }) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-surface-950 z-50">
      <div className="relative w-16 h-16">
        <motion.div
          className="absolute inset-0 border-4 border-surface-800 rounded-full"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-transparent border-t-brand-primary rounded-full"
        />
      </div>
      {label && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm text-gray-400 font-medium"
        >
          {label}
        </motion.p>
      )}
    </div>
  );
};
