import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outlined" | "glass" | "gold" | "dark" | "premium";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  hover?: boolean;
  animate?: boolean;
}

export default function Card({
  variant = "default",
  padding = "lg",
  hover = false,
  animate = true,
  className,
  children,
  ...props
}: CardProps) {
  const baseStyles = "rounded-2xl transition-all duration-300";
  
  const variants = {
    default: "bg-white border border-border shadow-card",
    elevated: "bg-white border border-border shadow-mid",
    outlined: "bg-white border-2 border-champagne/20",
    glass: "bg-white/80 backdrop-blur-md border border-white/20 shadow-glass",
    gold: "bg-gradient-gold/10 border border-champagne/30",
    dark: "bg-obsidian/10 backdrop-blur-sm border border-border/20",
    premium: "bg-white border border-border shadow-card hover:shadow-card-hover",
  };
  
  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    xl: "p-10",
  };
  
  const hoverClasses = hover ? "hover:shadow-card-hover hover:-translate-y-1" : "";
  const animationClasses = animate ? "" : "transition-none";
  
  return (
    <div
      className={cn(
        baseStyles,
        variants[variant],
        paddings[padding],
        hoverClasses,
        animationClasses,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
