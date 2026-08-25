import { LucideIcon } from 'lucide-react';

interface PremiumIconProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
  variant?: 'default' | 'champagne' | 'gold' | 'muted';
}

export default function PremiumIcon({
  icon: Icon,
  size = 24,
  className = '',
  variant = 'default',
}: PremiumIconProps) {
  const variantStyles = {
    default: 'text-text-dark',
    champagne: 'text-champagne',
    gold: 'text-champagneDark',
    muted: 'text-text-muted',
  };

  return (
    <Icon 
      size={size} 
      className={`${variantStyles[variant]} ${className}`} 
    />
  );
}
