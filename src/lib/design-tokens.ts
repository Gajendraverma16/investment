/**
 * DNA Investment — Premium Design Tokens
 * Centralized design system for consistent UI implementation
 */

export const colors = {
  // Luxury Colony Investment Editorial Palette
  // Deep Charcoal Backgrounds
  charcoal: "#1A1A1A",        // Deep charcoal
  "charcoal-dark": "#0F0F0F",  // Darker charcoal
  "charcoal-light": "#2A2A2A", // Light charcoal
  
  // Warm Ivory Backgrounds
  ivory: "#F8F4ED",           // Warm ivory (primary)
  "ivory-warm": "#F2EBE0",    // Warmer ivory
  "ivory-light": "#FAF7F2",   // Light ivory
  
  // Soft Sand Backgrounds
  sand: "#E8E0D4",            // Soft sand (surfaces)
  "sand-light": "#F0E8DC",    // Light sand
  "sand-warm": "#DDD4C6",     // Warm sand
  
  // Muted Forest / Deep Olive
  forest: "#2D3D32",          // Muted forest
  "forest-dark": "#1F2B22",   // Deep olive
  "forest-light": "#3D4F42",   // Light forest
  
  // Very Restrained Champagne Gold
  champagne: "#8B7355",       // Restrained champagne (primary accent)
  "champagne-light": "#A68B68", // Light champagne
  "champagne-dark": "#6B5A44",  // Dark champagne
  
  // Text Colors
  dark: "#1A1A1A",             // Primary text
  "dark-soft": "#2A2A2A",      // Soft dark
  "dark-muted": "#4A4A4A",     // Muted dark
  light: "#F8F4ED",            // Inverted text
  muted: "#6B6B6B",            // Secondary text
  "muted-light": "#8B8B8B",    // Light muted
  
  // Status Colors - Refined
  success: "#3D5A3D",          // Forest green
  "success-light": "#4D6A4D",  // Light forest
  warning: "#8B6B3D",          // Muted gold
  "warning-light": "#A68B4D",  // Light muted gold
  error: "#6B3D3D",            // Refined burgundy
  "error-light": "#8B4D4D",    // Light burgundy
  info: "#3D4A5A",             // Muted slate
  "info-light": "#4D5A6A",     // Light slate
  
  // Border Colors - Subtle
  border: "#D4CFC4",           // Warm border
  "border-light": "#E0D8D0",   // Light border
  "border-dark": "#2A2A2A",     // Dark border
  
  // Legacy Support (for existing components)
  p: "#FAFAF8",
  "p-card": "#FFFFFF",
  "p-muted": "#F3F2EF",
  "p-ink": "#1C1917",
  "p-body": "#44403C",
  "p-sub": "#78716C",
  "p-rule": "#E7E5E4",
  "p-gold": "#A67C1F",
  "p-goldLt": "#D4A840",
  "p-goldBg": "#FEF9EC",
  "p-dark": "#1C1917",
  "p-dark2": "#292524",
  "p-pos": "#0D7A55",
  "p-posBg": "#ECFDF5",
  "p-warn": "#B45309",
  "p-err": "#B91C1C",
  "p-info": "#1D4ED8",
  
  // Old names for compatibility
  obsidian: "#1A1A1A",
  midnight: "#2A2A2A",
  cream: "#F8F4ED",
  bronze: "#8B7355",
} as const;

export const spacing = {
  xs: "0.5rem",    // 8px
  sm: "0.75rem",   // 12px
  md: "1rem",      // 16px
  lg: "1.5rem",    // 24px
  xl: "2rem",      // 32px
  "2xl": "3rem",   // 48px
  "3xl": "4rem",   // 64px
  "4xl": "6rem",   // 96px
} as const;

export const borderRadius = {
  sm: "0.375rem",   // 6px
  md: "0.5rem",     // 8px
  lg: "0.75rem",    // 12px
  xl: "1rem",       // 16px
  "2xl": "1.5rem",  // 24px
  full: "9999px",
} as const;

export const shadows = {
  soft: "0 2px 12px rgba(11,13,15,.06)",
  mid: "0 6px 28px rgba(11,13,15,.10)",
  deep: "0 16px 56px rgba(11,13,15,.16)",
  gold: "0 4px 20px rgba(201,164,92,.25)",
  card: "0 1px 3px rgba(11,13,15,.08), 0 4px 16px rgba(11,13,15,.04)",
} as const;

export const containers = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1440px",
  full: "100%",
} as const;

export const typography = {
  fontFamily: {
    sans: ["var(--font-inter)", "system-ui", "sans-serif"],
    serif: ["var(--font-playfair)", "Georgia", "serif"],
  },
  fontSize: {
    xs: "0.75rem",      // 12px
    sm: "0.875rem",     // 14px
    base: "1rem",       // 16px
    lg: "1.125rem",     // 18px
    xl: "1.25rem",      // 20px
    "2xl": "1.5rem",    // 24px
    "3xl": "1.875rem",  // 30px
    "4xl": "2.25rem",   // 36px
    "5xl": "3rem",      // 48px
    "6xl": "3.75rem",   // 60px
  },
  fontWeight: {
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },
  lineHeight: {
    tight: "1.1",
    normal: "1.5",
    relaxed: "1.75",
  },
  letterSpacing: {
    tight: "-0.025em",
    normal: "0",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
  },
} as const;

export const transitions = {
  fast: "150ms",
  normal: "300ms",
  slow: "500ms",
} as const;

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  navbar: 50,
  modal: 100,
  tooltip: 200,
} as const;

// Gradient definitions
export const gradients = {
  gold: "linear-gradient(135deg, #C9A45C 0%, #D8C6A0 50%, #C9A45C 100%)",
  obsidian: "linear-gradient(135deg, #0B0D0F 0%, #101923 100%)",
  ivory: "linear-gradient(135deg, #F5F2EA 0%, #E9E5DB 100%)",
  card: "linear-gradient(145deg, #FFFFFF 0%, #F5F2EA 100%)",
} as const;

// Animation durations
export const animation = {
  duration: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
  },
  easing: {
    ease: "cubic-bezier(0.4, 0, 0.2, 1)",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  },
} as const;
