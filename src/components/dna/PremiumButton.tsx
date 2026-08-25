import { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface PremiumButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  icon?: boolean;
  children: ReactNode;
  href?: string;
}

export default function PremiumButton({
  variant = 'primary',
  size = 'md',
  icon = true,
  children,
  href,
  className = '',
  ...props
}: PremiumButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300';
  
  const variantStyles = {
    primary: 'bg-gradient-gold text-white hover:opacity-90 hover:scale-105 shadow-gold',
    secondary: 'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20',
    outline: 'bg-transparent border-2 border-champagne text-champagne hover:bg-champagne hover:text-white',
    ghost: 'bg-transparent text-text-dark hover:bg-stone',
    dark: 'bg-obsidian text-white hover:bg-midnight hover:shadow-mid',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const ButtonComponent = href ? 'a' : 'button';
  const buttonProps = href ? { href } : props;

  return (
    <ButtonComponent
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...buttonProps as any}
    >
      {children}
      {icon && <ArrowRight className="w-4 h-4" />}
    </ButtonComponent>
  );
}
