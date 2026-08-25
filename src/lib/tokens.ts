/**
 * DNA Investment Design Tokens
 * Centralized design system for premium Colony Investment platform
 */

export const colors = {
  // Primary Dark Colors
  obsidian: '#0A0C0E',
  midnight: '#101820',
  charcoal: '#1A1D21',
  
  // Primary Light Colors
  ivory: '#F5F2EA',
  ivoryLight: '#FAF8F3',
  stone: '#E9E5DB',
  stoneLight: '#F0ECE4',
  
  // Accent Colors
  champagne: '#C9A45C',
  champagneLight: '#D4A840',
  champagneDark: '#A98A4D',
  sand: '#D8C6A0',
  
  // Text Colors
  textDark: '#151719',
  textLight: '#F7F5EF',
  textMuted: '#8B8982',
  textMutedLight: '#A8A498',
  
  // Border Colors
  border: '#D9D4C8',
  borderLight: '#E5E0D6',
  borderDark: '#2C2A26',
  
  // Status Colors
  success: '#0D7A55',
  successLight: '#10B981',
  warning: '#B45309',
  warningLight: '#F59E0B',
  error: '#B91C1C',
  errorLight: '#EF4444',
  info: '#1D4ED8',
  infoLight: '#3B82F6',
} as const;

export const typography = {
  fontFamily: {
    sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
    serif: ['var(--font-playfair)', 'Georgia', 'serif'],
    display: ['var(--font-playfair)', 'Georgia', 'serif'],
  },
  
  fontSize: {
    xxs: '0.65rem',
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
    '7xl': '4.5rem',
    '8xl': '6rem',
    '9xl': '8rem',
  },
  
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  
  lineHeight: {
    tight: '1.1',
    snug: '1.15',
    normal: '1.25',
    relaxed: '1.5',
    loose: '1.75',
  },
  
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
} as const;

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
  '4xl': '6rem',
  '5xl': '8rem',
  '6xl': '10rem',
  '7xl': '12rem',
  '8xl': '16rem',
} as const;

export const borderRadius = {
  none: '0',
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  '3xl': '2rem',
  '4xl': '2.5rem',
  full: '9999px',
} as const;

export const shadows = {
  soft: '0 2px 12px rgba(11,13,15,.06)',
  mid: '0 6px 28px rgba(11,13,15,.10)',
  deep: '0 16px 56px rgba(11,13,15,.16)',
  gold: '0 4px 20px rgba(201,164,92,.25)',
  goldLight: '0 2px 12px rgba(201,164,92,.15)',
  card: '0 1px 3px rgba(11,13,15,.08), 0 4px 16px rgba(11,13,15,.04)',
  cardHover: '0 4px 20px rgba(11,13,15,.12), 0 8px 32px rgba(11,13,15,.08)',
  glass: '0 8px 32px rgba(0, 0, 0, 0.08)',
  glassDark: '0 8px 32px rgba(0, 0, 0, 0.16)',
} as const;

export const breakpoints = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1440px',
  '3xl': '1920px',
} as const;

export const animation = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '700ms',
    slowest: '1000ms',
  },
  
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
} as const;

export const container = {
  narrow: 'max-w-4xl',
  normal: 'max-w-6xl',
  wide: 'max-w-7xl',
  ultra: 'max-w-[1440px]',
} as const;

export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;
