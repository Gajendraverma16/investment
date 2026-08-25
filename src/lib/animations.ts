/**
 * DNA Investment — Animation Utilities
 * Premium animation utilities for smooth, sophisticated interactions
 */

import { useEffect, useRef } from "react";

// Intersection Observer hook for scroll animations
export function useScrollAnimation(
  threshold = 0.1,
  rootMargin = "0px"
) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold, rootMargin }
    );

    const current = ref.current;
    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) {
        observer.unobserve(current);
      }
    };
  }, [threshold, rootMargin]);

  return ref;
}

// Staggered animation delay generator
export function getStaggerDelay(index: number, baseDelay = 100): number {
  return index * baseDelay;
}

// Smooth scroll to element
export function scrollToElement(
  elementId: string,
  offset = 80
): void {
  const element = document.getElementById(elementId);
  if (element) {
    const y = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

// Animation classes for CSS
export const animationClasses = {
  fadeIn: "animate-fade-in",
  slideUp: "animate-slide-up",
  slideDown: "animate-slide-down",
  scaleIn: "animate-scale-in",
  pulseSlow: "animate-pulse-slow",
};

// Prefers reduced motion check
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Conditional animation class
export function getAnimationClass(
  baseClass: string,
  reducedMotionClass = ""
): string {
  return prefersReducedMotion() ? reducedMotionClass : baseClass;
}
