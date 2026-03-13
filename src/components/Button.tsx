import React, { useRef } from 'react';
import { useButton, type AriaButtonProps } from 'react-aria';

interface ButtonProps extends AriaButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = (props) => {
  const {
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
  } = props;

  const ref = useRef<HTMLButtonElement>(null);
  const { buttonProps, isPressed } = useButton(props, ref);

  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2';

  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20',
    secondary: 'bg-slate-100 dark:bg-[#283039] text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700',
    outline: 'border border-white/10 bg-surface-dark hover:bg-slate-700 text-white',
    ghost: 'bg-transparent text-primary hover:bg-primary/5',
    danger: 'bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20',
  };

  const sizes = {
    sm: 'h-9 px-4 text-sm rounded-lg',
    md: 'h-11 px-6 text-base rounded-xl',
    lg: 'py-4 px-6 text-base rounded-2xl',
    xl: 'py-5 px-8 text-lg rounded-2xl',
  };

  const widthStyle = fullWidth ? 'w-full' : '';
  const pressedStyle = isPressed ? 'scale-[0.98]' : '';

  return (
    <button
      {...buttonProps}
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${pressedStyle} ${className}`}
    >
      {children}
    </button>
  );
};
