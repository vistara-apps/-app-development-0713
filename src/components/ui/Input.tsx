import React, { InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'withIcon';
}

export const Input: React.FC<InputProps> = ({
  variant = 'default',
  className,
  ...props
}) => {
  const baseClasses = 'w-full px-3 py-2 border border-border rounded-md bg-surface text-text placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors';
  
  const variants = {
    default: '',
    withIcon: 'pl-10',
  };

  return (
    <input
      className={clsx(
        baseClasses,
        variants[variant],
        className
      )}
      {...props}
    />
  );
};