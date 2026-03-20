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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Skeleton Native Styles
 *
 * Comprehensive styling system for skeleton components
 * using React Native + Unistyles for native performance.
 */
export const skeletonNativeStyles = StyleSheet.create({
  /**
   * Base skeleton container styles
   */
  skeletonContainer: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
    backgroundColor: ColorTokens.backgroundLight,
    overflow: 'hidden' as any,
  },

  /**
   * Skeleton text styles
   */
  skeletonText: {
    height: TypographyTokens.body.lineHeight,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.backgroundLight,
  },

  /**
   * Skeleton circular styles
   */
  skeletonCircular: {
    borderRadius: 9999,
    backgroundColor: ColorTokens.backgroundLight,
  },

  /**
   * Skeleton rectangular styles
   */
  skeletonRectangular: {
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.backgroundLight,
  },

  /**
   * Skeleton rounded styles
   */
  skeletonRounded: {
    borderRadius: RadiusTokens.md,
    backgroundColor: ColorTokens.backgroundLight,
  },

  /**
   * Skeleton square styles
   */
  skeletonSquare: {
    borderRadius: 0,
    backgroundColor: ColorTokens.backgroundLight,
  },

  /**
   * Skeleton pill styles
   */
  skeletonPill: {
    borderRadius: 9999,
    backgroundColor: ColorTokens.backgroundLight,
  },

  /**
   * Skeleton avatar styles
   */
  skeletonAvatar: {
    borderRadius: 9999,
    backgroundColor: ColorTokens.backgroundLight,
  },

  /**
   * Skeleton image styles
   */
  skeletonImage: {
    borderRadius: RadiusTokens.md,
    backgroundColor: ColorTokens.backgroundLight,
  },

  /**
   * Skeleton button styles
   */
  skeletonButton: {
    borderRadius: RadiusTokens.md,
    backgroundColor: ColorTokens.backgroundLight,
    height: 44,
  },

  /**
   * Skeleton input styles
   */
  skeletonInput: {
    borderRadius: RadiusTokens.md,
    backgroundColor: ColorTokens.backgroundLight,
    height: 44,
    borderWidth: 1,
    borderColor: ColorTokens.border,
  },

  /**
   * Skeleton card styles
   */
  skeletonCard: {
    borderRadius: RadiusTokens.lg,
    backgroundColor: ColorTokens.backgroundLight,
    padding: SpacingTokens.md,
  },

  /**
   * Skeleton list styles
   */
  skeletonList: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: SpacingTokens.sm,
  },

  /**
   * Skeleton table styles
   */
  skeletonTable: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: SpacingTokens.xs,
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
    backgroundColor: ColorTokens.backgroundLight,
  },

  skeletonPrimary: {
    backgroundColor: ColorTokens.primaryLight,
  },

  skeletonSecondary: {
    backgroundColor: ColorTokens.textSecondaryLight,
  },

  skeletonSuccess: {
    backgroundColor: ColorTokens.successLight,
  },

  skeletonWarning: {
    backgroundColor: ColorTokens.warningLight,
  },

  skeletonError: {
    backgroundColor: ColorTokens.errorLight,
  },

  skeletonInfo: {
    backgroundColor: ColorTokens.infoLight,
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
    backgroundColor: ColorTokens.errorLight,
  },

  skeletonSuccess: {
    backgroundColor: ColorTokens.successLight,
  },

  /**
   * Text skeleton specific styles
   */
  skeletonTextXs: {
    height: TypographyTokens.caption.lineHeight,
  },

  skeletonTextSm: {
    height: TypographyTokens.bodySmall.lineHeight,
  },

  skeletonTextMd: {
    height: TypographyTokens.body.lineHeight,
  },

  skeletonTextLg: {
    height: TypographyTokens.bodyLarge.lineHeight,
  },

  skeletonTextXl: {
    height: TypographyTokens.h4.lineHeight,
  },

  /**
   * Paragraph skeleton styles
   */
  skeletonParagraph: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: SpacingTokens.xs,
  },

  skeletonParagraphLine: {
    height: TypographyTokens.body.lineHeight,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.backgroundLight,
  },

  skeletonParagraphLineLast: {
    width: '60%',
  },

  skeletonTitle: {
    height: TypographyTokens.h3.lineHeight,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.backgroundLight,
    marginBottom: SpacingTokens.sm,
  },

  /**
   * Avatar skeleton styles
   */
  skeletonAvatarWithText: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    gap: SpacingTokens.sm,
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
    marginBottom: SpacingTokens.md,
  },

  skeletonCardContent: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: SpacingTokens.sm,
  },

  /**
   * List skeleton styles
   */
  skeletonListItem: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    gap: SpacingTokens.sm,
    padding: SpacingTokens.sm,
  },

  /**
   * Table skeleton styles
   */
  skeletonTableRow: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    gap: SpacingTokens.xs,
  },

  skeletonTableCell: {
    flex: 1,
    height: TypographyTokens.body.lineHeight,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.backgroundLight,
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
    borderColor: ColorTokens.primary,
    borderRadius: RadiusTokens.md,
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
    backgroundColor: ColorTokens.error,
    color: ColorTokens.white,
    padding: SpacingTokens.sm,
    borderRadius: RadiusTokens.md,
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
export const getSkeletonVariantStyles = (variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: ColorTokens.primaryLight,
      };
    case 'secondary':
      return {
        backgroundColor: ColorTokens.textSecondaryLight,
      };
    case 'success':
      return {
        backgroundColor: ColorTokens.successLight,
      };
    case 'warning':
      return {
        backgroundColor: ColorTokens.warningLight,
      };
    case 'error':
      return {
        backgroundColor: ColorTokens.errorLight,
      };
    case 'info':
      return {
        backgroundColor: ColorTokens.infoLight,
      };
    default:
      return {
        backgroundColor: ColorTokens.backgroundLight,
      };
  }
};

