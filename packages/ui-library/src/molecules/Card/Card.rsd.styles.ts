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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } import type { ThemeTokens } from '@quiet-space/core-theming'
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * RSD card styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base card styles
  base: {
    display: 'block',
    backgroundColor: theme.colors.background,
    border: '1px solid transparent',
    borderRadius: theme.radius.md,
    padding: theme.spacing.md + "px",
    transition: 'all 0.2s ease',
    position: 'relative',
    overflow: 'hidden',
  },

  // Card variants
  default: {
    border: `1px solid ${theme.colors.border}`,
    backgroundColor: theme.colors.background,
    '&:hover': {
      borderColor: theme.colors.primary,
      boxShadow: `0 4px 12px ${theme.colors.shadow}20`,
    },
  },

  outlined: {
    border: `2px solid ${theme.colors.border}`,
    backgroundColor: 'transparent',
    '&:hover': {
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.primaryHover,
    },
  },

  elevated: {
    border: '1px solid transparent',
    backgroundColor: theme.colors.background,
    boxShadow: `0 2px 8px ${theme.colors.shadow}15`,
    '&:hover': {
      boxShadow: `0 8px 24px ${theme.colors.shadow}25`,
      transform: 'translateY(-2px)',
    },
  },

  filled: {
    border: '1px solid transparent',
    backgroundColor: theme.colors.surface,
    '&:hover': {
      backgroundColor: theme.colors.primaryHover,
    },
  },

  ghost: {
    border: 'none',
    backgroundColor: 'transparent',
    '&:hover': {
      backgroundColor: theme.colors.primaryHover,
    },
  },

  // Card sizes
  sm: {
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.sm,
  },

  md: {
    padding: theme.spacing.md + "px",
    borderRadius: theme.radius.md,
  },

  lg: {
    padding: theme.spacing.lg + "px",
    borderRadius: theme.radius.lg,
  },

  // Card states
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  selected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryHover,
    boxShadow: `0 0 0 2px ${theme.colors.primary}30`,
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
      boxShadow: `0 4px 12px ${theme.colors.shadow}20`,
    },
  },

  // Card sections
  header: {
    marginBottom: theme.spacing.sm + "px",
    paddingBottom: theme.spacing.sm + "px",
    borderBottom: `1px solid ${theme.colors.border}`,
  },

  title: {
    fontSize: theme.typography.fontSizeLg,
    fontWeight: theme.typography.fontWeightSemiBold,
    color: theme.colors.textPrimary,
    margin: '0 0 ' + theme.spacing.xs + "px" + ' 0',
  },

  subtitle: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    margin: '0',
  },

  content: {
    marginBottom: theme.spacing.sm + "px",
  },

  footer: {
    marginTop: theme.spacing.sm + "px",
    paddingTop: theme.spacing.sm + "px",
    borderTop: `1px solid ${theme.colors.border}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Image styles
  imageContainer: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: theme.radius.sm,
    marginBottom: theme.spacing.md + "px",
  },

  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
    objectFit: 'cover',
  },

  imageTop: {
    marginBottom: theme.spacing.md + "px",
  },

  imageBottom: {
    marginTop: theme.spacing.md + "px",
  },

  imageLeft: {
    marginRight: theme.spacing.md + "px",
    float: 'left',
    maxWidth: '40%',
  },

  imageRight: {
    marginLeft: theme.spacing.md + "px",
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
    backgroundColor: theme.colors.overlay,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '1',
  },

  // Badge styles
  badge: {
    position: 'absolute',
    top: theme.spacing.sm + "px",
    right: theme.spacing.sm + "px",
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
    padding: `${theme.spacing.xs + "px"} ${theme.spacing.sm + "px"}`,
    borderRadius: theme.radius.full,
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightMedium,
  },

  // Actions
  actions: {
    display: 'flex',
    gap: theme.spacing.sm + "px",
    justifyContent: 'flex-end',
  },

  // Custom radius options
  radiusNone: {
    borderRadius: '0',
  },

  radiusSm: {
    borderRadius: theme.radius.sm,
  },

  radiusMd: {
    borderRadius: theme.radius.md,
  },

  radiusLg: {
    borderRadius: theme.radius.lg,
  },

  radiusXl: {
    borderRadius: theme.radius.xl,
  },

  radiusFull: {
    borderRadius: theme.radius.full,
  },

  // Shadow options
  shadowNone: {
    boxShadow: 'none',
  },

  shadowSm: {
    boxShadow: `0 1px 3px ${theme.colors.shadow}10`,
  },

  shadowMd: {
    boxShadow: `0 4px 6px ${theme.colors.shadow}10`,
  },

  shadowLg: {
    boxShadow: `0 10px 15px ${theme.colors.shadow}10`,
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
    padding: theme.spacing.sm + "px",
  },

  paddingMd: {
    padding: theme.spacing.md + "px",
  },

  paddingLg: {
    padding: theme.spacing.lg + "px",
  },

  paddingXl: {
    padding: theme.spacing.xl + "px",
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
