/**
 * Badge Consolidated RSD Styles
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
 * Create consolidated RSD styles for Badge component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base badge container styles (consolidated from native + RSD)
  badgeContainer: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xs + "px",
    paddingVertical: (theme.spacing.xs / 2) + "px",
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surface,
    borderWidth: '1px',
    borderColor: theme.colors.border,
    minWidth: '20px',
    height: '20px',
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeightMd,
    textTransform: 'uppercase',
    letterSpacing: '0.025em',
    whiteSpace: 'nowrap',
    transition: 'all 0.2s ease-in-out',
    cursor: 'default',
    userSelect: 'none',
  },

  // Badge variant styles (consolidated from native + RSD)
  badgeDefault: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    color: theme.colors.textSecondary,
  },

  badgeDefaultHover: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.textPrimary,
  },

  badgePrimary: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    color: '#ffffff',
  },

  badgePrimaryHover: {
    backgroundColor: theme.colors.primary,
  },

  badgeSecondary: {
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
    color: '#ffffff',
  },

  badgeSecondaryHover: {
    backgroundColor: theme.colors.secondary,
  },

  badgeSuccess: {
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.success,
    color: '#ffffff',
  },

  badgeSuccessHover: {
    backgroundColor: theme.colors.success,
  },

  badgeWarning: {
    backgroundColor: theme.colors.warning,
    borderColor: theme.colors.warning,
    color: theme.colors.textPrimary,
  },

  badgeWarningHover: {
    backgroundColor: theme.colors.warning,
  },

  badgeError: {
    backgroundColor: theme.colors.error,
    borderColor: theme.colors.error,
    color: '#ffffff',
  },

  badgeErrorHover: {
    backgroundColor: theme.colors.error,
  },

  badgeInfo: {
    backgroundColor: theme.colors.info,
    borderColor: theme.colors.info,
    color: '#ffffff',
  },

  badgeInfoHover: {
    backgroundColor: theme.colors.info,
  },

  // Badge size styles (consolidated from native + RSD)
  badgeXs: {
    paddingHorizontal: (theme.spacing.xs / 2) + "px",
    paddingVertical: (theme.spacing.xs / 4) + "px",
    minWidth: '16px',
    height: '16px',
    fontSize: (theme.typography.fontSizeXs - 2) + "px",
  },

  badgeSm: {
    paddingHorizontal: theme.spacing.xs + "px",
    paddingVertical: (theme.spacing.xs / 2) + "px",
    minWidth: '20px',
    height: '20px',
    fontSize: (theme.typography.fontSizeXs - 1) + "px",
  },

  badgeMd: {
    paddingHorizontal: theme.spacing.sm + "px",
    paddingVertical: theme.spacing.xs + "px",
    minWidth: '24px',
    height: '24px',
    fontSize: theme.typography.fontSizeXs + "px",
  },

  badgeLg: {
    paddingHorizontal: theme.spacing.md + "px",
    paddingVertical: theme.spacing.sm + "px",
    minWidth: '28px',
    height: '28px',
    fontSize: theme.typography.fontSizeSm + "px",
  },

  // Badge shape styles (consolidated from native + RSD)
  badgePill: {
    borderRadius: theme.radius.full,
  },

  badgeSquare: {
    borderRadius: theme.radius.sm,
  },

  badgeRounded: {
    borderRadius: theme.radius.md,
  },

  // Badge text styles (consolidated from native + RSD)
  badgeText: {
    fontSize: theme.typography.fontSizeXs + "px",
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeightMd,
  },

  badgeTextPrimary: {
    color: theme.colors.background,
  },

  badgeTextSecondary: {
    color: theme.colors.background,
  },

  badgeTextSuccess: {
    color: theme.colors.background,
  },

  badgeTextWarning: {
    color: theme.colors.textPrimary,
  },

  badgeTextError: {
    color: theme.colors.background,
  },

  badgeTextInfo: {
    color: theme.colors.background,
  },

  // Badge states (from RSD)
  badgeDisabled: {
    opacity: '0.5',
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  badgeLoading: {
    opacity: '0.7',
    pointerEvents: 'none',
  },

  // Interactive states (from RSD)
  badgeClickable: {
    cursor: 'pointer',
  },

  badgeClickableHover: {
    transform: 'scale(1.05)',
  },

  badgeClickableActive: {
    transform: 'scale(0.95)',
  },

  // Badge with dot indicator (from RSD)
  badgeDot: {
    width: '8px',
    height: '8px',
    borderRadius: theme.radius.full,
    padding: '0',
    minWidth: 'auto',
  },

  // Badge with count (from RSD)
  badgeCount: {
    minWidth: '20px',
    height: '20px',
    padding: '0 6px',
    fontSize: theme.typography.fontSizeXs + "px",
    fontWeight: theme.typography.fontWeightBold,
  },

  // Badge positioned (from RSD)
  badgePositioned: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    zIndex: '1',
  },

  // Badge with icon (from RSD)
  badgeWithIcon: {
    gap: theme.spacing.xs + "px",
  },

  // Badge outline variants (from RSD)
  badgeOutline: {
    backgroundColor: 'transparent',
    borderWidth: '1px',
  },

  badgeOutlinePrimary: {
    backgroundColor: 'transparent',
    color: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  badgeOutlinePrimaryHover: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
  },

  badgeOutlineSecondary: {
    backgroundColor: 'transparent',
    color: theme.colors.secondary,
    borderColor: theme.colors.secondary,
  },

  badgeOutlineSecondaryHover: {
    backgroundColor: theme.colors.secondary,
    color: '#ffffff',
  },

  badgeOutlineSuccess: {
    backgroundColor: 'transparent',
    color: theme.colors.success,
    borderColor: theme.colors.success,
  },

  badgeOutlineSuccessHover: {
    backgroundColor: theme.colors.success,
    color: '#ffffff',
  },

  badgeOutlineWarning: {
    backgroundColor: 'transparent',
    color: theme.colors.warning,
    borderColor: theme.colors.warning,
  },

  badgeOutlineWarningHover: {
    backgroundColor: theme.colors.warning,
    color: theme.colors.textPrimary,
  },

  badgeOutlineError: {
    backgroundColor: 'transparent',
    color: theme.colors.error,
    borderColor: theme.colors.error,
  },

  badgeOutlineErrorHover: {
    backgroundColor: theme.colors.error,
    color: '#ffffff',
  },

  badgeOutlineInfo: {
    backgroundColor: 'transparent',
    color: theme.colors.info,
    borderColor: theme.colors.info,
  },

  badgeOutlineInfoHover: {
    backgroundColor: theme.colors.info,
    color: '#ffffff',
  },

  // Badge ghost variants (from RSD)
  badgeGhost: {
    backgroundColor: 'transparent',
    borderWidth: '0',
  },

  badgeGhostPrimary: {
    backgroundColor: 'transparent',
    color: theme.colors.primary,
  },

  badgeGhostPrimaryHover: {
    backgroundColor: theme.colors.primary + '20',
  },

  badgeGhostSecondary: {
    backgroundColor: 'transparent',
    color: theme.colors.secondary,
  },

  badgeGhostSecondaryHover: {
    backgroundColor: theme.colors.secondary + '20',
  },

  badgeGhostSuccess: {
    backgroundColor: 'transparent',
    color: theme.colors.success,
  },

  badgeGhostSuccessHover: {
    backgroundColor: theme.colors.success + '20',
  },

  badgeGhostWarning: {
    backgroundColor: 'transparent',
    color: theme.colors.warning,
  },

  badgeGhostWarningHover: {
    backgroundColor: theme.colors.warning + '20',
  },

  badgeGhostError: {
    backgroundColor: 'transparent',
    color: theme.colors.error,
  },

  badgeGhostErrorHover: {
    backgroundColor: theme.colors.error + '20',
  },

  badgeGhostInfo: {
    backgroundColor: 'transparent',
    color: theme.colors.info,
  },

  badgeGhostInfoHover: {
    backgroundColor: theme.colors.info + '20',
  },

  // Focus styles (from RSD)
  badgeFocusable: {
  },

  badgeFocusableFocus: {
    outline: '2px solid ' + theme.colors.primary,
    outlineOffset: '2px',
  },

  // Loading animation (from RSD)
  badgeLoadingPulse: {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  },

  // Badge with custom colors (from RSD)
  badgeCustomColor: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
  },

  // Responsive adjustments (from RSD)
  badgeResponsive: {
    '@media (max-width: 768px)': {
      fontSize: theme.typography.fontSizeXs + "px",
      padding: (theme.spacing.xs / 2) + "px " + theme.spacing.xs + "px",
    },
  },

  // Badge group styles (from RSD)
  badgeGroup: {
    display: 'flex',
    gap: theme.spacing.xs + "px",
    flexWrap: 'wrap',
  },

  // Badge stack styles (from RSD)
  badgeStack: {
    display: 'flex',
  },

  badgeStackItem: {
    marginLeft: `-${theme.spacing.xs}px`,
  },

  badgeStackItemFirst: {
    marginLeft: '0',
  },

  // Animation keyframes (from RSD)
  '@keyframes pulse': {
    '0%, 100%': {
      opacity: '1',
    },
    '50%': {
      opacity: '0.5',
    },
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
 * Create dynamic styles for Badge component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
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
