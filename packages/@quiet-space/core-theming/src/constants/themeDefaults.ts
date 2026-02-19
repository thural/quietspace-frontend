/**
 * Theme Default Constants
 *
 * Centralized fallback values for direct theme access pattern.
 * Provides consistent default values when theme tokens are undefined.
 */

import type { ThemeTokens } from '../tokens';

// Centralized fallback values
export const THEME_DEFAULTS = {
  spacing: {
    xxs: '0.125rem',
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
    '3xl': '4rem',
    '4xl': '5rem',
    '5xl': '6rem',
    '6xl': '8rem'
  },
  colors: {
    text: {
      primary: '#000000',
      secondary: '#666666',
      tertiary: '#999999',
      inverse: '#ffffff'
    },
    background: {
      primary: '#ffffff',
      secondary: '#f5f5f5',
      tertiary: '#e5e5e5',
      overlay: 'rgba(0, 0, 0, 0.5)',
      transparent: 'transparent'
    },
    brand: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#007bff',
      600: '#0056b3',
      700: '#004085',
      800: '#002755',
      900: '#001533',
      950: '#000d1a'
    },
    semantic: {
      error: '#dc3545',
      success: '#28a745',
      warning: '#ffc107',
      info: '#17a2b8'
    },
    neutral: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',
      950: '#030712'
    },
    border: {
      light: '#e5e7eb',
      medium: '#d1d5db',
      dark: '#9ca3af'
    }
  },
  typography: {
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem'
    },
    fontWeight: {
      thin: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900'
    },
    fontFamily: {
      sans: ['system-ui', 'sans-serif'],
      serif: ['Georgia', 'Times New Roman', 'serif'],
      mono: ['Fira Code', 'Monaco', 'Consolas', 'monospace']
    },
    lineHeight: {
      tight: '1.25',
      snug: '1.375',
      normal: '1.5',
      relaxed: '1.625',
      loose: '2'
    },
    letterSpacing: {
      tighter: '-0.05em',
      tight: '-0.025em',
      normal: '0em',
      wide: '0.025em',
      wider: '0.05em',
      widest: '0.1em'
    }
  },
  radius: {
    none: '0',
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
    round: '50%'
  },
  border: {
    none: '0',
    hairline: '1px',
    xs: '1px',
    sm: '1px',
    md: '2px',
    lg: '3px',
    xl: '4px',
    '2xl': '8px'
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)'
  },
  breakpoints: {
    xs: '0px',
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
    '2xl': '1400px'
  },
  size: {
    skeleton: {
      minWidth: '120px',
      height: '1rem'
    },
    avatar: {
      xs: '1.5rem',
      sm: '2rem',
      md: '2.5rem',
      lg: '3rem'
    },
    messageCard: {
      maxWidth: '600px'
    },
    modal: {
      small: { maxWidth: '400px', width: '90%' },
      medium: { maxWidth: '600px', width: '90%' },
      large: { maxWidth: '800px', width: '90%' },
      fullscreen: { maxWidth: '100vw', width: '100vw', height: '100vh' }
    }
  },
  animation: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms'
    },
    easing: {
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out'
    }
  }
} as const;

// Helper types for optional theme
export type OptionalTheme = ThemeTokens | undefined;

// Helper function for safe property access with type inference
export const getThemeValue = <T>(
  theme: OptionalTheme,
  path: (theme: ThemeTokens) => T,
  fallback: T
): T => {
  return theme ? path(theme) : fallback;
};

// Common theme property getters with proper typing
export const getSpacing = (theme: OptionalTheme, key: keyof typeof THEME_DEFAULTS.spacing) =>
  theme?.spacing?.[key] || THEME_DEFAULTS.spacing[key];

export const getColor = (theme: OptionalTheme, path: keyof typeof THEME_DEFAULTS.colors) =>
  theme?.colors?.[path] || THEME_DEFAULTS.colors[path];

export const getTypography = (theme: OptionalTheme, path: keyof typeof THEME_DEFAULTS.typography) =>
  theme?.typography?.[path] || THEME_DEFAULTS.typography[path];

export const getRadius = (theme: OptionalTheme, key: keyof typeof THEME_DEFAULTS.radius) =>
  theme?.radius?.[key] || THEME_DEFAULTS.radius[key];

export const getBorder = (theme: OptionalTheme, key: keyof typeof THEME_DEFAULTS.border) =>
  theme?.border?.[key] || THEME_DEFAULTS.border[key];

export const getShadow = (theme: OptionalTheme, key: keyof typeof THEME_DEFAULTS.shadows) =>
  theme?.shadows?.[key] || THEME_DEFAULTS.shadows[key];

export const getBreakpoint = (theme: OptionalTheme, key: keyof typeof THEME_DEFAULTS.breakpoints) =>
  theme?.breakpoints?.[key] || THEME_DEFAULTS.breakpoints[key];
