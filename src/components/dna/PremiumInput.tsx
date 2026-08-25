import { InputHTMLAttributes } from 'react';

interface PremiumInputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'dark';
  label?: string;
  error?: string;
}

export default function PremiumInput({
  variant = 'default',
  label,
  error,
  className = '',
  ...props
}: PremiumInputProps) {
  const variantStyles = {
    default: 'w-full px-4 py-3 rounded-xl border border-border bg-white text-text-dark focus:outline-none focus:border-champagne focus:ring-2 focus:ring-champagne/20 transition-all duration-200 text-sm',
    dark: 'w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white focus:outline-none focus:border-champagne focus:ring-2 focus:ring-champagne/20 transition-all duration-200 text-sm placeholder-white/40',
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-text-dark">
          {label}
        </label>
      )}
      <input
        className={`${variantStyles[variant]} ${error ? 'border-error' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="text-error text-xs mt-1">{error}</p>
      )}
    </div>
  );
}
