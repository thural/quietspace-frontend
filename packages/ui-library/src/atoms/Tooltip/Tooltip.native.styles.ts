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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Tooltip Native Styles
 *
 * Comprehensive styling system for tooltip components
 * using React Native + Unistyles for native performance.
 */
export const tooltipNativeStyles = StyleSheet.create({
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
    backgroundColor: ColorTokens.background,
    borderRadius: RadiusTokens.md,
    shadowColor: ColorTokens.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 8,
    padding: SpacingTokens.sm,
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
    backgroundColor: ColorTokens.background,
    color: ColorTokens.textPrimary,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Primary tooltip content styles
   */
  tooltipContentPrimary: {
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.white,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Secondary tooltip content styles
   */
  tooltipContentSecondary: {
    backgroundColor: ColorTokens.secondary,
    color: ColorTokens.white,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Success tooltip content styles
   */
  tooltipContentSuccess: {
    backgroundColor: ColorTokens.success,
    color: ColorTokens.white,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Warning tooltip content styles
   */
  tooltipContentWarning: {
    backgroundColor: ColorTokens.warning,
    color: ColorTokens.white,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Error tooltip content styles
   */
  tooltipContentError: {
    backgroundColor: ColorTokens.error,
    color: ColorTokens.white,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Info tooltip content styles
   */
  tooltipContentInfo: {
    backgroundColor: ColorTokens.info,
    color: ColorTokens.white,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    textAlign: 'center' as any,
  },

  /**
   * Size xs tooltip content styles
   */
  tooltipContentXs: {
    padding: SpacingTokens.xs,
    fontSize: TypographyTokens.caption.fontSize,
    fontWeight: TypographyTokens.caption.fontWeight,
    lineHeight: TypographyTokens.caption.lineHeight,
  },

  /**
   * Size sm tooltip content styles
   */
  tooltipContentSm: {
    padding: SpacingTokens.sm,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
  },

  /**
   * Size md tooltip content styles
   */
  tooltipContentMd: {
    padding: SpacingTokens.md,
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    lineHeight: TypographyTokens.body.lineHeight,
  },

  /**
   * Size lg tooltip content styles
   */
  tooltipContentLg: {
    padding: SpacingTokens.lg,
    fontSize: TypographyTokens.bodyLarge.fontSize,
    fontWeight: TypographyTokens.bodyLarge.fontWeight,
    lineHeight: TypographyTokens.bodyLarge.lineHeight,
  },

  /**
   * Size xl tooltip content styles
   */
  tooltipContentXl: {
    padding: SpacingTokens.xl,
    fontSize: TypographyTokens.h4.fontSize,
    fontWeight: TypographyTokens.h4.fontWeight,
    lineHeight: TypographyTokens.h4.lineHeight,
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
    borderTopColor: ColorTokens.background,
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
    borderTopColor: ColorTokens.background,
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
    borderBottomColor: ColorTokens.background,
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
    borderRightColor: ColorTokens.background,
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
    borderLeftColor: ColorTokens.background,
    right: -6,
  },

  /**
   * Primary arrow styles
   */
  tooltipArrowPrimary: {
    borderTopColor: ColorTokens.primary,
    borderBottomColor: ColorTokens.primary,
    borderLeftColor: ColorTokens.primary,
    borderRightColor: ColorTokens.primary,
  },

  /**
   * Secondary arrow styles
   */
  tooltipArrowSecondary: {
    borderTopColor: ColorTokens.secondary,
    borderBottomColor: ColorTokens.secondary,
    borderLeftColor: ColorTokens.secondary,
    borderRightColor: ColorTokens.secondary,
  },

  /**
   * Success arrow styles
   */
  tooltipArrowSuccess: {
    borderTopColor: ColorTokens.success,
    borderBottomColor: ColorTokens.success,
    borderLeftColor: ColorTokens.success,
    borderRightColor: ColorTokens.success,
  },

  /**
   * Warning arrow styles
   */
  tooltipArrowWarning: {
    borderTopColor: ColorTokens.warning,
    borderBottomColor: ColorTokens.warning,
    borderLeftColor: ColorTokens.warning,
    borderRightColor: ColorTokens.warning,
  },

  /**
   * Error arrow styles
   */
  tooltipArrowError: {
    borderTopColor: ColorTokens.error,
    borderBottomColor: ColorTokens.error,
    borderLeftColor: ColorTokens.error,
    borderRightColor: ColorTokens.error,
  },

  /**
   * Info arrow styles
   */
  tooltipArrowInfo: {
    borderTopColor: ColorTokens.info,
    borderBottomColor: ColorTokens.info,
    borderLeftColor: ColorTokens.info,
    borderRightColor: ColorTokens.info,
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
    borderColor: ColorTokens.primary,
    borderRadius: RadiusTokens.sm,
  },

  /**
   * Error state styles
   */
  tooltipError: {
    borderColor: ColorTokens.error,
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
    backgroundColor: ColorTokens.error,
    color: ColorTokens.white,
    padding: SpacingTokens.md,
    borderRadius: RadiusTokens.md,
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
export const getTooltipVariantStyles = (variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: ColorTokens.primary,
        color: ColorTokens.white,
      };
    case 'secondary':
      return {
        backgroundColor: ColorTokens.secondary,
        color: ColorTokens.white,
      };
    case 'success':
      return {
        backgroundColor: ColorTokens.success,
        color: ColorTokens.white,
      };
    case 'warning':
      return {
        backgroundColor: ColorTokens.warning,
        color: ColorTokens.white,
      };
    case 'error':
      return {
        backgroundColor: ColorTokens.error,
        color: ColorTokens.white,
      };
    case 'info':
      return {
        backgroundColor: ColorTokens.info,
        color: ColorTokens.white,
      };
    default:
      return {
        backgroundColor: ColorTokens.background,
        color: ColorTokens.textPrimary,
      };
  }
};

/**
 * Get size styles
 */
export const getTooltipSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        padding: SpacingTokens.xs,
        fontSize: TypographyTokens.caption.fontSize,
        fontWeight: TypographyTokens.caption.fontWeight,
        lineHeight: TypographyTokens.caption.lineHeight,
      };
    case 'sm':
      return {
        padding: SpacingTokens.sm,
        fontSize: TypographyTokens.bodySmall.fontSize,
        fontWeight: TypographyTokens.bodySmall.fontWeight,
        lineHeight: TypographyTokens.bodySmall.lineHeight,
      };
    case 'lg':
      return {
        padding: SpacingTokens.lg,
        fontSize: TypographyTokens.bodyLarge.fontSize,
        fontWeight: TypographyTokens.bodyLarge.fontWeight,
        lineHeight: TypographyTokens.bodyLarge.lineHeight,
      };
    case 'xl':
      return {
        padding: SpacingTokens.xl,
        fontSize: TypographyTokens.h4.fontSize,
        fontWeight: TypographyTokens.h4.fontWeight,
        lineHeight: TypographyTokens.h4.lineHeight,
      };
    default:
      return {
        padding: SpacingTokens.md,
        fontSize: TypographyTokens.body.fontSize,
        fontWeight: TypographyTokens.body.fontWeight,
        lineHeight: TypographyTokens.body.lineHeight,
      };
  }
};

/**
 * Get arrow styles
 */
export const getTooltipArrowStyles = (placement: 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'left-top' | 'left-bottom' | 'right' | 'right-top' | 'right-bottom' = 'top', variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  const baseArrowStyles: any = {
    position: 'absolute' as any,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid' as any,
  };

  const variantColor = getTooltipVariantStyles(variant).backgroundColor;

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
export const getTooltipStateStyles = (hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = ColorTokens.primary;
    styles.borderRadius = RadiusTokens.sm;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (hasError) {
    styles.borderColor = ColorTokens.error;
    styles.borderWidth = 1;
  }

  return styles;
};

/**
 * Get mobile styles
 */
export const getTooltipMobileStyles = (mobile: boolean = false) => {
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
