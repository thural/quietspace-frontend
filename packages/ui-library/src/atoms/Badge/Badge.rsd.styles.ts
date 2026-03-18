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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../shared/themes/tokens';

/**
 * RSD badge styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = () => css.create({
  // Base badge styles
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: `${SpacingTokens.xs} ${SpacingTokens.sm}`,
    borderRadius: RadiusTokens.full,
    fontSize: TypographyTokens.fontSizeSm,
    fontWeight: TypographyTokens.fontWeightMedium,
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
    backgroundColor: ColorTokens.surface,
    color: ColorTokens.textSecondary,
    borderColor: ColorTokens.border,
    '&:hover': {
      backgroundColor: ColorTokens.primaryHover,
      color: ColorTokens.textPrimary,
    },
  },

  primary: {
    backgroundColor: ColorTokens.primary,
    color: '#ffffff',
    borderColor: ColorTokens.primary,
    '&:hover': {
      backgroundColor: ColorTokens.primaryHover,
    },
  },

  secondary: {
    backgroundColor: ColorTokens.secondary,
    color: '#ffffff',
    borderColor: ColorTokens.secondary,
    '&:hover': {
      backgroundColor: ColorTokens.secondaryHover,
    },
  },

  success: {
    backgroundColor: ColorTokens.success,
    color: '#ffffff',
    borderColor: ColorTokens.success,
    '&:hover': {
      backgroundColor: ColorTokens.successHover,
    },
  },

  warning: {
    backgroundColor: ColorTokens.warning,
    color: ColorTokens.textPrimary,
    borderColor: ColorTokens.warning,
    '&:hover': {
      backgroundColor: ColorTokens.warningHover,
    },
  },

  error: {
    backgroundColor: ColorTokens.danger,
    color: '#ffffff',
    borderColor: ColorTokens.danger,
    '&:hover': {
      backgroundColor: ColorTokens.dangerHover,
    },
  },

  info: {
    backgroundColor: ColorTokens.info,
    color: '#ffffff',
    borderColor: ColorTokens.info,
    '&:hover': {
      backgroundColor: ColorTokens.infoHover,
    },
  },

  // Badge sizes
  xs: {
    padding: `${SpacingTokens.xs / 2} ${SpacingTokens.xs}`,
    fontSize: TypographyTokens.fontSizeXs,
    fontWeight: TypographyTokens.fontWeightMedium,
    minWidth: '16px',
    height: '16px',
  },

  sm: {
    padding: `${SpacingTokens.xs} ${SpacingTokens.sm}`,
    fontSize: TypographyTokens.fontSizeXs,
    fontWeight: TypographyTokens.fontWeightMedium,
    minWidth: '20px',
    height: '20px',
  },

  md: {
    padding: `${SpacingTokens.xs} ${SpacingTokens.sm}`,
    fontSize: TypographyTokens.fontSizeSm,
    fontWeight: TypographyTokens.fontWeightMedium,
    minWidth: '24px',
    height: '24px',
  },

  lg: {
    padding: `${SpacingTokens.sm} ${SpacingTokens.md}`,
    fontSize: TypographyTokens.fontSizeMd,
    fontWeight: TypographyTokens.fontWeightMedium,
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
    borderRadius: RadiusTokens.full,
  },

  square: {
    borderRadius: RadiusTokens.sm,
  },

  rounded: {
    borderRadius: RadiusTokens.md,
  },

  // Badge with dot indicator
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: RadiusTokens.full,
    padding: '0',
    minWidth: 'auto',
  },

  // Badge with count
  count: {
    minWidth: '20px',
    height: '20px',
    padding: '0 6px',
    fontSize: TypographyTokens.fontSizeXs,
    fontWeight: TypographyTokens.fontWeightBold,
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
    gap: SpacingTokens.xs,
  },

  // Badge outline variants
  outline: {
    backgroundColor: 'transparent',
    borderWidth: '1px',
  },

  outlinePrimary: {
    backgroundColor: 'transparent',
    color: ColorTokens.primary,
    borderColor: ColorTokens.primary,
    '&:hover': {
      backgroundColor: ColorTokens.primary,
      color: '#ffffff',
    },
  },

  outlineSecondary: {
    backgroundColor: 'transparent',
    color: ColorTokens.secondary,
    borderColor: ColorTokens.secondary,
    '&:hover': {
      backgroundColor: ColorTokens.secondary,
      color: '#ffffff',
    },
  },

  outlineSuccess: {
    backgroundColor: 'transparent',
    color: ColorTokens.success,
    borderColor: ColorTokens.success,
    '&:hover': {
      backgroundColor: ColorTokens.success,
      color: '#ffffff',
    },
  },

  outlineWarning: {
    backgroundColor: 'transparent',
    color: ColorTokens.warning,
    borderColor: ColorTokens.warning,
    '&:hover': {
      backgroundColor: ColorTokens.warning,
      color: ColorTokens.textPrimary,
    },
  },

  outlineError: {
    backgroundColor: 'transparent',
    color: ColorTokens.danger,
    borderColor: ColorTokens.danger,
    '&:hover': {
      backgroundColor: ColorTokens.danger,
      color: '#ffffff',
    },
  },

  outlineInfo: {
    backgroundColor: 'transparent',
    color: ColorTokens.info,
    borderColor: ColorTokens.info,
    '&:hover': {
      backgroundColor: ColorTokens.info,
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
    color: ColorTokens.primary,
    '&:hover': {
      backgroundColor: ColorTokens.primaryHover + '20',
    },
  },

  ghostSecondary: {
    backgroundColor: 'transparent',
    color: ColorTokens.secondary,
    '&:hover': {
      backgroundColor: ColorTokens.secondaryHover + '20',
    },
  },

  ghostSuccess: {
    backgroundColor: 'transparent',
    color: ColorTokens.success,
    '&:hover': {
      backgroundColor: ColorTokens.successHover + '20',
    },
  },

  ghostWarning: {
    backgroundColor: 'transparent',
    color: ColorTokens.warning,
    '&:hover': {
      backgroundColor: ColorTokens.warningHover + '20',
    },
  },

  ghostError: {
    backgroundColor: 'transparent',
    color: ColorTokens.danger,
    '&:hover': {
      backgroundColor: ColorTokens.dangerHover + '20',
    },
  },

  ghostInfo: {
    backgroundColor: 'transparent',
    color: ColorTokens.info,
    '&:hover': {
      backgroundColor: ColorTokens.infoHover + '20',
    },
  },

  // Focus styles
  focusable: {
    '&:focus': {
      outline: '2px solid ' + ColorTokens.primary,
      outlineOffset: '2px',
    },
  },

  // Loading animation
  loadingPulse: {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  },

  // Badge with custom colors
  customColor: {
    backgroundColor: ColorTokens.primary,
    color: '#ffffff',
  },

  // Responsive adjustments
  responsive: {
    '@media (max-width: 768px)': {
      fontSize: TypographyTokens.fontSizeXs,
      padding: `${SpacingTokens.xs / 2} ${SpacingTokens.xs}`,
    },
  },

  // Badge group styles
  group: {
    display: 'flex',
    gap: SpacingTokens.xs,
    flexWrap: 'wrap',
  },

  // Badge stack styles
  stack: {
    display: 'flex',
    '& > *': {
      marginLeft: `-${SpacingTokens.xs}`,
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
