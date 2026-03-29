/**
 * Card Consolidated RSD Styles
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
 * Create consolidated RSD styles for Card component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base card container styles (consolidated from native + RSD)
  cardContainer: {
    display: 'block',
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: theme.colors.border,
    padding: theme.spacing.md + "px",
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s ease',
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
  },

  // Card variant styles (consolidated from native + RSD)
  cardElevated: {
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
    '&:hover': {
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
      transform: 'translateY(-2px)',
    },
  },

  cardOutlined: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.border,
    boxShadow: 'none',
    '&:hover': {
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.primary + '05',
    },
  },

  cardFilled: {
    backgroundColor: theme.colors.surface,
    borderWidth: 0,
    '&:hover': {
      backgroundColor: theme.colors.primary + '10',
    },
  },

  cardGhost: {
    backgroundColor: 'transparent',
    border: 'none',
    boxShadow: 'none',
    '&:hover': {
      backgroundColor: theme.colors.surface,
    },
  },

  // Card state styles (consolidated from native + RSD)
  cardHovered: {
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.2)',
    transform: 'translateY(-2px)',
    '&:hover': {
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
    },
  },

  cardPressed: {
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
    transform: 'translateY(1px)',
  },

  cardSelected: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    backgroundColor: theme.colors.primary + '10',
    boxShadow: `0 0 0 2px ${theme.colors.primary}30`,
  },

  cardDisabled: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    opacity: 0.6,
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  cardLoading: {
    opacity: 0.7,
    pointerEvents: 'none',
  },

  // Interactive states (from native + RSD)
  clickable: {
    cursor: 'pointer',
    '&:active': {
      transform: 'scale(0.98)',
    },
  },

  hoverable: {
    '&:hover': {
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    },
  },

  // Size variants (consolidated from native + RSD)
  cardSm: {
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.sm,
  },

  cardMd: {
    padding: theme.spacing.md + "px",
    borderRadius: theme.radius.md,
  },

  cardLg: {
    padding: theme.spacing.lg + "px",
    borderRadius: theme.radius.lg,
  },

  cardXl: {
    padding: theme.spacing.xl + "px",
    borderRadius: theme.radius.xl,
  },

  // Radius variants (from native)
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

  // Shadow variants (from native + RSD)
  shadowNone: {
    boxShadow: 'none',
  },

  shadowSm: {
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },

  shadowMd: {
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },

  shadowLg: {
    boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1)',
  },

  // Border variants (from RSD)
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

  // Padding variants (from RSD)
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

  // Card sections (from RSD)
  header: {
    marginBottom: theme.spacing.sm + "px",
    paddingBottom: theme.spacing.sm + "px",
    borderBottom: `1px solid ${theme.colors.border}`,
  },

  title: {
    fontSize: theme.typography.fontSizeLg,
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textPrimary,
    margin: `0 0 ${theme.spacing.xs + "px"} 0`,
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

  // Image styles (from RSD)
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

  // Overlay content (from RSD)
  overlay: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '1',
  },

  // Badge styles (from RSD)
  badge: {
    position: 'absolute',
    top: theme.spacing.sm + "px",
    right: theme.spacing.sm + "px",
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
    padding: `${theme.spacing.xs + "px"} ${theme.spacing.sm + "px"}`,
    borderRadius: theme.radius.full,
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightMedium,
  },

  // Actions (from RSD)
  actions: {
    display: 'flex',
    gap: theme.spacing.sm + "px",
    justifyContent: 'flex-end',
  },

  // Responsive styles (from native)
  responsive: {
    '@media (max-width: 640px)': {
      padding: theme.spacing.sm + "px",
      fontSize: theme.typography.fontSizeSm,
    },
  },

  // Accessibility styles (from native)
  highContrast: {
    borderWidth: 2,
    borderColor: theme.colors.textPrimary,
  },

  // Dark mode support (from RSD)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
    },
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
