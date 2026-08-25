import React from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold" | "dark" | "premium";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  animate?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  iconPosition = "right",
  fullWidth = false,
  animate = true,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-champagne/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-obsidian text-text-light hover:bg-midnight hover:shadow-mid focus:ring-obsidian",
    secondary: "bg-stone text-text-dark hover:bg-ivory focus:ring-stone",
    outline: "border-2 border-champagne text-champagne hover:bg-champagne hover:text-white focus:ring-champagne",
    ghost: "text-text-dark hover:bg-stone focus:ring-stone",
    gold: "bg-gradient-gold text-white hover:opacity-90 hover:scale-105 focus:ring-champagne shadow-gold",
    dark: "bg-obsidian text-white hover:bg-midnight hover:shadow-mid focus:ring-obsidian",
    premium: "bg-gradient-gold text-white hover:opacity-90 hover:scale-105 shadow-gold",
  };
  
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
    xl: "px-10 py-5 text-lg",
  };
  
  const animationClasses = animate ? "hover:-translate-y-0.5 active:translate-y-0" : "";
  
  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        animationClasses,
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {!loading && icon && iconPosition === "left" && icon}
      {children}
      {!loading && icon && iconPosition === "right" && icon}
      {!loading && !icon && (variant === "primary" || variant === "premium") && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
    </button>
  );
}
