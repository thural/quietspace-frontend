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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../shared/themes/tokens';

/**
 * RSD loader styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = () => css.create({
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
    border: '2px solid ' + ColorTokens.border,
    borderTop: '2px solid ' + ColorTokens.primary,
    borderRadius: RadiusTokens.full,
    animation: 'spin 1s linear infinite',
  },

  // Dots loader styles
  dotsContainer: {
    display: 'flex',
    gap: SpacingTokens.xs,
    alignItems: 'center',
  },

  dot: {
    width: '8px',
    height: '8px',
    borderRadius: RadiusTokens.full,
    backgroundColor: ColorTokens.primary,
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
    gap: SpacingTokens.xs,
    alignItems: 'center',
  },

  bar: {
    width: '4px',
    height: '20px',
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.primary,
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
    borderRadius: RadiusTokens.full,
    backgroundColor: ColorTokens.primary,
    animation: 'pulse 1.5s ease-in-out infinite',
  },

  // Wave loader styles
  waveContainer: {
    display: 'flex',
    gap: SpacingTokens.xs,
    alignItems: 'flex-end',
  },

  wave: {
    width: '6px',
    height: '20px',
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.primary,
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
    backgroundColor: ColorTokens.border,
    borderRadius: RadiusTokens.sm,
    overflow: 'hidden',
  },

  progressBar: {
    height: '100%',
    backgroundColor: ColorTokens.primary,
    borderRadius: RadiusTokens.sm,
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
      borderTopColor: ColorTokens.primary,
    },
    '& .dot': {
      backgroundColor: ColorTokens.primary,
    },
    '& .bar': {
      backgroundColor: ColorTokens.primary,
    },
    '& .pulse': {
      backgroundColor: ColorTokens.primary,
    },
    '& .wave': {
      backgroundColor: ColorTokens.primary,
    },
    '& .progressBar': {
      backgroundColor: ColorTokens.primary,
    },
  },

  secondary: {
    '& .spinner': {
      borderTopColor: ColorTokens.secondary,
    },
    '& .dot': {
      backgroundColor: ColorTokens.secondary,
    },
    '& .bar': {
      backgroundColor: ColorTokens.secondary,
    },
    '& .pulse': {
      backgroundColor: ColorTokens.secondary,
    },
    '& .wave': {
      backgroundColor: ColorTokens.secondary,
    },
    '& .progressBar': {
      backgroundColor: ColorTokens.secondary,
    },
  },

  success: {
    '& .spinner': {
      borderTopColor: ColorTokens.success,
    },
    '& .dot': {
      backgroundColor: ColorTokens.success,
    },
    '& .bar': {
      backgroundColor: ColorTokens.success,
    },
    '& .pulse': {
      backgroundColor: ColorTokens.success,
    },
    '& .wave': {
      backgroundColor: ColorTokens.success,
    },
    '& .progressBar': {
      backgroundColor: ColorTokens.success,
    },
  },

  warning: {
    '& .spinner': {
      borderTopColor: ColorTokens.warning,
    },
    '& .dot': {
      backgroundColor: ColorTokens.warning,
    },
    '& .bar': {
      backgroundColor: ColorTokens.warning,
    },
    '& .pulse': {
      backgroundColor: ColorTokens.warning,
    },
    '& .wave': {
      backgroundColor: ColorTokens.warning,
    },
    '& .progressBar': {
      backgroundColor: ColorTokens.warning,
    },
  },

  error: {
    '& .spinner': {
      borderTopColor: ColorTokens.danger,
    },
    '& .dot': {
      backgroundColor: ColorTokens.danger,
    },
    '& .bar': {
      backgroundColor: ColorTokens.danger,
    },
    '& .pulse': {
      backgroundColor: ColorTokens.danger,
    },
    '& .wave': {
      backgroundColor: ColorTokens.danger,
    },
    '& .progressBar': {
      backgroundColor: ColorTokens.danger,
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
    marginLeft: SpacingTokens.sm,
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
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
