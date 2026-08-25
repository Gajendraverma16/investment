interface PremiumDividerProps {
  variant?: 'thin' | 'thick';
  className?: string;
}

export default function PremiumDivider({
  variant = 'thin',
  className = '',
}: PremiumDividerProps) {
  const variantStyles = {
    thin: 'h-px bg-gradient-to-r from-transparent via-champagne/30 to-transparent',
    thick: 'h-px bg-gradient-to-r from-transparent via-champagne to-transparent',
  };

  return (
    <div className={`w-full ${variantStyles[variant]} ${className}`} />
  );
}
