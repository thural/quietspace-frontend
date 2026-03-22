/**
 * Skeleton Native Styles
 *
 * React Native + Unistyles styles for Skeleton component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Skeleton Native Styles
 *
 * Comprehensive styling system for skeleton components
 * using React Native + Unistyles for native performance.
 */
export const skeletonNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base skeleton container styles
   */
  skeletonContainer: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
    backgroundColor: theme.colors.backgroundLight,
    overflow: 'hidden' as any,
  },

  /**
   * Skeleton text styles
   */
  skeletonText: {
    height: theme.typography.body.lineHeight,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Skeleton circular styles
   */
  skeletonCircular: {
    borderRadius: 9999,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Skeleton rectangular styles
   */
  skeletonRectangular: {
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Skeleton rounded styles
   */
  skeletonRounded: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Skeleton square styles
   */
  skeletonSquare: {
    borderRadius: 0,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Skeleton pill styles
   */
  skeletonPill: {
    borderRadius: 9999,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Skeleton avatar styles
   */
  skeletonAvatar: {
    borderRadius: 9999,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Skeleton image styles
   */
  skeletonImage: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Skeleton button styles
   */
  skeletonButton: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.backgroundLight,
    height: 44,
  },

  /**
   * Skeleton input styles
   */
  skeletonInput: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.backgroundLight,
    height: 44,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  /**
   * Skeleton card styles
   */
  skeletonCard: {
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.backgroundLight,
    padding: theme.spacing.md,
  },

  /**
   * Skeleton list styles
   */
  skeletonList: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: theme.spacing.sm,
  },

  /**
   * Skeleton table styles
   */
  skeletonTable: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: theme.spacing.xs,
  },

  /**
   * Size variants
   */
  skeletonXs: {
    minHeight: 16,
  },

  skeletonSm: {
    minHeight: 24,
  },

  skeletonMd: {
    minHeight: 32,
  },

  skeletonLg: {
    minHeight: 48,
  },

  skeletonXl: {
    minHeight: 64,
  },

  /**
   * Variant styles
   */
  skeletonDefault: {
    backgroundColor: theme.colors.backgroundLight,
  },

  skeletonPrimary: {
    backgroundColor: theme.colors.primaryLight,
  },

  skeletonSecondary: {
    backgroundColor: theme.colors.textSecondaryLight,
  },

  skeletonSuccess: {
    backgroundColor: theme.colors.successLight,
  },

  skeletonWarning: {
    backgroundColor: theme.colors.warningLight,
  },

  skeletonError: {
    backgroundColor: theme.colors.errorLight,
  },

  skeletonInfo: {
    backgroundColor: theme.colors.infoLight,
  },

  /**
   * Animation styles
   */
  skeletonPulse: {
    opacity: 1,
  },

  skeletonWave: {
    opacity: 1,
  },

  skeletonFade: {
    opacity: 0.8,
  },

  skeletonShimmer: {
    opacity: 1,
  },

  skeletonBlink: {
    opacity: 1,
  },

  skeletonSlide: {
    opacity: 1,
  },

  skeletonRotate: {
    opacity: 1,
  },

  skeletonScale: {
    opacity: 1,
  },

  skeletonNone: {
    opacity: 1,
  },

  /**
   * State styles
   */
  skeletonLoading: {
    opacity: 1,
  },

  skeletonReady: {
    opacity: 0,
    display: 'none' as any,
  },

  skeletonError: {
    backgroundColor: theme.colors.errorLight,
  },

  skeletonSuccess: {
    backgroundColor: theme.colors.successLight,
  },

  /**
   * Text skeleton specific styles
   */
  skeletonTextXs: {
    height: theme.typography.caption.lineHeight,
  },

  skeletonTextSm: {
    height: theme.typography.bodySmall.lineHeight,
  },

  skeletonTextMd: {
    height: theme.typography.body.lineHeight,
  },

  skeletonTextLg: {
    height: theme.typography.bodyLarge.lineHeight,
  },

  skeletonTextXl: {
    height: theme.typography.h4.lineHeight,
  },

  /**
   * Paragraph skeleton styles
   */
  skeletonParagraph: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: theme.spacing.xs,
  },

  skeletonParagraphLine: {
    height: theme.typography.body.lineHeight,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.backgroundLight,
  },

  skeletonParagraphLineLast: {
    width: '60%',
  },

  skeletonTitle: {
    height: theme.typography.h3.lineHeight,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.backgroundLight,
    marginBottom: theme.spacing.sm,
  },

  /**
   * Avatar skeleton styles
   */
  skeletonAvatarWithText: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    gap: theme.spacing.sm,
  },

  skeletonAvatarText: {
    flex: 1,
  },

  /**
   * Card skeleton styles
   */
  skeletonCardHeader: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    marginBottom: theme.spacing.md,
  },

  skeletonCardContent: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: theme.spacing.sm,
  },

  /**
   * List skeleton styles
   */
  skeletonListItem: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    gap: theme.spacing.sm,
    padding: theme.spacing.sm,
  },

  /**
   * Table skeleton styles
   */
  skeletonTableRow: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    gap: theme.spacing.xs,
  },

  skeletonTableCell: {
    flex: 1,
    height: theme.typography.body.lineHeight,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.backgroundLight,
  },

  /**
   * Shimmer overlay styles
   */
  skeletonShimmerOverlay: {
    position: 'absolute' as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
    animation: 'shimmer 1.5s infinite',
  },

  /**
   * Loading state styles
   */
  skeletonLoadingState: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    minHeight: 44,
  },

  /**
   * Focus indicator styles
   */
  skeletonFocusIndicator: {
    position: 'absolute' as any,
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    pointerEvents: 'none' as any,
  },

  /**
   * Screen reader only styles
   */
  skeletonSrOnly: {
    position: 'absolute' as any,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap' as any,
    borderWidth: 0,
  },

  /**
   * Interactive skeleton styles
   */
  skeletonInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered skeleton styles
   */
  skeletonHovered: {
    opacity: 0.8,
  },

  /**
   * Error fallback styles
   */
  skeletonErrorFallback: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive skeleton styling
 */

