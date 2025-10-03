import { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

export default function Card({
  children,
  padding = 'md',
  shadow = 'md',
  hover = false,
  className,
  ...props
}: CardProps) {
  const baseStyles = 'bg-white rounded-lg border border-gray-200';
  
  const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };
  
  const shadowStyles = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
  };
  
  const hoverStyles = hover ? 'transition-shadow hover:shadow-lg' : '';
  
  return (
    <div
      className={clsx(
        baseStyles,
        paddingStyles[padding],
        shadowStyles[shadow],
        hoverStyles,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
