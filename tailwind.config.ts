import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Real Estate Editorial Palette
        // Deep Charcoal Backgrounds
        charcoal: "#1A1A1A",
        "charcoal-dark": "#0F0F0F",
        "charcoal-light": "#2A2A2A",
        
        // Legacy aliases used by internal pages
        obsidian: "#0F0F0F",
        midnight: "#1A1A1A",
        stone: "#E8E0D4",
        
        // Warm Ivory Backgrounds
        ivory: "#F8F4ED",
        "ivory-warm": "#F2EBE0",
        "ivory-light": "#FAF7F2",
        
        // Soft Sand Backgrounds
        sand: "#E8E0D4",
        "sand-light": "#F0E8DC",
        "sand-warm": "#DDD4C6",
        
        // Muted Forest / Deep Olive
        forest: "#2D3D32",
        "forest-dark": "#1F2B22",
        "forest-light": "#3D4F42",
        
        // Very Restrained Champagne Gold
        champagne: "#8B7355",
        "champagne-light": "#A68B68",
        "champagne-dark": "#6B5A44",
        champagneDark: "#6B5A44",
        
        // Premium Text
        "text-dark": "#1A1A1A",
        "text-soft": "#2A2A2A",
        "text-muted": "#6B6B6B",
        "text-light": "#F8F4ED",
        
        // Status Colors - Refined
        success: "#3D5A3D",
        "success-light": "#4D6A4D",
        warning: "#8B6B3D",
        "warning-light": "#A68B4D",
        error: "#6B3D3D",
        "error-light": "#8B4D4D",
        info: "#3D4A5A",
        "info-light": "#4D5A6A",
        
        // Border Colors - Subtle
        border: "#D4CFC4",
        "border-light": "#E0D8D0",
        "border-dark": "#2A2A2A",
        
        // Text colors for hover effects
        "text-champagne": "#8B7355",
        "text-forest": "#2D3D32",
        background: "var(--background)",
        foreground: "var(--foreground)",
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
        "d-navy": "#1C1917",
        "d-goldLt": "#D4A840",
        "d-gold": "#A67C1F",
        canvas: "#FAFAF8",
        soil: "#1C1917",
        "gold-legacy": "#A67C1F",
        "goldHi": "#D4A840",
        "d-green": "#0D7A55",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      fontSize: {
        "xxs": "0.65rem",
        "xs": "0.75rem",
        "sm": "0.875rem",
        "base": "1rem",
        "lg": "1.125rem",
        "xl": "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem",
        "4xl": "2.25rem",
        "5xl": "3rem",
        "6xl": "3.75rem",
        "7xl": "4.5rem",
        "8xl": "6rem",
        "9xl": "8rem",
      },
      boxShadow: {
        soft: "0 2px 12px rgba(11,13,15,.06)",
        mid: "0 6px 28px rgba(11,13,15,.10)",
        deep: "0 16px 56px rgba(11,13,15,.16)",
        gold: "0 4px 20px rgba(201,164,92,.25)",
        "gold-light": "0 2px 12px rgba(201,164,92,.15)",
        card: "0 1px 3px rgba(11,13,15,.08), 0 4px 16px rgba(11,13,15,.04)",
        "card-hover": "0 4px 20px rgba(11,13,15,.12), 0 8px 32px rgba(11,13,15,.08)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.08)",
        "glass-dark": "0 8px 32px rgba(0, 0, 0, 0.16)",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "88": "22rem",
        "96": "24rem",
        "104": "26rem",
        "112": "28rem",
        "128": "32rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(135deg, #C9A45C 0%, #D8C6A0 50%, #C9A45C 100%)",
        "gradient-obsidian": "linear-gradient(135deg, #0A0C0E 0%, #101820 100%)",
        "gradient-ivory": "linear-gradient(135deg, #F5F2EA 0%, #E9E5DB 100%)",
        "gradient-card": "linear-gradient(145deg, #FFFFFF 0%, #F5F2EA 100%)",
        "gradient-dark": "linear-gradient(180deg, rgba(10,12,14,0.95) 0%, rgba(16,24,32,0.98) 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-in-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "fade-in-down": "fadeInDown 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "slide-down": "slideDown 0.6s ease-out",
        "scale-in": "scaleIn 0.4s ease-out",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        "premium": "cubic-bezier(0.4, 0, 0.2, 1)",
        "premium-out": "cubic-bezier(0, 0, 0.2, 1)",
      },
    },
  },
  plugins: [
    function({ addUtilities }: { addUtilities: any }) {
      addUtilities({
        '.scrollbar-hide': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
      });
    },
  ],
};
export default config;
