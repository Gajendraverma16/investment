import { ReactNode } from 'react';

interface PremiumSectionProps {
  children: ReactNode;
  className?: string;
  variant?: 'dark' | 'light' | 'ivory' | 'obsidian';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function PremiumSection({ 
  children, 
  className = '', 
  variant = 'light',
  padding = 'lg'
}: PremiumSectionProps) {
  const variantStyles = {
    dark: 'bg-midnight text-text-light',
    light: 'bg-ivory text-text-dark',
    ivory: 'bg-ivory text-text-dark',
    obsidian: 'bg-obsidian text-text-light',
  };

  const paddingStyles = {
    sm: 'py-16 md:py-20',
    md: 'py-20 md:py-28',
    lg: 'py-24 md:py-32',
    xl: 'py-28 md:py-36',
  };

  return (
    <section className={`${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}>
      {children}
    </section>
  );
}
