import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      children,
      variant = 'primary',
      size = 'md',
      isLoading,
      leftIcon,
      rightIcon,
      fullWidth,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = "relative inline-flex items-center justify-center font-medium rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-900 overflow-hidden";
    
    const variants = {
      primary: "bg-gradient-to-r from-brand-primary to-indigo-500 hover:from-brand-primary hover:to-indigo-600 text-white focus-visible:ring-brand-primary border-none",
      secondary: "bg-brand-secondary/10 text-brand-secondary hover:bg-brand-secondary/20 focus-visible:ring-brand-secondary",
      ghost: "bg-transparent hover:bg-white/5 text-gray-300 hover:text-white border border-white/10",
      danger: "bg-red-500/10 text-red-500 hover:bg-red-500/20 focus-visible:ring-red-500",
    };

    const sizes = {
      sm: "text-sm px-3 py-1.5 h-8",
      md: "text-sm px-4 py-2.5 h-12",
      lg: "text-base px-6 py-3 h-14",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={!disabled && !isLoading ? { scale: 1.01 } : {}}
        whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
        disabled={disabled || isLoading}
        className={twMerge(
          clsx(
            baseStyles,
            variants[variant],
            sizes[size],
            fullWidth && "w-full",
            (disabled || isLoading) && "opacity-60 cursor-not-allowed",
            className
          )
        )}
        {...props}
      >
        {isLoading && (
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
        )}
        {!isLoading && leftIcon && (
          <span className="mr-2 flex items-center">{leftIcon}</span>
        )}
        <span className={clsx("flex items-center", isLoading && "opacity-0 absolute")}>
          {children as React.ReactNode}
        </span>
        {!isLoading && rightIcon && (
          <span className="ml-2 flex items-center">{rightIcon}</span>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
