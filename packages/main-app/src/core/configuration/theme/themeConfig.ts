/**
 * Theme Configuration
 *
 * Project-specific theme settings extracted from core-theming module.
 * Provides centralized theme configuration for QuietSpace application.
 */

export interface ThemeConfig {
  name: string;
  variant: 'light' | 'dark' | 'high-contrast';
  colors?: Record<string, string>;
  typography?: Record<string, unknown>;
  spacing?: Record<string, string>;
  shadows?: Record<string, string>;
  borderRadius?: Record<string, string>;
  transitions?: {
    duration: Record<string, string>;
    easing: Record<string, string>;
  };
  breakpoints?: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
  };
  zIndex?: {
    hide: number;
    auto: number;
    base: number;
    docked: number;
    dropdown: number;
    sticky: number;
    banner: number;
    overlay: number;
    modal: number;
    popover: number;
    skipLink: number;
    toast: number;
    tooltip: number;
  };
}

export const QUIET_SPACE_THEME_CONFIG: ThemeConfig = {
  name: 'quiet-space',
  variant: 'light',
  transitions: {
    duration: {
      fast: '150ms',
      normal: '250ms',
      slow: '350ms'
    },
    easing: {
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }
  },
  breakpoints: {
    xs: '375px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  },
  zIndex: {
    hide: -1,
    auto: 1,
    base: 10,
    docked: 20,
    dropdown: 30,
    sticky: 40,
    banner: 50,
    overlay: 60,
    modal: 70,
    popover: 80,
    skipLink: 90,
    toast: 100,
    tooltip: 110
  }
};

export function createThemeConfig(overrides?: Partial<ThemeConfig>): ThemeConfig {
  return {
    ...QUIET_SPACE_THEME_CONFIG,
    ...overrides
  };
}

export const THEME_VARIANTS = {
  LIGHT: 'light' as const,
  DARK: 'dark' as const,
  HIGH_CONTRAST: 'high-contrast' as const
} as const;
