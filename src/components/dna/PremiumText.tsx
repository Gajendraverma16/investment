import { ReactNode } from 'react';

interface PremiumTextProps {
  children: ReactNode;
  variant?: 'gradient-gold' | 'gradient-dark' | 'muted' | 'champagne' | 'default';
  size?: 'sm' | 'base' | 'lg' | 'xl';
  className?: string;
}

export default function PremiumText({
  children,
  variant = 'default',
  size = 'base',
  className = '',
}: PremiumTextProps) {
  const variantStyles = {
    'gradient-gold': 'bg-gradient-gold bg-clip-text text-transparent',
    'gradient-dark': 'bg-gradient-obsidian bg-clip-text text-transparent',
    muted: 'text-text-muted',
    champagne: 'text-champagne',
    default: 'text-text-dark',
  };

  const sizeStyles = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  return (
    <span className={`${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </span>
  );
}