/**
 * Get shape styles
 */
export const getSkeletonShapeStyles = (shape: 'text' | 'rectangular' | 'circular' | 'rounded' | 'square' | 'pill' | 'avatar' | 'image' | 'button' | 'input' | 'card' | 'list' | 'table' | 'circle' | 'rect' = 'rectangular') => {
  switch (shape) {
    case 'text':
      return {
        height: TypographyTokens.body.lineHeight,
        borderRadius: RadiusTokens.sm,
      };
    case 'circular':
    case 'circle':
      return {
        borderRadius: 9999,
      };
    case 'rounded':
      return {
        borderRadius: RadiusTokens.md,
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
        borderRadius: RadiusTokens.md,
      };
    case 'button':
      return {
        borderRadius: RadiusTokens.md,
        height: 44,
      };
    case 'input':
      return {
        borderRadius: RadiusTokens.md,
        height: 44,
        borderWidth: 1,
        borderColor: ColorTokens.border,
      };
    case 'card':
      return {
        borderRadius: RadiusTokens.lg,
        padding: SpacingTokens.md,
      };
    case 'list':
      return {
        display: 'flex' as any,
        flexDirection: 'column' as any,
        gap: SpacingTokens.sm,
      };
    case 'table':
      return {
        display: 'flex' as any,
        flexDirection: 'column' as any,
        gap: SpacingTokens.xs,
      };
    default:
      return {
        borderRadius: RadiusTokens.sm,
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
export const getSkeletonStateStyles = (loadingState: 'loading' | 'ready' | 'error' | 'success' = 'loading') => {
  switch (loadingState) {
    case 'ready':
      return {
        opacity: 0,
        display: 'none' as any,
      };
    case 'error':
      return {
        backgroundColor: ColorTokens.errorLight,
      };
    case 'success':
      return {
        backgroundColor: ColorTokens.successLight,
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
export const getSkeletonTextSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        height: TypographyTokens.caption.lineHeight,
      };
    case 'sm':
      return {
        height: TypographyTokens.bodySmall.lineHeight,
      };
    case 'lg':
      return {
        height: TypographyTokens.bodyLarge.lineHeight,
      };
    case 'xl':
      return {
        height: TypographyTokens.h4.lineHeight,
      };
    default:
      return {
        height: TypographyTokens.body.lineHeight,
      };
  }
};

/**
 * Get dimension styles
 */
export const getSkeletonDimensionStyles = (width?: number | string, height?: number | string) => {
  const styles: any = {};
  
  if (width) {
    styles.width = typeof width === 'number' ? width : width;
  }
  
  if (height) {
    styles.height = typeof height === 'number' ? height : height;
  }
  
  return styles;
};
