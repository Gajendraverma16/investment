import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  variant?: "default" | "dark" | "gold";
}

export default function Input({
  label,
  error,
  helperText,
  icon,
  iconPosition = "left",
  variant = "default",
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  const variants = {
    default: "border-border bg-white text-text-dark focus:border-champagne focus:ring-champagne/20 placeholder:text-text-muted/50",
    dark: "border-white/20 bg-white/10 backdrop-blur-sm text-white focus:border-champagne focus:ring-champagne/20 placeholder:text-white/40",
    gold: "border-champagne/30 bg-champagne/5 text-text-dark focus:border-champagne focus:ring-champagne/30 placeholder:text-text-muted/50",
  };
  
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-text-muted uppercase tracking-widest"
        >
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && iconPosition === "left" && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            {icon}
          </div>
        )}
        
        <input
          id={inputId}
          className={cn(
            "w-full px-4 py-3 rounded-xl border transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-offset-1",
            variants[variant],
            icon && iconPosition === "left" && "pl-10",
            icon && iconPosition === "right" && "pr-10",
            error
              ? "border-error focus:border-error focus:ring-error/20"
              : "",
            className
          )}
          {...props}
        />
        
        {icon && iconPosition === "right" && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted">
            {icon}
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-xs text-error mt-1">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="text-xs text-text-muted mt-1">{helperText}</p>
      )}
    </div>
  );
}
