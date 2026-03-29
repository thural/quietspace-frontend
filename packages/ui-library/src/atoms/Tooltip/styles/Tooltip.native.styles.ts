/**
 * Tooltip Native Styles
 *
 * React Native + Unistyles styles for Tooltip component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Tooltip Native Styles
 *
 * Comprehensive styling system for tooltip components
 * using React Native + Unistyles for native performance.
 */
export const tooltipNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base tooltip container styles
   */
  tooltipContainer: {
    position: 'relative' as any,
    display: 'flex' as any,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /**
   * Tooltip popup container styles
   */
  tooltipPopup: {
    position: 'absolute' as any,
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 8,
    padding: theme.spacing.sm,
    maxWidth: 300,
    minWidth: 100,
    opacity: 0,
    transform: [{ scale: 0.8 }],
  },

  /**
   * Visible tooltip popup styles
   */
  tooltipVisible: {
    opacity: 1,
    transform: [{ scale: 1 }],
  },

  /**
   * Tooltip content container styles
   */
  tooltipContent: {
    flexDirection: 'row' as any,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /**
   * Default tooltip content styles
   */
  tooltipContentDefault: {
    backgroundColor: theme.colors.background,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Primary tooltip content styles
   */
  tooltipContentPrimary: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Secondary tooltip content styles
   */
  tooltipContentSecondary: {
    backgroundColor: theme.colors.secondary,
    color: theme.colors.white,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Success tooltip content styles
   */
  tooltipContentSuccess: {
    backgroundColor: theme.colors.success,
    color: theme.colors.white,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Warning tooltip content styles
   */
  tooltipContentWarning: {
    backgroundColor: theme.colors.warning,
    color: theme.colors.white,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Error tooltip content styles
   */
  tooltipContentError: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Info tooltip content styles
   */
  tooltipContentInfo: {
    backgroundColor: theme.colors.info,
    color: theme.colors.white,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Size xs tooltip content styles
   */
  tooltipContentXs: {
    padding: theme.spacing.xs,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    lineHeight: theme.typography.caption.lineHeight,
  },

  /**
   * Size sm tooltip content styles
   */
  tooltipContentSm: {
    padding: theme.spacing.sm,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
  },

  /**
   * Size md tooltip content styles
   */
  tooltipContentMd: {
    padding: theme.spacing.md,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
  },

  /**
   * Size lg tooltip content styles
   */
  tooltipContentLg: {
    padding: theme.spacing.lg,
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.bodyLarge.fontWeight,
    lineHeight: theme.typography.bodyLarge.lineHeight,
  },

  /**
   * Size xl tooltip content styles
   */
  tooltipContentXl: {
    padding: theme.spacing.xl,
    fontSize: theme.typography.h4.fontSize,
    fontWeight: theme.typography.h4.fontWeight,
    lineHeight: theme.typography.h4.lineHeight,
  },

  /**
   * Tooltip arrow styles
   */
  tooltipArrow: {
    position: 'absolute' as any,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid' as any,
  },

  /**
   * Default arrow styles
   */
  tooltipArrowDefault: {
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 6,
    borderBottomWidth: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: theme.colors.background,
  },

  /**
   * Top arrow styles
   */
  tooltipArrowTop: {
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 6,
    borderBottomWidth: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: theme.colors.background,
    top: -6,
  },

  /**
   * Bottom arrow styles
   */
  tooltipArrowBottom: {
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 0,
    borderBottomWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: theme.colors.background,
    bottom: -6,
  },

  /**
   * Left arrow styles
   */
  tooltipArrowLeft: {
    borderLeftWidth: 0,
    borderRightWidth: 6,
    borderTopWidth: 6,
    borderBottomWidth: 6,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: theme.colors.background,
    left: -6,
  },

  /**
   * Right arrow styles
   */
  tooltipArrowRight: {
    borderLeftWidth: 6,
    borderRightWidth: 0,
    borderTopWidth: 6,
    borderBottomWidth: 6,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: theme.colors.background,
    right: -6,
  },

  /**
   * Primary arrow styles
   */
  tooltipArrowPrimary: {
    borderTopColor: theme.colors.primary,
    borderBottomColor: theme.colors.primary,
    borderLeftColor: theme.colors.primary,
    borderRightColor: theme.colors.primary,
  },

  /**
   * Secondary arrow styles
   */
  tooltipArrowSecondary: {
    borderTopColor: theme.colors.secondary,
    borderBottomColor: theme.colors.secondary,
    borderLeftColor: theme.colors.secondary,
    borderRightColor: theme.colors.secondary,
  },

  /**
   * Success arrow styles
   */
  tooltipArrowSuccess: {
    borderTopColor: theme.colors.success,
    borderBottomColor: theme.colors.success,
    borderLeftColor: theme.colors.success,
    borderRightColor: theme.colors.success,
  },

  /**
   * Warning arrow styles
   */
  tooltipArrowWarning: {
    borderTopColor: theme.colors.warning,
    borderBottomColor: theme.colors.warning,
    borderLeftColor: theme.colors.warning,
    borderRightColor: theme.colors.warning,
  },

  /**
   * Error arrow styles
   */
  tooltipArrowError: {
    borderTopColor: theme.colors.error,
    borderBottomColor: theme.colors.error,
    borderLeftColor: theme.colors.error,
    borderRightColor: theme.colors.error,
  },

  /**
   * Info arrow styles
   */
  tooltipArrowInfo: {
    borderTopColor: theme.colors.info,
    borderBottomColor: theme.colors.info,
    borderLeftColor: theme.colors.info,
    borderRightColor: theme.colors.info,
  },

  /**
   * Interactive tooltip styles
   */
  tooltipInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered tooltip styles
   */
  tooltipHovered: {
    opacity: 0.8,
  },

  /**
   * Focused tooltip styles
   */
  tooltipFocused: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
  },

  /**
   * Error state styles
   */
  tooltipError: {
    borderColor: theme.colors.error,
    borderWidth: 1,
  },

  /**
   * Disabled tooltip styles
   */
  tooltipDisabled: {
    opacity: 0.5,
  },

  /**
   * Mobile tooltip styles
   */
  tooltipMobile: {
    maxWidth: 250,
    minWidth: 80,
  },

  /**
   * Error fallback styles
   */
  tooltipErrorFallback: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive tooltip styling
 */

/**
 * Get placement styles
 */
export const getTooltipPlacementStyles = (placement: 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'left-top' | 'left-bottom' | 'right' | 'right-top' | 'right-bottom' = 'top', offset: [number, number] = [0, 0]) => {
  const [xOffset, yOffset] = offset;

  const baseStyles: any = {
    position: 'absolute' as any,
  };

  switch (placement) {
    case 'top':
      return {
        ...baseStyles,
        top: yOffset,
        left: '50%',
        transform: [{ translateX: -50 }],
      };
    case 'top-left':
      return {
        ...baseStyles,
        top: yOffset,
        left: xOffset,
      };
    case 'top-right':
      return {
        ...baseStyles,
        top: yOffset,
        right: xOffset,
      };
    case 'bottom':
      return {
        ...baseStyles,
        bottom: yOffset,
        left: '50%',
        transform: [{ translateX: -50 }],
      };
    case 'bottom-left':
      return {
        ...baseStyles,
        bottom: yOffset,
        left: xOffset,
      };
    case 'bottom-right':
      return {
        ...baseStyles,
        bottom: yOffset,
        right: xOffset,
      };
    case 'left':
      return {
        ...baseStyles,
        left: xOffset,
        top: '50%',
        transform: [{ translateY: -50 }],
      };
    case 'left-top':
      return {
        ...baseStyles,
        left: xOffset,
        top: yOffset,
      };
    case 'left-bottom':
      return {
        ...baseStyles,
        left: xOffset,
        bottom: yOffset,
      };
    case 'right':
      return {
        ...baseStyles,
        right: xOffset,
        top: '50%',
        transform: [{ translateY: -50 }],
      };
    case 'right-top':
      return {
        ...baseStyles,
        right: xOffset,
        top: yOffset,
      };
    case 'right-bottom':
      return {
        ...baseStyles,
        right: xOffset,
        bottom: yOffset,
      };
    default:
      return baseStyles;
  }
};

/**
 * Get variant styles
 */
export const getTooltipVariantStyles = (theme: ThemeTokens, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: theme.colors.primary,
        color: theme.colors.white,
      };
    case 'secondary':
      return {
        backgroundColor: theme.colors.secondary,
        color: theme.colors.white,
      };
    case 'success':
      return {
        backgroundColor: theme.colors.success,
        color: theme.colors.white,
      };
    case 'warning':
      return {
        backgroundColor: theme.colors.warning,
        color: theme.colors.white,
      };
    case 'error':
      return {
        backgroundColor: theme.colors.error,
        color: theme.colors.white,
      };
    case 'info':
      return {
        backgroundColor: theme.colors.info,
        color: theme.colors.white,
      };
    default:
      return {
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
      };
  }
};

/**
 * Get size styles
 */
export const getTooltipSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        padding: theme.spacing.xs,
        fontSize: theme.typography.caption.fontSize,
        fontWeight: theme.typography.caption.fontWeight,
        lineHeight: theme.typography.caption.lineHeight,
      };
    case 'sm':
      return {
        padding: theme.spacing.sm,
        fontSize: theme.typography.bodySmall.fontSize,
        fontWeight: theme.typography.bodySmall.fontWeight,
        lineHeight: theme.typography.bodySmall.lineHeight,
      };
    case 'lg':
      return {
        padding: theme.spacing.lg,
        fontSize: theme.typography.bodyLarge.fontSize,
        fontWeight: theme.typography.bodyLarge.fontWeight,
        lineHeight: theme.typography.bodyLarge.lineHeight,
      };
    case 'xl':
      return {
        padding: theme.spacing.xl,
        fontSize: theme.typography.h4.fontSize,
        fontWeight: theme.typography.h4.fontWeight,
        lineHeight: theme.typography.h4.lineHeight,
      };
    default:
      return {
        padding: theme.spacing.md,
        fontSize: theme.typography.body.fontSize,
        fontWeight: theme.typography.body.fontWeight,
        lineHeight: theme.typography.body.lineHeight,
      };
  }
};

/**
 * Get arrow styles
 */
export const getTooltipArrowStyles = (theme: ThemeTokens, placement: 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'left-top' | 'left-bottom' | 'right' | 'right-top' | 'right-bottom' = 'top', variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  const baseArrowStyles: any = {
    position: 'absolute' as any,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid' as any,
  };

  const variantColor = getTooltipVariantStyles(theme, variant).backgroundColor;

  switch (placement) {
    case 'top':
    case 'top-left':
    case 'top-right':
      return {
        ...baseArrowStyles,
        borderLeftWidth: 6,
        borderRightWidth: 6,
        borderTopWidth: 6,
        borderBottomWidth: 0,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: variantColor,
        top: -6,
      };
    case 'bottom':
    case 'bottom-left':
    case 'bottom-right':
      return {
        ...baseArrowStyles,
        borderLeftWidth: 6,
        borderRightWidth: 6,
        borderTopWidth: 0,
        borderBottomWidth: 6,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderBottomColor: variantColor,
        bottom: -6,
      };
    case 'left':
    case 'left-top':
    case 'left-bottom':
      return {
        ...baseArrowStyles,
        borderLeftWidth: 0,
        borderRightWidth: 6,
        borderTopWidth: 6,
        borderBottomWidth: 6,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderRightColor: variantColor,
        left: -6,
      };
    case 'right':
    case 'right-top':
    case 'right-bottom':
      return {
        ...baseArrowStyles,
        borderLeftWidth: 6,
        borderRightWidth: 0,
        borderTopWidth: 6,
        borderBottomWidth: 6,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: variantColor,
        right: -6,
      };
    default:
      return baseArrowStyles;
  }
};

/**
 * Get state styles
 */
export const getTooltipStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = theme.colors.primary;
    styles.borderRadius = theme.radius.sm;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 1;
  }

  return styles;
};

/**
 * Get mobile styles
 */
export const getTooltipMobileStyles = (theme: ThemeTokens, mobile: boolean = false) => {
  if (mobile) {
    return {
      maxWidth: 250,
      minWidth: 80,
    };
  }

  return {};
};

/**
 * Get popup styles
 */
export const getTooltipPopupStyles = (visible: boolean = false) => {
  return {
    ...tooltipNativeStyles.tooltipPopup,
    ...(visible ? tooltipNativeStyles.tooltipVisible : {}),
  };
};

/**
 * Get container styles
 */
export const getTooltipContainerStyles = (disabled: boolean = false) => {
  return {
    ...tooltipNativeStyles.tooltipContainer,
    ...(disabled ? tooltipNativeStyles.tooltipDisabled : {}),
  };
};
