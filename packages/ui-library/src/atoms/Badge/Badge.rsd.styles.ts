/**
 * Badge RSD Styles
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
 * RSD badge styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base badge styles
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    borderRadius: theme.radius.full,
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: '1',
    textTransform: 'uppercase',
    letterSpacing: '0.025em',
    whiteSpace: 'nowrap',
    transition: 'all 0.2s ease',
    border: '1px solid transparent',
    cursor: 'default',
    userSelect: 'none',
  },

  // Badge variants
  default: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.textSecondary,
    borderColor: theme.colors.border,
    '&:hover': {
      backgroundColor: theme.colors.primary,
      color: theme.colors.textPrimary,
    },
  },

  primary: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
    borderColor: theme.colors.primary,
    '&:hover': {
      backgroundColor: theme.colors.primary,
    },
  },

  secondary: {
    backgroundColor: theme.colors.secondary,
    color: '#ffffff',
    borderColor: theme.colors.secondary,
    '&:hover': {
      backgroundColor: theme.colors.secondary,
    },
  },

  success: {
    backgroundColor: theme.colors.success,
    color: '#ffffff',
    borderColor: theme.colors.success,
    '&:hover': {
      backgroundColor: theme.colors.success,
    },
  },

  warning: {
    backgroundColor: theme.colors.warning,
    color: theme.colors.textPrimary,
    borderColor: theme.colors.warning,
    '&:hover': {
      backgroundColor: theme.colors.warning,
    },
  },

  error: {
    backgroundColor: theme.colors.danger,
    color: '#ffffff',
    borderColor: theme.colors.danger,
    '&:hover': {
      backgroundColor: theme.colors.error,
    },
  },

  info: {
    backgroundColor: theme.colors.info,
    color: '#ffffff',
    borderColor: theme.colors.info,
    '&:hover': {
      backgroundColor: theme.colors.info,
    },
  },

  // Badge sizes
  xs: {
    padding: `${theme.spacing.xs / 2} ${theme.spacing.xs}`,
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightMedium,
    minWidth: '16px',
    height: '16px',
  },

  sm: {
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightMedium,
    minWidth: '20px',
    height: '20px',
  },

  md: {
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    minWidth: '24px',
    height: '24px',
  },

  lg: {
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    minWidth: '32px',
    height: '32px',
  },

  // Badge states
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  loading: {
    opacity: 0.7,
    pointerEvents: 'none',
  },

  // Interactive states
  clickable: {
    cursor: 'pointer',
    '&:hover': {
      transform: 'scale(1.05)',
    },
    '&:active': {
      transform: 'scale(0.95)',
    },
  },

  // Badge shapes
  pill: {
    borderRadius: theme.radius.full,
  },

  square: {
    borderRadius: theme.radius.sm,
  },

  rounded: {
    borderRadius: theme.radius.md,
  },

  // Badge with dot indicator
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: theme.radius.full,
    padding: '0',
    minWidth: 'auto',
  },

  // Badge with count
  count: {
    minWidth: '20px',
    height: '20px',
    padding: '0 6px',
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightBold,
  },

  // Badge positioned (for avatars, etc.)
  positioned: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    zIndex: '1',
  },

  // Badge with icon
  withIcon: {
    gap: theme.spacing.xs,
  },

  // Badge outline variants
  outline: {
    backgroundColor: 'transparent',
    borderWidth: '1px',
  },

  outlinePrimary: {
    backgroundColor: 'transparent',
    color: theme.colors.primary,
    borderColor: theme.colors.primary,
    '&:hover': {
      backgroundColor: theme.colors.primary,
      color: '#ffffff',
    },
  },

  outlineSecondary: {
    backgroundColor: 'transparent',
    color: theme.colors.secondary,
    borderColor: theme.colors.secondary,
    '&:hover': {
      backgroundColor: theme.colors.secondary,
      color: '#ffffff',
    },
  },

  outlineSuccess: {
    backgroundColor: 'transparent',
    color: theme.colors.success,
    borderColor: theme.colors.success,
    '&:hover': {
      backgroundColor: theme.colors.success,
      color: '#ffffff',
    },
  },

  outlineWarning: {
    backgroundColor: 'transparent',
    color: theme.colors.warning,
    borderColor: theme.colors.warning,
    '&:hover': {
      backgroundColor: theme.colors.warning,
      color: theme.colors.textPrimary,
    },
  },

  outlineError: {
    backgroundColor: 'transparent',
    color: theme.colors.danger,
    borderColor: theme.colors.danger,
    '&:hover': {
      backgroundColor: theme.colors.danger,
      color: '#ffffff',
    },
  },

  outlineInfo: {
    backgroundColor: 'transparent',
    color: theme.colors.info,
    borderColor: theme.colors.info,
    '&:hover': {
      backgroundColor: theme.colors.info,
      color: '#ffffff',
    },
  },

  // Badge ghost variants
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: '0',
  },

  ghostPrimary: {
    backgroundColor: 'transparent',
    color: theme.colors.primary,
    '&:hover': {
      backgroundColor: theme.colors.primary + '20',
    },
  },

  ghostSecondary: {
    backgroundColor: 'transparent',
    color: theme.colors.secondary,
    '&:hover': {
      backgroundColor: theme.colors.secondary + '20',
    },
  },

  ghostSuccess: {
    backgroundColor: 'transparent',
    color: theme.colors.success,
    '&:hover': {
      backgroundColor: theme.colors.success + '20',
    },
  },

  ghostWarning: {
    backgroundColor: 'transparent',
    color: theme.colors.warning,
    '&:hover': {
      backgroundColor: theme.colors.warning + '20',
    },
  },

  ghostError: {
    backgroundColor: 'transparent',
    color: theme.colors.danger,
    '&:hover': {
      backgroundColor: theme.colors.error + '20',
    },
  },

  ghostInfo: {
    backgroundColor: 'transparent',
    color: theme.colors.info,
    '&:hover': {
      backgroundColor: theme.colors.info + '20',
    },
  },

  // Focus styles
  focusable: {
    '&:focus': {
      outline: '2px solid ' + theme.colors.primary,
      outlineOffset: '2px',
    },
  },

  // Loading animation
  loadingPulse: {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  },

  // Badge with custom colors
  customColor: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
  },

  // Responsive adjustments
  responsive: {
    '@media (max-width: 768px)': {
      fontSize: theme.typography.fontSizeXs,
      padding: `${theme.spacing.xs / 2} ${theme.spacing.xs}`,
    },
  },

  // Badge group styles
  group: {
    display: 'flex',
    gap: theme.spacing.xs,
    flexWrap: 'wrap',
  },

  // Badge stack styles
  stack: {
    display: 'flex',
    '& > *': {
      marginLeft: `-${theme.spacing.xs}`,
      '&:first-child': {
        marginLeft: '0',
      },
    },
  },

  // Animation keyframes
  '@keyframes pulse': {
    '0%, 100%': {
      opacity: '1',
    },
    '50%': {
      opacity: '0.5',
    },
  },
});

/**
 * Dynamic styles for RSD Badge component
 */
