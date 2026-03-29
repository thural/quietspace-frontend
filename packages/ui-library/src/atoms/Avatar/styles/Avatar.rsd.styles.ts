/**
 * Avatar Consolidated RSD Styles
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
 * Create consolidated RSD styles for Avatar component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base avatar container styles (consolidated from native + RSD)
  avatarContainer: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: theme.colors.surface,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeightMedium,
    textTransform: 'uppercase',
    transition: 'all 0.2s ease-in-out',
    border: '2px solid transparent',
    borderRadius: theme.radius.full,
  },

  // Avatar variant styles (consolidated from native + RSD)
  avatarCircle: {
    borderRadius: theme.radius.full,
  },

  avatarSquare: {
    borderRadius: theme.radius.sm,
  },

  avatarRounded: {
    borderRadius: theme.radius.lg,
  },

  avatarHexagon: {
    borderRadius: theme.radius.md,
    transform: 'rotate(45deg)',
    clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
  },

  // Avatar size styles (consolidated from native + RSD)
  avatarXs: {
    width: '24px',
    height: '24px',
    fontSize: theme.typography.fontSizeXs,
    lineHeight: '24px',
  },

  avatarSm: {
    width: '32px',
    height: '32px',
    fontSize: theme.typography.fontSizeSm,
    lineHeight: '32px',
  },

  avatarMd: {
    width: '48px',
    height: '48px',
    fontSize: theme.typography.fontSizeMd,
    lineHeight: '48px',
  },

  avatarLg: {
    width: '64px',
    height: '64px',
    fontSize: theme.typography.fontSizeLg,
    lineHeight: '64px',
  },

  avatarXl: {
    width: '80px',
    height: '80px',
    fontSize: theme.typography.fontSizeXl,
    lineHeight: '80px',
  },

  avatar2Xl: {
    width: '96px',
    height: '96px',
    fontSize: theme.typography.fontSize2xl,
    lineHeight: '96px',
  },

  // Avatar image styles (consolidated from native + RSD)
  avatarImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute',
    top: '0',
    left: '0',
  },

  // Avatar fallback styles (consolidated from native + RSD)
  avatarFallback: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
  },

  // Avatar fallback text styles (consolidated from native + RSD)
  avatarFallbackText: {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },

  avatarFallbackTextXs: {
    fontSize: theme.typography.fontSizeXs,
  },

  avatarFallbackTextSm: {
    fontSize: theme.typography.fontSizeSm,
  },

  avatarFallbackTextMd: {
    fontSize: theme.typography.fontSizeMd,
  },

  avatarFallbackTextLg: {
    fontSize: theme.typography.fontSizeLg,
  },

  avatarFallbackTextXl: {
    fontSize: theme.typography.fontSizeXl,
  },

  avatarFallbackText2Xl: {
    fontSize: theme.typography.fontSize2xl,
  },

  // Avatar states (from RSD)
  avatarDisabled: {
    opacity: '0.5',
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  avatarLoading: {
    opacity: '0.7',
    pointerEvents: 'none',
  },

  // Interactive states (from RSD)
  avatarClickable: {
    cursor: 'pointer',
  },

  avatarClickableHover: {
    transform: 'scale(1.05)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  },

  avatarClickableActive: {
    transform: 'scale(0.95)',
  },

  // Status indicator styles (consolidated from native + RSD)
  statusIndicator: {
    position: 'absolute',
    bottom: '0',
    right: '0',
    width: '25%',
    height: '25%',
    borderRadius: theme.radius.full,
    border: '2px solid ' + theme.colors.background,
  },

  // Status colors (consolidated from native + RSD)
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
    backgroundColor: theme.colors.error,
  },

  // Badge styles (from RSD)
  avatarBadge: {
    position: 'absolute',
    top: '-2px',
    right: '-2px',
    backgroundColor: theme.colors.error,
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

  // Group avatar styles (from RSD)
  avatarGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xs + "px",
  },

  avatarGroupStack: {
    display: 'flex',
  },

  avatarGroupStackItem: {
    marginLeft: `-${theme.spacing.xs}px`,
  },

  avatarGroupStackItemFirst: {
    marginLeft: '0',
  },

  // Avatar with border (from RSD)
  avatarBordered: {
    borderColor: theme.colors.border,
  },

  // Avatar with shadow (from RSD)
  avatarShadowed: {
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },

  // Avatar with gradient background (from RSD)
  avatarGradient: {
    background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
  },

  // Avatar placeholder styles (from RSD)
  avatarPlaceholder: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.textSecondary,
  },

  // Avatar with custom border width (from RSD)
  avatarBorderThin: {
    borderWidth: '1px',
  },

  avatarBorderMedium: {
    borderWidth: '2px',
  },

  avatarBorderThick: {
    borderWidth: '3px',
  },

  // Focus styles (from RSD)
  avatarFocusable: {
  },

  avatarFocusableFocus: {
    outline: '2px solid ' + theme.colors.primary,
    outlineOffset: '2px',
  },

  // Loading overlay (from RSD)
  avatarLoadingOverlay: {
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

  // Icon placeholder (from RSD)
  avatarIconPlaceholder: {
    color: theme.colors.textSecondary,
    fontSize: '50%',
  },

  // Responsive adjustments (from RSD)
  avatarResponsive: {
    '@media (max-width: 768px)': {
      width: '32px',
      height: '32px',
      fontSize: theme.typography.fontSizeSm,
      lineHeight: '32px',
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
 * Create dynamic styles for Avatar component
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
