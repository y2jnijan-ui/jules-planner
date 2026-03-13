import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
}) => {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div className={`
      bg-white dark:bg-[#1a242f] shadow-sm border border-slate-100 dark:border-slate-800/50 rounded-xl
      ${paddings[padding]}
      ${className}
    `}>
      {children}
    </div>
  );
};
