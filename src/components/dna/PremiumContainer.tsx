import { ReactNode } from 'react';

interface PremiumContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'narrow' | 'normal' | 'wide' | 'ultra';
}

export default function PremiumContainer({
  children,
  className = '',
  size = 'normal',
}: PremiumContainerProps) {
  const sizeStyles = {
    narrow: 'max-w-4xl',
    normal: 'max-w-6xl',
    wide: 'max-w-7xl',
    ultra: 'max-w-[1440px]',
  };

  return (
    <div className={`${sizeStyles[size]} mx-auto px-4 md:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
