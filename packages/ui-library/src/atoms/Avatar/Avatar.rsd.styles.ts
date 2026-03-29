/**
 * Avatar RSD Styles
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
 * RSD avatar styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base avatar styles
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: theme.colors.surface,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeightMedium,
    textTransform: 'uppercase',
    transition: 'all 0.2s ease',
    border: '2px solid transparent',
  },

  // Avatar variants
  circle: {
    borderRadius: theme.radius.full,
  },

  square: {
    borderRadius: theme.radius.none,
  },

  rounded: {
    borderRadius: theme.radius.md,
  },

  hexagon: {
    borderRadius: theme.radius.md,
    clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
  },

  // Avatar sizes
  xs: {
    width: '24px',
    height: '24px',
    fontSize: theme.typography.fontSizeXs,
    lineHeight: '24px',
  },

  sm: {
    width: '32px',
    height: '32px',
    fontSize: theme.typography.fontSizeSm,
    lineHeight: '32px',
  },

  md: {
    width: '40px',
    height: '40px',
    fontSize: theme.typography.fontSizeMd,
    lineHeight: '40px',
  },

  lg: {
    width: '48px',
    height: '48px',
    fontSize: theme.typography.fontSizeLg,
    lineHeight: '48px',
  },

  xl: {
    width: '64px',
    height: '64px',
    fontSize: theme.typography.fontSizeXl,
    lineHeight: '64px',
  },

  '2xl': {
    width: '80px',
    height: '80px',
    fontSize: theme.typography.fontSize2xl,
    lineHeight: '80px',
  },

  // Avatar states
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
      boxShadow: `0 4px 12px rgba(0, 0, 0, 0.15)`,
    },
    '&:active': {
      transform: 'scale(0.95)',
    },
  },

  // Image styles
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute',
    top: '0',
    left: '0',
  },

  // Fallback text styles (when no image)
  fallback: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
  },

  // Status indicator
  status: {
    position: 'absolute',
    bottom: '0',
    right: '0',
    width: '25%',
    height: '25%',
    borderRadius: theme.radius.full,
    border: '2px solid ' + theme.colors.background,
  },

  // Status colors
  statusOnline: {
    backgroundColor: theme.colors.success,
  },

  statusOffline: {
    backgroundColor: theme.colors.textSecondary,
  },

  statusAway: {
    backgroundColor: theme.colors.warning,
  },

  statusBusy: {
    backgroundColor: theme.colors.danger,
  },

  // Badge styles
  badge: {
    position: 'absolute',
    top: '-2px',
    right: '-2px',
    backgroundColor: theme.colors.danger,
    color: '#ffffff',
    borderRadius: theme.radius.full,
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightMedium,
    minWidth: '16px',
    height: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 4px',
    border: '2px solid ' + theme.colors.background,
  },

  // Group avatar styles
  group: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },

  groupStack: {
    display: 'flex',
    '& > *': {
      marginLeft: `-${theme.spacing.xs}`,
      '&:first-child': {
        marginLeft: '0',
      },
    },
  },

  // Avatar with border
  bordered: {
    borderColor: theme.colors.border,
  },

  // Avatar with shadow
  shadowed: {
    boxShadow: `0 2px 8px rgba(0, 0, 0, 0.1)`,
  },

  // Avatar with gradient background
  gradient: {
    background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
  },

  // Avatar placeholder styles
  placeholder: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.textSecondary,
  },

  // Avatar with custom border width
  borderThin: {
    borderWidth: '1px',
  },

  borderMedium: {
    borderWidth: '2px',
  },

  borderThick: {
    borderWidth: '3px',
  },

  // Focus styles
  focusable: {
    '&:focus': {
      outline: '2px solid ' + theme.colors.primary,
      outlineOffset: '2px',
    },
  },

  // Loading overlay
  loadingOverlay: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Icon placeholder
  iconPlaceholder: {
    color: theme.colors.textSecondary,
    fontSize: '50%',
  },

  // Responsive adjustments
  responsive: {
    '@media (max-width: 768px)': {
      width: '32px',
      height: '32px',
      fontSize: theme.typography.fontSizeSm,
      lineHeight: '32px',
    },
  },
});

/**
 * Dynamic styles for RSD Avatar component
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

  // Custom width and height
  withSize: (size: string | number) => ({
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
  }),

  // Custom font size
  withFontSize: (fontSize: string | number) => ({
    fontSize: typeof fontSize === 'number' ? `${fontSize}px` : fontSize,
  }),

  // Custom border radius
  withBorderRadius: (radius: string | number) => ({
    borderRadius: typeof radius === 'number' ? `${radius}px` : radius,
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex.toString(),
  }),

  // Custom margin
  withMargin: (margin: string | number) => ({
    margin: typeof margin === 'number' ? `${margin}px` : margin,
  }),

  // Custom padding
  withPadding: (padding: string | number) => ({
    padding: typeof padding === 'number' ? `${padding}px` : padding,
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
