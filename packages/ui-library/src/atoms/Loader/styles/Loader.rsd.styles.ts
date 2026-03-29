/**
 * Loader Consolidated RSD Styles
 *
 * Consolidated React Strict DOM styles using css.create with library-agnostic tokens.
 * Merges universal styles from both native and RSD implementations.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ThemeTokens from core theming for universal styling.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create consolidated RSD styles for Loader component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base loader container styles (consolidated from native + RSD)
  loaderContainer: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    verticalAlign: 'middle',
    padding: theme.spacing.sm + "px",
  },

  // Loader positioning styles (consolidated from native + RSD)
  loaderCentered: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: '9999',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Loader fullscreen styles (consolidated from native + RSD)
  loaderFullscreen: {
    position: 'fixed',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '9999',
  },

  // Loader inline styles (consolidated from native + RSD)
  loaderInline: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm + "px",
  },

  // Loader with background styles (consolidated from native + RSD)
  loaderWithBackground: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md + "px",
    padding: theme.spacing.lg + "px",
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  },

  // Size variants (consolidated from native + RSD)
  loaderXs: {
    width: '16px',
    height: '16px',
  },

  loaderSm: {
    width: '20px',
    height: '20px',
  },

  loaderMd: {
    width: '24px',
    height: '24px',
  },

  loaderLg: {
    width: '32px',
    height: '32px',
  },

  loaderXl: {
    width: '48px',
    height: '48px',
  },

  loader2xl: {
    width: '64px',
    height: '64px',
  },

  // Spinner styles (consolidated from native + RSD)
  spinner: {
    display: 'inline-block',
    border: '2px solid ' + theme.colors.border,
    borderTop: '2px solid ' + theme.colors.primary,
    borderRadius: '50%',
    animation: 'loaderSpin 1s linear infinite',
  },

  // Dots container styles (consolidated from native + RSD)
  dotsContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs + "px",
  },

  // Dot styles (consolidated from native + RSD)
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: theme.colors.primary,
    animation: 'dotsPulse 1.4s ease-in-out infinite both',
  },

  dot1: {
    animationDelay: '-0.32s',
  },

  dot2: {
    animationDelay: '-0.16s',
  },

  dot3: {
    animationDelay: '0s',
  },

  // Bars container styles (consolidated from native + RSD)
  barsContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },

  // Bar styles (consolidated from native + RSD)
  bar: {
    width: '4px',
    height: '20px',
    backgroundColor: theme.colors.primary,
    borderRadius: '2px',
    animation: 'barsScale 1.2s ease-in-out infinite',
  },

  bar1: {
    animationDelay: '-1.1s',
  },

  bar2: {
    animationDelay: '-1.0s',
  },

  bar3: {
    animationDelay: '-0.9s',
  },

  bar4: {
    animationDelay: '-0.8s',
  },

  bar5: {
    animationDelay: '-0.7s',
  },

  // Pulse styles (consolidated from native + RSD)
  pulse: {
    display: 'inline-block',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: theme.colors.primary,
    animation: 'pulseGrow 1.5s ease-in-out infinite',
  },

  // Wave container styles (consolidated from native + RSD)
  waveContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },

  // Wave styles (consolidated from native + RSD)
  wave: {
    width: '6px',
    height: '20px',
    backgroundColor: theme.colors.primary,
    borderRadius: '3px',
    animation: 'waveScale 1.2s ease-in-out infinite',
  },

  wave1: {
    animationDelay: '-1.2s',
  },

  wave2: {
    animationDelay: '-1.1s',
  },

  wave3: {
    animationDelay: '-1.0s',
  },

  wave4: {
    animationDelay: '-0.9s',
  },

  wave5: {
    animationDelay: '-0.8s',
  },

  // Progress container styles (consolidated from native + RSD)
  progressContainer: {
    width: '200px',
    height: '4px',
    backgroundColor: theme.colors.border,
    borderRadius: '2px',
    overflow: 'hidden',
  },

  // Progress bar styles (consolidated from native + RSD)
  progressBar: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: '2px',
    animation: 'progressGrow 2s ease-in-out infinite',
  },

  // Loader text styles (consolidated from native + RSD)
  loaderText: {
    marginTop: theme.spacing.sm + "px",
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    whiteSpace: 'nowrap',
  },

  // Loader text inline styles (consolidated from native + RSD)
  loaderTextInline: {
    marginTop: '0',
    marginLeft: theme.spacing.sm + "px",
  },

  // Color variants (consolidated from native + RSD)
  loaderPrimary: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
    borderTopColor: 'transparent',
  },

  loaderSecondary: {
    borderColor: theme.colors.secondary,
    backgroundColor: theme.colors.secondary,
    borderTopColor: 'transparent',
  },

  loaderSuccess: {
    borderColor: theme.colors.success,
    backgroundColor: theme.colors.success,
    borderTopColor: 'transparent',
  },

  loaderWarning: {
    borderColor: theme.colors.warning,
    backgroundColor: theme.colors.warning,
    borderTopColor: 'transparent',
  },

  loaderError: {
    borderColor: theme.colors.error,
    backgroundColor: theme.colors.error,
    borderTopColor: 'transparent',
  },

  // Speed variants (consolidated from native + RSD)
  loaderSlow: {
    animationDuration: '2s',
  },

  loaderNormal: {
    animationDuration: '1s',
  },

  loaderFast: {
    animationDuration: '0.5s',
  },

  // Interactive states (consolidated from native + RSD)
  loaderInteractive: {
    cursor: 'pointer',
  },

  loaderHovered: {
    opacity: '0.8',
  },

  loaderFocused: {
    outline: '2px solid ' + theme.colors.primary,
    outlineOffset: '2px',
  },

  // Size-specific dots (consolidated from native + RSD)
  dotsXs: {
    '& .dot': {
      width: '4px',
      height: '4px',
    },
  },

  dotsSm: {
    '& .dot': {
      width: '6px',
      height: '6px',
    },
  },

  dotsMd: {
    '& .dot': {
      width: '8px',
      height: '8px',
    },
  },

  dotsLg: {
    '& .dot': {
      width: '10px',
      height: '10px',
    },
  },

  dotsXl: {
    '& .dot': {
      width: '12px',
      height: '12px',
    },
  },

  // Size-specific bars (consolidated from native + RSD)
  barsXs: {
    '& .bar': {
      width: '2px',
      height: '12px',
    },
  },

  barsSm: {
    '& .bar': {
      width: '3px',
      height: '16px',
    },
  },

  barsMd: {
    '& .bar': {
      width: '4px',
      height: '20px',
    },
  },

  barsLg: {
    '& .bar': {
      width: '5px',
      height: '24px',
    },
  },

  barsXl: {
    '& .bar': {
      width: '6px',
      height: '28px',
    },
  },

  // Size-specific pulse (consolidated from native + RSD)
  pulseXs: {
    width: '16px',
    height: '16px',
  },

  pulseSm: {
    width: '24px',
    height: '24px',
  },

  pulseMd: {
    width: '32px',
    height: '32px',
  },

  pulseLg: {
    width: '40px',
    height: '40px',
  },

  pulseXl: {
    width: '48px',
    height: '48px',
  },

  // Size-specific progress (consolidated from native + RSD)
  progressXs: {
    width: '60px',
    height: '2px',
  },

  progressSm: {
    width: '80px',
    height: '3px',
  },

  progressMd: {
    width: '100px',
    height: '4px',
  },

  progressLg: {
    width: '120px',
    height: '5px',
  },

  progressXl: {
    width: '140px',
    height: '6px',
  },

  // Animation keyframes (consolidated from native + RSD)
  '@keyframes loaderSpin': {
    '0%': {
      transform: 'rotate(0deg)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  },

  '@keyframes dotsPulse': {
    '0%, 80%, 100%': {
      transform: 'scale(0)',
    },
    '40%': {
      transform: 'scale(1)',
    },
  },

  '@keyframes barsScale': {
    '0%, 40%, 100%': {
      transform: 'scaleY(0.4)',
    },
    '20%': {
      transform: 'scaleY(1)',
    },
  },

  '@keyframes pulseGrow': {
    '0%': {
      transform: 'scale(0)',
      opacity: '1',
    },
    '100%': {
      transform: 'scale(1)',
      opacity: '0',
    },
  },

  '@keyframes waveScale': {
    '0%, 40%, 100%': {
      transform: 'scaleY(0.4)',
    },
    '20%': {
      transform: 'scaleY(1)',
    },
  },

  '@keyframes progressGrow': {
    '0%': {
      width: '0%',
    },
    '50%': {
      width: '70%',
    },
    '100%': {
      width: '100%',
    },
  },

  // Dark mode support (consolidated from native + RSD)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      color: theme.colors.textPrimary,
    },
  },
});

/**
 * Create dynamic styles for Loader component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Custom size
  withSize: (size: string | number) => ({
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
  }),

  // Custom color
  withColor: (color: string) => ({
    '& .spinner': {
      borderTopColor: color,
    },
    '& .dot': {
      backgroundColor: color,
    },
    '& .bar': {
      backgroundColor: color,
    },
    '& .pulse': {
      backgroundColor: color,
    },
    '& .wave': {
      backgroundColor: color,
    },
    '& .progressBar': {
      backgroundColor: color,
    },
  }),

  // Custom border width
  withBorderWidth: (width: string | number) => ({
    borderWidth: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom animation duration
  withAnimationDuration: (duration: string | number) => ({
    '& .spinner': {
      animationDuration: typeof duration === 'number' ? `${duration}s` : duration,
    },
    '& .dot': {
      animationDuration: typeof duration === 'number' ? `${duration}s` : duration,
    },
    '& .bar': {
      animationDuration: typeof duration === 'number' ? `${duration}s` : duration,
    },
    '& .pulse': {
      animationDuration: typeof duration === 'number' ? `${duration}s` : duration,
    },
    '& .wave': {
      animationDuration: typeof duration === 'number' ? `${duration}s` : duration,
    },
    '& .progressBar': {
      animationDuration: typeof duration === 'number' ? `${duration}s` : duration,
    },
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex.toString(),
  }),

  // Custom background color (for fullscreen)
  withBackgroundColor: (color: string) => ({
    backgroundColor: color,
  }),

  // Custom text styles
  withText: (text: string, inline?: boolean) => ({
    marginTop: inline ? '0' : theme.spacing.sm + "px",
    marginLeft: inline ? theme.spacing.sm + "px" : '0',
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    content: text,
  }),

  // Custom positioning
  withPositioning: (centered?: boolean, fullscreen?: boolean, inline?: boolean) => {
    if (fullscreen) {
      return {
        position: 'fixed',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: '9999',
      };
    }

    if (centered) {
      return {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: '9999',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      };
    }

    if (inline) {
      return {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.sm + "px",
      };
    }

    return {};
  },

  // Custom background
  withBackground: (background?: boolean) => {
    if (!background) return {};

    return {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md + "px",
      padding: theme.spacing.lg + "px",
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    };
  },

  // Custom variant styles
  withVariant: (variant: 'spinner' | 'dots' | 'bars' | 'pulse' | 'wave' | 'progress' = 'spinner', size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md') => {
    const sizeMap = {
      xs: { width: 16, height: 16 },
      sm: { width: 20, height: 20 },
      md: { width: 24, height: 24 },
      lg: { width: 32, height: 32 },
      xl: { width: 48, height: 48 },
      '2xl': { width: 64, height: 64 },
    };

    const baseSize = sizeMap[size];

    switch (variant) {
      case 'spinner':
        return {
          ...baseSize,
          borderRadius: '50%',
          border: '2px solid ' + theme.colors.border,
          borderTopColor: theme.colors.primary,
        };
      case 'dots':
        return {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: theme.spacing.xs + "px",
        };
      case 'bars':
        return {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: theme.spacing.xs,
        };
      case 'pulse':
        return {
          width: '40px',
          height: '40px',
          borderRadius: '50%',
        };
      case 'wave':
        return {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: theme.spacing.xs,
        };
      case 'progress':
        return {
          width: '200px',
          height: '4px',
          backgroundColor: theme.colors.border,
          borderRadius: '2px',
          overflow: 'hidden',
        };
      default:
        return {};
    }
  },
});
