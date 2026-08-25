import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "dark" | "gold";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  size = "lg",
  variant = "default",
  className,
}: SectionHeadingProps) {
  const alignments = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };
  
  const sizes = {
    sm: "text-2xl md:text-3xl",
    md: "text-3xl md:text-4xl",
    lg: "text-4xl md:text-5xl",
    xl: "text-5xl md:text-6xl",
  };
  
  const variants = {
    default: {
      eyebrow: "text-champagne",
      title: "text-text-dark",
      description: "text-text-muted",
    },
    dark: {
      eyebrow: "text-champagne-light",
      title: "text-white",
      description: "text-white/60",
    },
    gold: {
      eyebrow: "text-champagne-dark",
      title: "text-text-dark",
      description: "text-text-muted",
    },
  };
  
  const currentVariant = variants[variant];
  
  return (
    <div className={cn("space-y-4", alignments[align], className)}>
      {eyebrow && (
        <p className={cn("text-xs font-bold tracking-widest uppercase", currentVariant.eyebrow)}>
          {eyebrow}
        </p>
      )}
      
      <h2
        className={cn(
          "font-serif font-bold leading-tight",
          sizes[size],
          currentVariant.title
        )}
      >
        {title}
      </h2>
      
      {description && (
        <p
          className={cn(
            "text-base leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            currentVariant.description
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
