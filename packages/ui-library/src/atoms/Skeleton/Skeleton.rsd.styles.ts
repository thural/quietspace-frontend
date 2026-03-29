/**
 * Skeleton Consolidated RSD Styles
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
 * Create consolidated RSD styles for Skeleton component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base skeleton container styles (consolidated from native + RSD)
  skeletonContainer: {
    display: 'inline-block',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.sm,
  },

  // Skeleton shape styles (consolidated from native + RSD)
  skeletonText: {
    height: theme.typography.lineHeightMd + "px",
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
  },

  skeletonCircular: {
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.background,
    flexShrink: 0,
  },

  skeletonCircle: {
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.background,
    flexShrink: 0,
  },

  skeletonRectangular: {
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
  },

  skeletonRect: {
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
  },

  skeletonRounded: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
  },

  skeletonSquare: {
    borderRadius: '0',
    backgroundColor: theme.colors.background,
  },

  skeletonPill: {
    borderRadius: '9999px',
    backgroundColor: theme.colors.background,
  },

  skeletonAvatar: {
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.background,
    width: '40px',
    height: '40px',
    flexShrink: 0,
  },

  skeletonImage: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    aspectRatio: '16/9',
  },

  skeletonButton: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    height: '44px',
  },

  skeletonInput: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    height: '44px',
    borderWidth: '1px',
    borderColor: theme.colors.border,
  },

  skeletonCard: {
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md + "px",
  },

  skeletonList: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm + "px",
  },

  skeletonTable: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs + "px",
  },

  // Size variants (consolidated from native + RSD)
  skeletonXs: {
    width: '20px',
    height: '20px',
    minHeight: '16px',
  },

  skeletonSm: {
    width: '32px',
    height: '32px',
    minHeight: '24px',
  },

  skeletonMd: {
    width: '48px',
    height: '48px',
    minHeight: '32px',
  },

  skeletonLg: {
    width: '64px',
    height: '64px',
    minHeight: '48px',
  },

  skeletonXl: {
    width: '80px',
    height: '80px',
    minHeight: '64px',
  },

  // Text size variants (consolidated from native + RSD)
  skeletonTextXs: {
    height: '0.75em',
  },

  skeletonTextSm: {
    height: '0.875em',
  },

  skeletonTextMd: {
    height: '1em',
  },

  skeletonTextLg: {
    height: '1.125em',
  },

  skeletonTextXl: {
    height: '1.25em',
  },

  // Variant styles (consolidated from native + RSD)
  skeletonDefault: {
    backgroundColor: theme.colors.background,
  },

  skeletonPrimary: {
    backgroundColor: theme.colors.primary,
  },

  skeletonSecondary: {
    backgroundColor: theme.colors.textSecondary,
  },

  skeletonSuccess: {
    backgroundColor: theme.colors.success,
  },

  skeletonWarning: {
    backgroundColor: theme.colors.warning,
  },

  skeletonError: {
    backgroundColor: theme.colors.error,
  },

  skeletonInfo: {
    backgroundColor: theme.colors.info,
  },

  // Animation styles (consolidated from native + RSD)
  skeletonPulse: {
    animation: 'skeletonPulse 1.5s ease-in-out infinite',
    opacity: 1,
  },

  skeletonWave: {
    animation: 'skeletonWave 1.6s linear infinite',
    opacity: 1,
  },

  skeletonFade: {
    animation: 'skeletonFade 1.5s ease-in-out infinite',
    opacity: 0.8,
  },

  skeletonShimmer: {
    animation: 'skeletonShimmer 2s linear infinite',
    opacity: 1,
  },

  skeletonBlink: {
    animation: 'skeletonBlink 1.5s ease-in-out infinite',
    opacity: 1,
  },

  skeletonSlide: {
    animation: 'skeletonSlide 1.5s ease-in-out infinite',
    opacity: 1,
  },

  skeletonRotate: {
    animation: 'skeletonRotate 2s linear infinite',
    opacity: 1,
  },

  skeletonScale: {
    animation: 'skeletonScale 1.5s ease-in-out infinite',
    opacity: 1,
  },

  skeletonNone: {
    animation: 'none',
    opacity: 1,
  },

  // State styles (consolidated from native + RSD)
  skeletonLoading: {
    opacity: 1,
  },

  skeletonReady: {
    opacity: 0,
    display: 'none',
    pointerEvents: 'none',
  },

  skeletonErrorState: {
    backgroundColor: theme.colors.error,
  },

  skeletonSuccessState: {
    backgroundColor: theme.colors.success,
  },

  // Paragraph skeleton styles (consolidated from native + RSD)
  skeletonParagraph: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs + "px",
    width: '100%',
  },

  skeletonParagraphLine: {
    height: theme.typography.lineHeightMd + "px",
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
  },

  skeletonParagraphLineLast: {
    width: '60%',
  },

  skeletonTitle: {
    height: theme.typography.lineHeightMd + "px",
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
    marginBottom: theme.spacing.sm + "px",
    width: '40%',
  },

  // Avatar with text styles (consolidated from native + RSD)
  skeletonAvatarWithText: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm + "px",
    width: '100%',
  },

  skeletonAvatarText: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs + "px",
  },

  // Card skeleton styles (consolidated from native + RSD)
  skeletonCardHeader: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm + "px",
    marginBottom: theme.spacing.md + "px",
  },

  skeletonCardContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm + "px",
  },

  // List skeleton styles (consolidated from native + RSD)
  skeletonListItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm + "px",
    padding: theme.spacing.sm + "px 0",
  },

  // Table skeleton styles (consolidated from native + RSD)
  skeletonTableRow: {
    display: 'flex',
    flexDirection: 'row',
    gap: theme.spacing.xs + "px",
    padding: theme.spacing.sm + "px 0",
    borderBottom: '1px solid ' + theme.colors.border,
  },

  skeletonTableCell: {
    flex: 1,
    height: theme.typography.lineHeightMd + "px",
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
  },

  // Shimmer overlay styles (consolidated from native + RSD)
  skeletonShimmerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
    transform: 'translateX(-100%)',
  },

  // Loading state styles (consolidated from native + RSD)
  skeletonLoadingState: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '44px',
  },

  // Focus indicator styles (consolidated from native + RSD)
  skeletonFocusIndicator: {
    position: 'absolute',
    top: '-2px',
    left: '-2px',
    right: '-2px',
    bottom: '-2px',
    border: '2px solid ' + theme.colors.primary,
    borderRadius: theme.radius.md,
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  },

  skeletonFocusIndicatorVisible: {
    opacity: 1,
  },

  // Screen reader only styles (consolidated from native + RSD)
  skeletonSrOnly: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: 0,
  },

  // Interactive skeleton styles (consolidated from native + RSD)
  skeletonInteractive: {
    cursor: 'pointer',
  },

  skeletonHovered: {
    opacity: 0.8,
  },

  // Error fallback styles (consolidated from native + RSD)
  skeletonErrorFallback: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Mobile responsive styles (consolidated from native + RSD)
  skeletonMobile: {
    minWidth: '44px',
    minHeight: '44px',
  },

  // Animation keyframes (consolidated from native + RSD)
  '@keyframes skeletonPulse': {
    '0%': {
      opacity: 1,
    },
    '50%': {
      opacity: 0.4,
    },
    '100%': {
      opacity: 1,
    },
  },

  '@keyframes skeletonWave': {
    '0%': {
      transform: 'translateX(-100%)',
    },
    '100%': {
      transform: 'translateX(100%)',
    },
  },

  '@keyframes skeletonFade': {
    '0%': {
      opacity: 0.3,
    },
    '50%': {
      opacity: 0.8,
    },
    '100%': {
      opacity: 0.3,
    },
  },

  '@keyframes skeletonShimmer': {
    '0%': {
      transform: 'translateX(-100%)',
    },
    '100%': {
      transform: 'translateX(100%)',
    },
  },

  '@keyframes skeletonBlink': {
    '0%': {
      opacity: 1,
    },
    '50%': {
      opacity: 0.2,
    },
    '100%': {
      opacity: 1,
    },
  },

  '@keyframes skeletonSlide': {
    '0%': {
      transform: 'translateY(0)',
    },
    '50%': {
      transform: 'translateY(-4px)',
    },
    '100%': {
      transform: 'translateY(0)',
    },
  },

  '@keyframes skeletonRotate': {
    '0%': {
      transform: 'rotate(0deg)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  },

  '@keyframes skeletonScale': {
    '0%': {
      transform: 'scale(1)',
    },
    '50%': {
      transform: 'scale(1.05)',
    },
    '100%': {
      transform: 'scale(1)',
    },
  },

  // Dark mode support (consolidated from native + RSD)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.background,
    },
  },
});

/**
 * Create dynamic styles for Skeleton component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Custom width
  withWidth: (width: string | number) => ({
    width: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom height
  withHeight: (height: string | number) => ({
    height: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom min-height
  withMinHeight: (minHeight: string | number) => ({
    minHeight: typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
  }),

  // Custom background color
  withBackgroundColor: (color: string) => ({
    backgroundColor: color,
  }),

  // Custom border radius
  withBorderRadius: (radius: string | number) => ({
    borderRadius: typeof radius === 'number' ? `${radius}px` : radius,
  }),

  // Custom animation duration
  withAnimationDuration: (duration: string) => ({
    animationDuration: duration,
  }),

  // Custom animation delay
  withAnimationDelay: (delay: string) => ({
    animationDelay: delay,
  }),

  // Custom opacity
  withOpacity: (opacity: number) => ({
    opacity: opacity,
  }),

  // Custom transform
  withTransform: (transform: string) => ({
    transform: transform,
  }),
});