/**
 * Get size styles
 */
export const getSkeletonSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        minHeight: 16,
      };
    case 'sm':
      return {
        minHeight: 24,
      };
    case 'lg':
      return {
        minHeight: 48,
      };
    case 'xl':
      return {
        minHeight: 64,
      };
    default:
      return {
        minHeight: 32,
      };
  }
};

/**
 * Get variant styles
 */
export const getSkeletonVariantStyles = (theme: ThemeTokens, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: theme.colors.primaryLight,
      };
    case 'secondary':
      return {
        backgroundColor: theme.colors.textSecondaryLight,
      };
    case 'success':
      return {
        backgroundColor: theme.colors.successLight,
      };
    case 'warning':
      return {
        backgroundColor: theme.colors.warningLight,
      };
    case 'error':
      return {
        backgroundColor: theme.colors.errorLight,
      };
    case 'info':
      return {
        backgroundColor: theme.colors.infoLight,
      };
    default:
      return {
        backgroundColor: theme.colors.backgroundLight,
      };
  }
};

/**
 * Get shape styles
 */
export const getSkeletonShapeStyles = (theme: ThemeTokens, shape: 'text' | 'rectangular' | 'circular' | 'rounded' | 'square' | 'pill' | 'avatar' | 'image' | 'button' | 'input' | 'card' | 'list' | 'table' | 'circle' | 'rect' = 'rectangular') => {
  switch (shape) {
    case 'text':
      return {
        height: theme.typography.body.lineHeight,
        borderRadius: theme.radius.sm,
      };
    case 'circular':
    case 'circle':
      return {
        borderRadius: 9999,
      };
    case 'rounded':
      return {
        borderRadius: theme.radius.md,
      };
    case 'square':
      return {
        borderRadius: 0,
      };
    case 'pill':
      return {
        borderRadius: 9999,
      };
    case 'avatar':
      return {
        borderRadius: 9999,
      };
    case 'image':
      return {
        borderRadius: theme.radius.md,
      };
    case 'button':
      return {
        borderRadius: theme.radius.md,
        height: 44,
      };
    case 'input':
      return {
        borderRadius: theme.radius.md,
        height: 44,
        borderWidth: 1,
        borderColor: theme.colors.border,
      };
    case 'card':
      return {
        borderRadius: theme.radius.lg,
        padding: theme.spacing.md,
      };
    case 'list':
      return {
        display: 'flex' as any,
        flexDirection: 'column' as any,
        gap: theme.spacing.sm,
      };
    case 'table':
      return {
        display: 'flex' as any,
        flexDirection: 'column' as any,
        gap: theme.spacing.xs,
      };
    default:
      return {
        borderRadius: theme.radius.sm,
      };
  }
};

/**
 * Get animation styles
 */
export const getSkeletonAnimationStyles = (animation: 'pulse' | 'wave' | 'fade' | 'shimmer' | 'blink' | 'slide' | 'rotate' | 'scale' | 'none' = 'pulse') => {
  switch (animation) {
    case 'fade':
      return {
        opacity: 0.8,
      };
    case 'none':
      return {
        opacity: 1,
      };
    default:
      return {
        opacity: 1,
      };
  }
};

/**
 * Get state styles
 */
export const getSkeletonStateStyles = (theme: ThemeTokens, loadingState: 'loading' | 'ready' | 'error' | 'success' = 'loading') => {
  switch (loadingState) {
    case 'ready':
      return {
        opacity: 0,
        display: 'none' as any,
      };
    case 'error':
      return {
        backgroundColor: theme.colors.errorLight,
      };
    case 'success':
      return {
        backgroundColor: theme.colors.successLight,
      };
    default:
      return {
        opacity: 1,
      };
  }
};

/**
 * Get container styles
 */
export const getSkeletonContainerStyles = (disabled: boolean = false) => {
  return {
    ...skeletonNativeStyles.skeletonContainer,
    ...(disabled ? { opacity: 0.6 } : {}),
  };
};

/**
 * Get text size styles
 */
export const getSkeletonTextSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        height: theme.typography.caption.lineHeight,
      };
    case 'sm':
      return {
        height: theme.typography.bodySmall.lineHeight,
      };
    case 'lg':
      return {
        height: theme.typography.bodyLarge.lineHeight,
      };
    case 'xl':
      return {
        height: theme.typography.h4.lineHeight,
      };
    default:
      return {
        height: theme.typography.body.lineHeight,
      };
  }
};

/**
 * Get dimension styles
 */
export const getSkeletonDimensionStyles = (theme: ThemeTokens, width?: number | string, height?: number | string) => {
  const styles: any = {};

  if (width) {
    styles.width = typeof width === 'number' ? width : width;
  }

  if (height) {
    styles.height = typeof height === 'number' ? height : height;
  }
  if (height) {
    styles.height = typeof height === 'number' ? height : height;
  }

  return styles;
};
