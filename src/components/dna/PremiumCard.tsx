import { ReactNode } from 'react';

interface PremiumCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'dark' | 'glass' | 'glass-dark' | 'ivory';
  hover?: boolean;
  onClick?: () => void;
}

export default function PremiumCard({
  children,
  className = '',
  variant = 'default',
  hover = true,
  onClick,
}: PremiumCardProps) {
  const variantStyles = {
    default: 'bg-white rounded-2xl border border-border shadow-card',
    dark: 'bg-obsidian/10 backdrop-blur-sm rounded-2xl border border-border/20',
    glass: 'bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-glass',
    'glass-dark': 'bg-obsidian/20 backdrop-blur-md rounded-2xl border border-white/10 shadow-glass-dark',
    ivory: 'bg-ivory rounded-2xl border border-stone',
  };

  const hoverStyles = hover
    ? 'hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer'
    : '';

  return (
    <div
      className={`${variantStyles[variant]} ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
