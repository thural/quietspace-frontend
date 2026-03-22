/**
 * Progress Native Styles
 *
 * React Native + Unistyles styles for Progress component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Progress Native Styles
 *
 * Comprehensive styling system for progress components
 * using React Native + Unistyles for native performance.
 */
export const progressNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base progress container styles
   */
  progressContainer: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
  },

  /**
   * Progress bar container styles
   */
  progressBarContainer: {
    position: 'relative' as any,
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.radius.md,
    overflow: 'hidden' as any,
    width: '100%',
    height: 8,
  },

  /**
   * Progress bar container xs size
   */
  progressBarContainerXs: {
    height: 4,
  },

  /**
   * Progress bar container sm size
   */
  progressBarContainerSm: {
    height: 6,
  },

  /**
   * Progress bar container lg size
   */
  progressBarContainerLg: {
    height: 12,
  },

  /**
   * Progress bar container xl size
   */
  progressBarContainerXl: {
    height: 16,
  },

  /**
   * Progress bar styles
   */
  progressBar: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    transition: 'width 0.3s ease-in-out',
  },

  /**
   * Progress bar xs size
   */
  progressBarXs: {
    height: 4,
  },

  /**
   * Progress bar sm size
   */
  progressBarSm: {
    height: 6,
  },

  /**
   * Progress bar lg size
   */
  progressBarLg: {
    height: 12,
  },

  /**
   * Progress bar xl size
   */
  progressBarXl: {
    height: 16,
  },

  /**
   * Progress bar success variant
   */
  progressBarSuccess: {
    backgroundColor: theme.colors.success,
  },

  /**
   * Progress bar error variant
   */
  progressBarError: {
    backgroundColor: theme.colors.error,
  },

  /**
   * Progress bar warning variant
   */
  progressBarWarning: {
    backgroundColor: theme.colors.warning,
  },

  /**
   * Progress bar info variant
   */
  progressBarInfo: {
    backgroundColor: theme.colors.info,
  },

  /**
   * Progress bar secondary variant
   */
  progressBarSecondary: {
    backgroundColor: theme.colors.textSecondary,
  },

  /**
   * Progress bar striped
   */
  progressBarStriped: {
    backgroundImage: 'linear-gradient(45deg, rgba(255, 255, 255, 0.15) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.15) 75%, transparent 75%, transparent)',
    backgroundSize: '40px 40px',
  },

  /**
   * Progress bar animated
   */
  progressBarAnimated: {
    animation: 'progress-bar-stripes 1s linear infinite',
  },

  /**
   * Progress bar indeterminate
   */
  progressBarIndeterminate: {
    animation: 'progress-bar-indeterminate 1.5s ease-in-out infinite',
  },

  /**
   * Progress square shape
   */
  progressSquare: {
    borderRadius: 0,
  },

  /**
   * Progress round shape
   */
  progressRound: {
    borderRadius: theme.radius.md,
  },

  /**
   * Progress text styles
   */
  progressText: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    color: theme.colors.textPrimary,
    marginTop: theme.spacing.xs,
    textAlign: 'left' as any,
  },

  /**
   * Progress label styles
   */
  progressLabel: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.textPrimary,
    marginTop: theme.spacing.sm,
    textAlign: 'left' as any,
  },

  /**
   * Progress description styles
   */
  progressDescription: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    textAlign: 'left' as any,
  },

  /**
   * Circular progress container styles
   */
  progressCircularContainer: {
    position: 'relative' as any,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Circular progress SVG styles
   */
  progressCircularSvg: {
    transform: [{ rotate: '-90deg' }],
  },

  /**
   * Circular progress circle styles
   */
  progressCircularCircle: {
    transition: 'stroke-dashoffset 0.3s ease-in-out',
  },

  /**
   * Circular progress text styles
   */
  progressCircularText: {
    position: 'absolute' as any,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Dashboard progress container styles
   */
  progressDashboardContainer: {
    position: 'relative' as any,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Dashboard progress text styles
   */
  progressDashboardText: {
    position: 'absolute' as any,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Steps progress container styles
   */
  progressStepsContainer: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'space-between' as any,
    width: '100%',
  },

  /**
   * Progress step styles
   */
  progressStep: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'center' as any,
    justifyContent: 'flex-start' as any,
    flex: 1,
    position: 'relative' as any,
  },

  /**
   * Progress step circle styles
   */
  progressStepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.backgroundLight,
    borderWidth: 2,
    borderColor: theme.colors.border,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    color: theme.colors.textSecondary,
  },

  /**
   * Progress step circle active state
   */
  progressStepCircleActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    color: theme.colors.white,
  },

  /**
   * Progress step circle completed state
   */
  progressStepCircleCompleted: {
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.success,
    color: theme.colors.white,
  },

  /**
   * Progress step line styles
   */
  progressStepLine: {
    position: 'absolute' as any,
    top: 11,
    left: 24,
    right: -24,
    height: 2,
    backgroundColor: theme.colors.border,
  },

  /**
   * Progress step line completed state
   */
  progressStepLineCompleted: {
    backgroundColor: theme.colors.success,
  },

  /**
   * Progress step label styles
   */
  progressStepLabel: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
    textAlign: 'center' as any,
  },

  /**
   * Progress icon styles
   */
  progressIcon: {
    position: 'absolute' as any,
    top: theme.spacing.sm,
    right: theme.spacing.sm,
  },

  /**
   * Progress success icon styles
   */
  progressSuccessIcon: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.success,
    color: theme.colors.white,
  },

  /**
   * Progress error icon styles
   */
  progressErrorIcon: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
  },

  /**
   * Progress active icon styles
   */
  progressActiveIcon: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
  },

  /**
   * Progress loading state styles
   */
  progressLoading: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    minHeight: 44,
  },

  /**
   * Progress loading placeholder styles
   */
  progressLoadingPlaceholder: {
    width: '100%',
    height: 8,
    backgroundColor: theme.colors.disabled,
    borderRadius: theme.radius.md,
  },

  /**
   * Progress focus indicator styles
   */
  progressFocusIndicator: {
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
  progressSrOnly: {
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
   * Interactive progress styles
   */
  progressInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered progress styles
   */
  progressHovered: {
    opacity: 0.8,
  },

  /**
   * Error fallback styles
   */
  progressErrorFallback: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive progress styling
 */

/**
 * Get size styles
 */
export const getProgressSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        height: 4,
      };
    case 'sm':
      return {
        height: 6,
      };
    case 'lg':
      return {
        height: 12,
      };
    case 'xl':
      return {
        height: 16,
      };
    default:
      return {
        height: 8,
      };
  }
};

