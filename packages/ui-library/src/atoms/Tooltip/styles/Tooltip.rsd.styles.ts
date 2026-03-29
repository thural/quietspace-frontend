/**
 * Tooltip Consolidated RSD Styles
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
 * Create consolidated RSD styles for Tooltip component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base tooltip container styles (consolidated from native + RSD)
  tooltipContainer: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },

  // Tooltip popup container styles (consolidated from native + RSD)
  tooltipPopup: {
    position: 'absolute',
    zIndex: 1000,
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: theme.spacing.sm + "px",
    maxWidth: '300px',
    minWidth: '100px',
    opacity: 0,
    transform: 'scale(0.8)',
    transition: 'opacity 0.2s ease-in-out, transform 0.2s ease-in-out',
    pointerEvents: 'none',
  },

  // Visible tooltip popup styles (consolidated from native + RSD)
  tooltipVisible: {
    opacity: 1,
    transform: 'scale(1)',
    pointerEvents: 'auto',
  },

  // Tooltip content container styles (consolidated from native + RSD)
  tooltipContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },

  // Variant styles (consolidated from native + RSD)
  tooltipContentDefault: {
    backgroundColor: theme.colors.background,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    textAlign: 'center',
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
  },

  tooltipContentPrimary: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    textAlign: 'center',
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
  },

  tooltipContentSecondary: {
    backgroundColor: theme.colors.secondary,
    color: theme.colors.white,
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    textAlign: 'center',
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
  },

  tooltipContentSuccess: {
    backgroundColor: theme.colors.success,
    color: theme.colors.white,
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    textAlign: 'center',
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
  },

  tooltipContentWarning: {
    backgroundColor: theme.colors.warning,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    textAlign: 'center',
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
  },

  tooltipContentError: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    textAlign: 'center',
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
  },

  tooltipContentInfo: {
    backgroundColor: theme.colors.info,
    color: theme.colors.white,
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    textAlign: 'center',
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
  },

  // Size variants (consolidated from native + RSD)
  tooltipContentXs: {
    padding: theme.spacing.xs + "px",
    fontSize: theme.typography.fontSizeXs + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    maxWidth: '150px',
  },

  tooltipContentSm: {
    padding: theme.spacing.sm + "px",
    fontSize: theme.typography.fontSizeSm + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    maxWidth: '200px',
  },

  tooltipContentMd: {
    padding: theme.spacing.md + "px",
    fontSize: theme.typography.fontSizeMd + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    maxWidth: '250px',
  },

  tooltipContentLg: {
    padding: theme.spacing.lg + "px",
    fontSize: theme.typography.fontSizeLg + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    maxWidth: '300px',
  },

  tooltipContentXl: {
    padding: theme.spacing.xl + "px",
    fontSize: theme.typography.fontSizeXl + "px",
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightMd + "px",
    maxWidth: '350px',
  },

  // Arrow styles (consolidated from native + RSD)
  tooltipArrow: {
    position: 'absolute',
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderWidth: '6px',
    borderColor: 'transparent',
  },

  // Arrow placement styles (consolidated from native + RSD)
  tooltipArrowTop: {
    bottom: '-6px',
    left: '50%',
    transform: 'translateX(-50%)',
    borderTopColor: theme.colors.background,
  },

  tooltipArrowBottom: {
    top: '-6px',
    left: '50%',
    transform: 'translateX(-50%)',
    borderBottomColor: theme.colors.background,
  },

  tooltipArrowLeft: {
    right: '-6px',
    top: '50%',
    transform: 'translateY(-50%)',
    borderLeftColor: theme.colors.background,
  },

  tooltipArrowRight: {
    left: '-6px',
    top: '50%',
    transform: 'translateY(-50%)',
    borderRightColor: theme.colors.background,
  },

  // Arrow variant styles (consolidated from native + RSD)
  tooltipArrowPrimary: {
    borderTopColor: theme.colors.primary,
    borderBottomColor: theme.colors.primary,
    borderLeftColor: theme.colors.primary,
    borderRightColor: theme.colors.primary,
  },

  tooltipArrowSecondary: {
    borderTopColor: theme.colors.secondary,
    borderBottomColor: theme.colors.secondary,
    borderLeftColor: theme.colors.secondary,
    borderRightColor: theme.colors.secondary,
  },

  tooltipArrowSuccess: {
    borderTopColor: theme.colors.success,
    borderBottomColor: theme.colors.success,
    borderLeftColor: theme.colors.success,
    borderRightColor: theme.colors.success,
  },

  tooltipArrowWarning: {
    borderTopColor: theme.colors.warning,
    borderBottomColor: theme.colors.warning,
    borderLeftColor: theme.colors.warning,
    borderRightColor: theme.colors.warning,
  },

  tooltipArrowError: {
    borderTopColor: theme.colors.error,
    borderBottomColor: theme.colors.error,
    borderLeftColor: theme.colors.error,
    borderRightColor: theme.colors.error,
  },

  tooltipArrowInfo: {
    borderTopColor: theme.colors.info,
    borderBottomColor: theme.colors.info,
    borderLeftColor: theme.colors.info,
    borderRightColor: theme.colors.info,
  },

  // State styles (consolidated from native + RSD)
  tooltipInteractive: {
    cursor: 'pointer',
  },

  tooltipHovered: {
    opacity: 0.8,
  },

  tooltipFocused: {
    borderWidth: '2px',
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    outline: '2px solid ' + theme.colors.primary,
    outlineOffset: '2px',
  },

  tooltipError: {
    borderColor: theme.colors.error,
    borderWidth: '1px',
  },

  tooltipDisabled: {
    opacity: 0.5,
    pointerEvents: 'none',
    cursor: 'not-allowed',
  },

  // Mobile responsive styles (consolidated from native + RSD)
  tooltipMobile: {
    maxWidth: '250px',
    minWidth: '80px',
    fontSize: theme.typography.fontSizeMd + "px",
    padding: theme.spacing.md + "px " + theme.spacing.lg + "px",
  },

  // Error fallback styles (consolidated from native + RSD)
  tooltipErrorFallback: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.spacing.md + "px",
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
  },

  // Placement styles (consolidated from native + RSD)
  tooltipPlacementTop: {
    bottom: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    marginBottom: theme.spacing.xs + "px",
  },

  tooltipPlacementBottom: {
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    marginTop: theme.spacing.xs + "px",
  },

  tooltipPlacementLeft: {
    right: '100%',
    top: '50%',
    transform: 'translateY(-50%)',
    marginRight: theme.spacing.xs + "px",
  },

  tooltipPlacementRight: {
    left: '100%',
    top: '50%',
    transform: 'translateY(-50%)',
    marginLeft: theme.spacing.xs + "px",
  },

  // Animation styles (consolidated from native + RSD)
  tooltipFadeIn: {
    animation: 'tooltipFadeIn 0.2s ease-out',
  },

  tooltipFadeOut: {
    animation: 'tooltipFadeOut 0.2s ease-out',
  },

  tooltipScaleIn: {
    animation: 'tooltipScaleIn 0.2s ease-out',
  },

  tooltipScaleOut: {
    animation: 'tooltipScaleOut 0.2s ease-out',
  },

  // Animation keyframes (consolidated from native + RSD)
  '@keyframes tooltipFadeIn': {
    '0%': {
      opacity: 0,
    },
    '100%': {
      opacity: 1,
    },
  },

  '@keyframes tooltipFadeOut': {
    '0%': {
      opacity: 1,
    },
    '100%': {
      opacity: 0,
    },
  },

  '@keyframes tooltipScaleIn': {
    '0%': {
      opacity: 0,
      transform: 'scale(0.8)',
    },
    '100%': {
      opacity: 1,
      transform: 'scale(1)',
    },
  },

  '@keyframes tooltipScaleOut': {
    '0%': {
      opacity: 1,
      transform: 'scale(1)',
    },
    '100%': {
      opacity: 0,
      transform: 'scale(0.8)',
    },
  },

  // Dark mode support (consolidated from native + RSD)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.background,
      color: theme.colors.textPrimary,
    },
  },
});

/**
 * Create dynamic styles for Tooltip component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Custom placement
  withPlacement: (placement: string, offset: [number, number] = [0, 0]) => {
    const [xOffset, yOffset] = offset;

    switch (placement) {
      case 'top':
        return {
          bottom: '100%',
          left: '50%',
          transform: `translateX(-50%) translateY(${-yOffset}px)`,
          marginBottom: theme.spacing.xs + "px",
        };
      case 'bottom':
        return {
          top: '100%',
          left: '50%',
          transform: `translateX(-50%) translateY(${yOffset}px)`,
          marginTop: theme.spacing.xs + "px",
        };
      case 'left':
        return {
          right: '100%',
          top: '50%',
          transform: `translateY(-50%) translateX(${-xOffset}px)`,
          marginRight: theme.spacing.xs + "px",
        };
      case 'right':
        return {
          left: '100%',
          top: '50%',
          transform: `translateY(-50%) translateX(${xOffset}px)`,
          marginLeft: theme.spacing.xs + "px",
        };
      default:
        return {};
    }
  },

  // Custom width
  withWidth: (width: string | number) => ({
    width: typeof width === 'number' ? `${width}px` : width,
    maxWidth: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom background color
  withBackgroundColor: (color: string) => ({
    backgroundColor: color,
  }),

  // Custom text color
  withTextColor: (color: string) => ({
    color: color,
  }),

  // Custom border radius
  withBorderRadius: (radius: string | number) => ({
    borderRadius: typeof radius === 'number' ? `${radius}px` : radius,
  }),

  // Custom padding
  withPadding: (padding: string | number) => ({
    padding: typeof padding === 'number' ? `${padding}px` : padding,
  }),

  // Custom font size
  withFontSize: (size: string | number) => ({
    fontSize: typeof size === 'number' ? `${size}px` : size,
  }),

  // Custom shadow
  withShadow: (shadow: string) => ({
    boxShadow: shadow,
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex,
  }),
});
