/**
 * Loader RSD Styles
 *
 * RSD styling using css.create() from react-strict-dom.
 * Uses library-agnostic token system for consistent theming.
 * Follows styling boundary rule: only css.create() in .rsd.tsx files.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * RSD loader styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base loader container
  container: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    verticalAlign: 'middle',
  },

  // Base spinner styles
  spinner: {
    display: 'inline-block',
    border: '2px solid ' + theme.colors.border,
    borderTop: '2px solid ' + theme.colors.primary,
    borderRadius: theme.radius.full,
    animation: 'spin 1s linear infinite',
  },

  // Dots loader styles
  dotsContainer: {
    display: 'flex',
    gap: theme.spacing.xs,
    alignItems: 'center',
  },

  dot: {
    width: '8px',
    height: '8px',
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primary,
    animation: 'dots 1.4s ease-in-out infinite both',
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

  // Bars loader styles
  barsContainer: {
    display: 'flex',
    gap: theme.spacing.xs,
    alignItems: 'center',
  },

  bar: {
    width: '4px',
    height: '20px',
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.primary,
    animation: 'bars 1.2s ease-in-out infinite',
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

  // Pulse loader styles
  pulse: {
    display: 'inline-block',
    width: '40px',
    height: '40px',
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primary,
    animation: 'pulse 1.5s ease-in-out infinite',
  },

  // Wave loader styles
  waveContainer: {
    display: 'flex',
    gap: theme.spacing.xs,
    alignItems: 'flex-end',
  },

  wave: {
    width: '6px',
    height: '20px',
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.primary,
    animation: 'wave 1.2s ease-in-out infinite',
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

  // Progress loader styles
  progressContainer: {
    width: '100px',
    height: '4px',
    backgroundColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    overflow: 'hidden',
  },

  progressBar: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    animation: 'progress 2s ease-in-out infinite',
  },

  // Loader sizes
  xs: {
    width: '16px',
    height: '16px',
  },

  sm: {
    width: '20px',
    height: '20px',
  },

  md: {
    width: '24px',
    height: '24px',
  },

  lg: {
    width: '32px',
    height: '32px',
  },

  xl: {
    width: '40px',
    height: '40px',
  },

  '2xl': {
    width: '48px',
    height: '48px',
  },

  // Dots sizes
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

  // Bars sizes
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

  // Pulse sizes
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

  // Progress sizes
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

  // Loader colors
  primary: {
    '& .spinner': {
      borderTopColor: theme.colors.primary,
    },
    '& .dot': {
      backgroundColor: theme.colors.primary,
    },
    '& .bar': {
      backgroundColor: theme.colors.primary,
    },
    '& .pulse': {
      backgroundColor: theme.colors.primary,
    },
    '& .wave': {
      backgroundColor: theme.colors.primary,
    },
    '& .progressBar': {
      backgroundColor: theme.colors.primary,
    },
  },

  secondary: {
    '& .spinner': {
      borderTopColor: theme.colors.secondary,
    },
    '& .dot': {
      backgroundColor: theme.colors.secondary,
    },
    '& .bar': {
      backgroundColor: theme.colors.secondary,
    },
    '& .pulse': {
      backgroundColor: theme.colors.secondary,
    },
    '& .wave': {
      backgroundColor: theme.colors.secondary,
    },
    '& .progressBar': {
      backgroundColor: theme.colors.secondary,
    },
  },

  success: {
    '& .spinner': {
      borderTopColor: theme.colors.success,
    },
    '& .dot': {
      backgroundColor: theme.colors.success,
    },
    '& .bar': {
      backgroundColor: theme.colors.success,
    },
    '& .pulse': {
      backgroundColor: theme.colors.success,
    },
    '& .wave': {
      backgroundColor: theme.colors.success,
    },
    '& .progressBar': {
      backgroundColor: theme.colors.success,
    },
  },

  warning: {
    '& .spinner': {
      borderTopColor: theme.colors.warning,
    },
    '& .dot': {
      backgroundColor: theme.colors.warning,
    },
    '& .bar': {
      backgroundColor: theme.colors.warning,
    },
    '& .pulse': {
      backgroundColor: theme.colors.warning,
    },
    '& .wave': {
      backgroundColor: theme.colors.warning,
    },
    '& .progressBar': {
      backgroundColor: theme.colors.warning,
    },
  },

  error: {
    '& .spinner': {
      borderTopColor: theme.colors.error,
    },
    '& .dot': {
      backgroundColor: theme.colors.error,
    },
    '& .bar': {
      backgroundColor: theme.colors.error,
    },
    '& .pulse': {
      backgroundColor: theme.colors.error,
    },
    '& .wave': {
      backgroundColor: theme.colors.error,
    },
    '& .progressBar': {
      backgroundColor: theme.colors.error,
    },
  },

  // Loader speeds
  slow: {
    '& .spinner': {
      animationDuration: '2s',
    },
    '& .dot': {
      animationDuration: '2s',
    },
    '& .bar': {
      animationDuration: '2s',
    },
    '& .pulse': {
      animationDuration: '3s',
    },
    '& .wave': {
      animationDuration: '2s',
    },
    '& .progressBar': {
      animationDuration: '3s',
    },
  },

  normal: {
    '& .spinner': {
      animationDuration: '1s',
    },
    '& .dot': {
      animationDuration: '1.4s',
    },
    '& .bar': {
      animationDuration: '1.2s',
    },
    '& .pulse': {
      animationDuration: '1.5s',
    },
    '& .wave': {
      animationDuration: '1.2s',
    },
    '& .progressBar': {
      animationDuration: '2s',
    },
  },

  fast: {
    '& .spinner': {
      animationDuration: '0.5s',
    },
    '& .dot': {
      animationDuration: '0.7s',
    },
    '& .bar': {
      animationDuration: '0.6s',
    },
    '& .pulse': {
      animationDuration: '0.75s',
    },
    '& .wave': {
      animationDuration: '0.6s',
    },
    '& .progressBar': {
      animationDuration: '1s',
    },
  },

  // Loader text
  text: {
    marginLeft: theme.spacing.sm,
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    whiteSpace: 'nowrap',
  },

  // Centered loader
  centered: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: '9999',
  },

  // Full screen loader
  fullscreen: {
    position: 'fixed',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '9999',
  },

  // Animation keyframes
  '@keyframes spin': {
    '0%': {
      transform: 'rotate(0deg)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  },

  '@keyframes dots': {
    '0%, 80%, 100%': {
      transform: 'scale(0)',
    },
    '40%': {
      transform: 'scale(1)',
    },
  },

  '@keyframes bars': {
    '0%, 40%, 100%': {
      transform: 'scaleY(0.4)',
    },
    '20%': {
      transform: 'scaleY(1)',
    },
  },

  '@keyframes pulse': {
    '0%': {
      transform: 'scale(0)',
      opacity: '1',
    },
    '100%': {
      transform: 'scale(1)',
      opacity: '0',
    },
  },

  '@keyframes wave': {
    '0%, 40%, 100%': {
      transform: 'scaleY(0.4)',
    },
    '20%': {
      transform: 'scaleY(1)',
    },
  },

  '@keyframes progress': {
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
});

/**
 * Dynamic styles for RSD Loader component
 */
export const createRsdDynamicStyles = () => css.create({
  // Custom border width
  withBorderWidth: (width: string | number) => ({
    borderWidth: typeof width === 'number' ? `${width}px` : width,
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

  // Custom size
  withSize: (size: string | number) => ({
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex.toString(),
  }),

  // Custom background color (for fullscreen)
  withBackgroundColor: (color: string) => ({
    backgroundColor: color,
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
});
