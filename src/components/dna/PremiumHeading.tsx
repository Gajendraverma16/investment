import { ReactNode } from 'react';

interface PremiumHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  children?: ReactNode;
}

export default function PremiumHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
  children,
}: PremiumHeadingProps) {
  const alignStyles = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <div className={`${alignStyles[align]} ${className}`}>
      {eyebrow && (
        <p className="text-champagne text-xs font-bold tracking-widest uppercase mb-4">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