/**
 * Get variant styles
 */
export const getProgressVariantStyles = (theme: ThemeTokens, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  switch (variant) {
    case 'success':
      return {
        backgroundColor: theme.colors.success,
      };
    case 'error':
      return {
        backgroundColor: theme.colors.error,
      };
    case 'warning':
      return {
        backgroundColor: theme.colors.warning,
      };
    case 'info':
      return {
        backgroundColor: theme.colors.info,
      };
    case 'secondary':
      return {
        backgroundColor: theme.colors.textSecondary,
      };
    default:
      return {
        backgroundColor: theme.colors.primary,
      };
  }
};

/**
 * Get shape styles
 */
export const getProgressShapeStyles = (theme: ThemeTokens, shape: 'square' | 'round' = 'round') => {
  switch (shape) {
    case 'square':
      return {
        borderRadius: 0,
      };
    default:
      return {
        borderRadius: theme.radius.md,
      };
  }
};

/**
 * Get progress color
 */
export const getProgressColor = (theme: ThemeTokens, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default', hasError: boolean = false) => {
  if (hasError) return theme.colors.error;

  switch (variant) {
    case 'success':
      return theme.colors.success;
    case 'error':
      return theme.colors.error;
    case 'warning':
      return theme.colors.warning;
    case 'info':
      return theme.colors.info;
    case 'secondary':
      return theme.colors.textSecondary;
    default:
      return theme.colors.primary;
  }
};

/**
 * Get state styles
 */
export const getProgressStateStyles = (theme: ThemeTokens, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (disabled) {
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
  }

  return styles;
};

/**
 * Get container styles
 */
export const getProgressContainerStyles = (theme: ThemeTokens, disabled: boolean = false) => {
  return {
    ...progressNativeStyles.progressContainer,
    ...(disabled ? { opacity: 0.6 } : {}),
  };
};

/**
 * Get progress bar container styles
 */
export const getProgressBarContainerStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', shape: 'square' | 'round' = 'round', trailColor?: string) => {
  const baseStyles = progressNativeStyles.progressBarContainer;
  const sizeStyles = getProgressSizeStyles(size);
  const shapeStyles = getProgressShapeStyles(shape);
  const colorStyles = trailColor ? { backgroundColor: trailColor } : {};

  return {
    ...baseStyles,
    ...sizeStyles,
    ...shapeStyles,
    ...colorStyles,
  };
};

/**
 * Get progress bar styles
 */
export const getProgressBarStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default', shape: 'square' | 'round' = 'round', percent: number = 0, striped?: boolean, stripedAnimated?: boolean, indeterminate?: boolean) => {
  const baseStyles = progressNativeStyles.progressBar;
  const sizeStyles = getProgressSizeStyles(size);
  const variantStyles = getProgressVariantStyles(variant);
  const shapeStyles = getProgressShapeStyles(shape);
  const animationStyles = {
    ...(striped && progressNativeStyles.progressBarStriped),
    ...(striped && stripedAnimated && progressNativeStyles.progressBarAnimated),
    ...(indeterminate && progressNativeStyles.progressBarIndeterminate),
  };

  return {
    ...baseStyles,
    ...sizeStyles,
    ...variantStyles,
    ...shapeStyles,
    ...animationStyles,
    width: `${Math.min(100, Math.max(0, percent))}%`,
  };
};

/**
 * Get circular progress styles
 */
export const getCircularProgressStyles = (theme: ThemeTokens, percent: number = 0, size: number = 120, strokeWidth: number = 8, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default', hasError: boolean = false, trailColor?: string) => {
  const radius = size === 'xs' ? 16 : size === 'sm' ? 24 : size === 'lg' ? 40 : size === 'xl' ? 48 : 32;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference;

  return {
    radius,
    normalizedRadius,
    circumference,
    strokeDashoffset,
    strokeWidth,
    trailColor: trailColor || theme.colors.backgroundLight,
    strokeColor: getProgressColor(theme, variant, hasError),
  };
};

/**
 * Get steps progress styles
 */
export const getStepsProgressStyles = (steps: number = 5, currentStep: number = 0) => {
  return {
    steps,
    currentStep: Math.min(Math.max(0, currentStep), steps - 1),
  };
};
