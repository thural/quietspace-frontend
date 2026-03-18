/**
 * Card RSD Styles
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
 * RSD card styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = () => css.create({
  // Base card styles
  base: {
    display: 'block',
    backgroundColor: ColorTokens.background,
    border: '1px solid transparent',
    borderRadius: RadiusTokens.md,
    padding: SpacingTokens.md,
    transition: 'all 0.2s ease',
    position: 'relative',
    overflow: 'hidden',
  },

  // Card variants
  default: {
    border: `1px solid ${ColorTokens.border}`,
    backgroundColor: ColorTokens.background,
    '&:hover': {
      borderColor: ColorTokens.primary,
      boxShadow: `0 4px 12px ${ColorTokens.shadow}20`,
    },
  },

  outlined: {
    border: `2px solid ${ColorTokens.border}`,
    backgroundColor: 'transparent',
    '&:hover': {
      borderColor: ColorTokens.primary,
      backgroundColor: ColorTokens.primaryHover,
    },
  },

  elevated: {
    border: '1px solid transparent',
    backgroundColor: ColorTokens.background,
    boxShadow: `0 2px 8px ${ColorTokens.shadow}15`,
    '&:hover': {
      boxShadow: `0 8px 24px ${ColorTokens.shadow}25`,
      transform: 'translateY(-2px)',
    },
  },

  filled: {
    border: '1px solid transparent',
    backgroundColor: ColorTokens.surface,
    '&:hover': {
      backgroundColor: ColorTokens.primaryHover,
    },
  },

  ghost: {
    border: 'none',
    backgroundColor: 'transparent',
    '&:hover': {
      backgroundColor: ColorTokens.primaryHover,
    },
  },

  // Card sizes
  sm: {
    padding: SpacingTokens.sm,
    borderRadius: RadiusTokens.sm,
  },

  md: {
    padding: SpacingTokens.md,
    borderRadius: RadiusTokens.md,
  },

  lg: {
    padding: SpacingTokens.lg,
    borderRadius: RadiusTokens.lg,
  },

  // Card states
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  selected: {
    borderColor: ColorTokens.primary,
    backgroundColor: ColorTokens.primaryHover,
    boxShadow: `0 0 0 2px ${ColorTokens.primary}30`,
  },

  loading: {
    opacity: 0.7,
    pointerEvents: 'none',
  },

  // Interactive states
  clickable: {
    cursor: 'pointer',
    '&:active': {
      transform: 'scale(0.98)',
    },
  },

  hoverable: {
    '&:hover': {
      transform: 'translateY(-1px)',
      boxShadow: `0 4px 12px ${ColorTokens.shadow}20`,
    },
  },

  // Card sections
  header: {
    marginBottom: SpacingTokens.sm,
    paddingBottom: SpacingTokens.sm,
    borderBottom: `1px solid ${ColorTokens.border}`,
  },

  title: {
    fontSize: TypographyTokens.fontSizeLg,
    fontWeight: TypographyTokens.fontWeightSemiBold,
    color: ColorTokens.textPrimary,
    margin: '0 0 ' + SpacingTokens.xs + ' 0',
  },

  subtitle: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    margin: '0',
  },

  content: {
    marginBottom: SpacingTokens.sm,
  },

  footer: {
    marginTop: SpacingTokens.sm,
    paddingTop: SpacingTokens.sm,
    borderTop: `1px solid ${ColorTokens.border}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Image styles
  imageContainer: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: RadiusTokens.sm,
    marginBottom: SpacingTokens.md,
  },

  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
    objectFit: 'cover',
  },

  imageTop: {
    marginBottom: SpacingTokens.md,
  },

  imageBottom: {
    marginTop: SpacingTokens.md,
  },

  imageLeft: {
    marginRight: SpacingTokens.md,
    float: 'left',
    maxWidth: '40%',
  },

  imageRight: {
    marginLeft: SpacingTokens.md,
    float: 'right',
    maxWidth: '40%',
  },

  imageBackground: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    zIndex: '0',
    opacity: '0.1',
  },

  // Overlay content
  overlay: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: ColorTokens.overlay,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '1',
  },

  // Badge styles
  badge: {
    position: 'absolute',
    top: SpacingTokens.sm,
    right: SpacingTokens.sm,
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.white,
    padding: `${SpacingTokens.xs} ${SpacingTokens.sm}`,
    borderRadius: RadiusTokens.full,
    fontSize: TypographyTokens.fontSizeXs,
    fontWeight: TypographyTokens.fontWeightMedium,
  },

  // Actions
  actions: {
    display: 'flex',
    gap: SpacingTokens.sm,
    justifyContent: 'flex-end',
  },

  // Custom radius options
  radiusNone: {
    borderRadius: '0',
  },

  radiusSm: {
    borderRadius: RadiusTokens.sm,
  },

  radiusMd: {
    borderRadius: RadiusTokens.md,
  },

  radiusLg: {
    borderRadius: RadiusTokens.lg,
  },

  radiusXl: {
    borderRadius: RadiusTokens.xl,
  },

  radiusFull: {
    borderRadius: RadiusTokens.full,
  },

  // Shadow options
  shadowNone: {
    boxShadow: 'none',
  },

  shadowSm: {
    boxShadow: `0 1px 3px ${ColorTokens.shadow}10`,
  },

  shadowMd: {
    boxShadow: `0 4px 6px ${ColorTokens.shadow}10`,
  },

  shadowLg: {
    boxShadow: `0 10px 15px ${ColorTokens.shadow}10`,
  },

  // Border options
  borderNone: {
    border: 'none',
  },

  borderSm: {
    borderWidth: '1px',
  },

  borderMd: {
    borderWidth: '2px',
  },

  borderLg: {
    borderWidth: '3px',
  },

  // Padding options
  paddingNone: {
    padding: '0',
  },

  paddingSm: {
    padding: SpacingTokens.sm,
  },

  paddingMd: {
    padding: SpacingTokens.md,
  },

  paddingLg: {
    padding: SpacingTokens.lg,
  },

  paddingXl: {
    padding: SpacingTokens.xl,
  },
});

/**
 * Dynamic styles for RSD Card component
 */
export const createRsdDynamicStyles = () => css.create({
  // Custom background color
  withBackgroundColor: (color: string) => ({
    backgroundColor: color,
  }),

  // Custom border color
  withBorderColor: (color: string) => ({
    borderColor: color,
  }),

  // Custom text color
  withTextColor: (color: string) => ({
    color: color,
  }),

  // Custom width
  withWidth: (width: string | number) => ({
    width: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom height
  withHeight: (height: string | number) => ({
    height: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom min-height
  withMinHeight: (height: string | number) => ({
    minHeight: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom max-height
  withMaxHeight: (height: string | number) => ({
    maxHeight: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom margin
  withMargin: (margin: string | number) => ({
    margin: typeof margin === 'number' ? `${margin}px` : margin,
  }),

  // Custom padding
  withPadding: (padding: string | number) => ({
    padding: typeof padding === 'number' ? `${padding}px` : padding,
  }),

  // Custom border radius
  withBorderRadius: (radius: string | number) => ({
    borderRadius: typeof radius === 'number' ? `${radius}px` : radius,
  }),

  // Custom shadow
  withShadow: (shadow: string) => ({
    boxShadow: shadow,
  }),
});
