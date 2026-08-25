import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "error" | "info" | "gold" | "champagne" | "dark";
  size?: "sm" | "md" | "lg";
}

export default function Badge({
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default: "bg-stone text-text-dark border border-stone",
    success: "bg-success/10 text-success border border-success/20",
    warning: "bg-warning/10 text-warning border border-warning/20",
    error: "bg-error/10 text-error border border-error/20",
    info: "bg-info/10 text-info border border-info/20",
    gold: "bg-champagne/10 text-champagne border border-champagne/20",
    champagne: "bg-gradient-gold/20 text-champagne-dark border border-champagne/30",
    dark: "bg-obsidian/10 text-text-dark border border-obsidian/20",
  };
  
  const sizes = {
    sm: "px-2.5 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };
  
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-semibold rounded-full",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