export const createRsdDynamicStyles = () => css.create({
  // Custom background color
  withBackgroundColor: (color: string) => ({
    backgroundColor: color,
  }),

  // Custom text color
  withTextColor: (color: string) => ({
    color: color,
  }),

  // Custom border color
  withBorderColor: (color: string) => ({
    borderColor: color,
  }),

  // Custom font size
  withFontSize: (fontSize: string | number) => ({
    fontSize: typeof fontSize === 'number' ? `${fontSize}px` : fontSize,
  }),

  // Custom padding
  withPadding: (padding: string | number) => ({
    padding: typeof padding === 'number' ? `${padding}px` : padding,
  }),

  // Custom border radius
  withBorderRadius: (radius: string | number) => ({
    borderRadius: typeof radius === 'number' ? `${radius}px` : radius,
  }),

  // Custom width
  withWidth: (width: string | number) => ({
    width: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom height
  withHeight: (height: string | number) => ({
    height: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom min-width
  withMinWidth: (minWidth: string | number) => ({
    minWidth: typeof minWidth === 'number' ? `${minWidth}px` : minWidth,
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex.toString(),
  }),

  // Custom transform
  withTransform: (transform: string) => ({
    transform: transform,
  }),

  // Custom box shadow
  withBoxShadow: (shadow: string) => ({
    boxShadow: shadow,
  }),
});
