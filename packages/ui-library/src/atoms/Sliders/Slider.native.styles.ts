/**
 * Slider Native Styles
 *
 * React Native + Unistyles styles for Slider component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../@quiet-space/core-theming/src/public/tokens';

/**
 * Slider Native Styles
 *
 * Comprehensive styling system for slider components
 * using React Native + Unistyles for native performance.
 */
export const sliderNativeStyles = StyleSheet.create({
  /**
   * Base slider container styles
   */
  sliderContainer: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
    width: '100%',
    position: 'relative' as any,
  },

  /**
   * Slider wrapper styles
   */
  sliderWrapper: {
    position: 'relative' as any,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    width: '100%',
  },

  /**
   * Horizontal slider wrapper
   */
  sliderHorizontal: {
    flexDirection: 'row' as any,
    height: 40,
  },

  /**
   * Vertical slider wrapper
   */
  sliderVertical: {
    flexDirection: 'column' as any,
    width: 40,
    height: 200,
  },

  /**
   * Slider track styles
   */
  sliderTrack: {
    position: 'absolute' as any,
    backgroundColor: ColorTokens.border,
    borderRadius: RadiusTokens.sm,
  },

  /**
   * Horizontal track styles
   */
  sliderTrackHorizontal: {
    width: '100%',
    height: 4,
    left: 0,
    top: '50%',
    marginTop: -2,
  },

  /**
   * Vertical track styles
   */
  sliderTrackVertical: {
    width: 4,
    height: '100%',
    left: '50%',
    top: 0,
    marginLeft: -2,
  },

  /**
   * Slider track filled styles
   */
  sliderTrackFilled: {
    position: 'absolute' as any,
    backgroundColor: ColorTokens.primary,
    borderRadius: RadiusTokens.sm,
  },

  /**
   * Horizontal track filled styles
   */
  sliderTrackFilledHorizontal: {
    height: 4,
    top: '50%',
    marginTop: -2,
    left: 0,
  },

  /**
   * Vertical track filled styles
   */
  sliderTrackFilledVertical: {
    width: 4,
    left: '50%',
    marginLeft: -2,
    bottom: 0,
  },

  /**
   * Slider handle styles
   */
  sliderHandle: {
    position: 'absolute' as any,
    backgroundColor: ColorTokens.primary,
    borderWidth: 2,
    borderColor: ColorTokens.primary,
    borderRadius: RadiusTokens.sm,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Handle thumb styles
   */
  sliderHandleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },

  /**
   * Handle dot styles
   */
  sliderHandleDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },

  /**
   * Handle line styles
   */
  sliderHandleLine: {
    width: 4,
    height: 24,
    borderRadius: 2,
  },

  /**
   * Handle pressed styles
   */
  sliderHandlePressed: {
    transform: [{ scale: 1.2 }],
  },

  /**
   * Handle focused styles
   */
  sliderHandleFocused: {
    borderColor: ColorTokens.primary,
    borderWidth: 3,
  },

  /**
   * Handle disabled styles
   */
  sliderHandleDisabled: {
    backgroundColor: ColorTokens.textSecondary,
    borderColor: ColorTokens.textSecondary,
    opacity: 0.6,
  },

  /**
   * Slider marks styles
   */
  sliderMarks: {
    position: 'absolute' as any,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Horizontal marks styles
   */
  sliderMarksHorizontal: {
    flexDirection: 'row' as any,
    width: '100%',
    height: 8,
    top: '50%',
    marginTop: -4,
  },

  /**
   * Vertical marks styles
   */
  sliderMarksVertical: {
    flexDirection: 'column' as any,
    height: '100%',
    width: 8,
    left: '50%',
    marginLeft: -4,
  },

  /**
   * Mark tick styles
   */
  sliderMarkTick: {
    backgroundColor: ColorTokens.border,
  },

  /**
   * Horizontal mark tick styles
   */
  sliderMarkTickHorizontal: {
    width: 1,
    height: 8,
  },

  /**
   * Vertical mark tick styles
   */
  sliderMarkTickVertical: {
    width: 8,
    height: 1,
  },

  /**
   * Mark dot styles
   */
  sliderMarkDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: ColorTokens.border,
  },

  /**
   * Mark line styles
   */
  sliderMarkLine: {
    backgroundColor: ColorTokens.border,
  },

  /**
   * Horizontal mark line styles
   */
  sliderMarkLineHorizontal: {
    width: 1,
    height: 12,
  },

  /**
   * Vertical mark line styles
   */
  sliderMarkLineVertical: {
    width: 12,
    height: 1,
  },

  /**
   * Mark label styles
   */
  sliderMarkLabel: {
    fontSize: TypographyTokens.fontSizeXs,
    color: ColorTokens.textSecondary,
    textAlign: 'center' as any,
  },

  /**
   * Horizontal mark label styles
   */
  sliderMarkLabelHorizontal: {
    position: 'absolute' as any,
    top: 20,
    transform: [{ translateX: -15 }],
  },

  /**
   * Vertical mark label styles
   */
  sliderMarkLabelVertical: {
    position: 'absolute' as any,
    left: 20,
    transform: [{ translateY: -8 }],
  },

  /**
   * Slider value styles
   */
  sliderValue: {
    fontSize: TypographyTokens.fontSizeSm,
    fontWeight: TypographyTokens.fontWeightMedium,
    color: ColorTokens.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Horizontal value styles
   */
  sliderValueHorizontal: {
    marginTop: SpacingTokens.xs,
  },

  /**
   * Vertical value styles
   */
  sliderValueVertical: {
    marginLeft: SpacingTokens.xs,
  },

  /**
   * Value tooltip styles
   */
  sliderValueTooltip: {
    position: 'absolute' as any,
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.textPrimary,
    paddingHorizontal: SpacingTokens.xs,
    paddingVertical: SpacingTokens.xs / 2,
    borderRadius: RadiusTokens.sm,
    fontSize: TypographyTokens.fontSizeXs,
    fontWeight: TypographyTokens.fontWeightMedium,
    textAlign: 'center' as any,
  },

  /**
   * Horizontal tooltip styles
   */
  sliderValueTooltipHorizontal: {
    bottom: 30,
    transform: [{ translateX: -25 }],
    minWidth: 50,
  },

  /**
   * Vertical tooltip styles
   */
  sliderValueTooltipVertical: {
    left: 30,
    transform: [{ translateY: -10 }],
    minWidth: 50,
  },

  /**
   * Size variants
   */
  sliderSm: {
    // Small slider styles
  },

  sliderMd: {
    // Medium slider styles
  },

  sliderLg: {
    // Large slider styles
  },

  /**
   * Small size styles
   */
  sliderTrackSm: {
    height: 3,
  },

  sliderTrackVerticalSm: {
    width: 3,
  },

  sliderHandleThumbSm: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },

  sliderHandleDotSm: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },

  sliderHandleLineSm: {
    width: 3,
    height: 20,
    borderRadius: 1.5,
  },

  /**
   * Large size styles
   */
  sliderTrackLg: {
    height: 6,
  },

  sliderTrackVerticalLg: {
    width: 6,
  },

  sliderHandleThumbLg: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },

  sliderHandleDotLg: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },

  sliderHandleLineLg: {
    width: 5,
    height: 28,
    borderRadius: 2.5,
  },

  /**
   * Variant styles
   */
  sliderDefault: {
    // Default variant styles
  },

  sliderPrimary: {
    // Primary variant styles
  },

  sliderSecondary: {
    // Secondary variant styles
  },

  sliderSuccess: {
    // Success variant styles
  },

  sliderWarning: {
    // Warning variant styles
  },

  sliderDanger: {
    // Danger variant styles
  },

  /**
   * State styles
   */
  sliderFocused: {
    // Focused styles are applied dynamically
  },

  sliderDisabled: {
    // Disabled styles are applied dynamically
  },

  sliderDragging: {
    // Dragging styles are applied dynamically
  },

  /**
   * Interactive slider styles
   */
  sliderInteractive: {
    // Interactive styles for touch feedback
  },

  /**
   * Hovered slider styles
   */
  sliderHovered: {
    opacity: 0.8,
  },

  /**
   * Pressed slider styles
   */
  sliderPressed: {
    opacity: 0.7,
  },

  /**
   * Loading state styles
   */
  sliderLoadingContainer: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    paddingVertical: SpacingTokens.md,
  },

  sliderLoadingText: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    fontStyle: 'italic',
  },

  /**
   * Error fallback styles
   */
  sliderErrorFallback: {
    backgroundColor: ColorTokens.danger,
    color: ColorTokens.textPrimary,
    padding: SpacingTokens.md,
    borderRadius: RadiusTokens.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Screen reader only styles
   */
  sliderSrOnly: {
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
   * Volume slider specific styles
   */
  volumeSliderContainer: {
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    gap: SpacingTokens.sm,
  },

  volumeIcon: {
    fontSize: 20,
    color: ColorTokens.textSecondary,
  },

  volumeIconMuted: {
    color: ColorTokens.danger,
  },

  /**
   * Price slider specific styles
   */
  priceSliderContainer: {
    flexDirection: 'column' as any,
    gap: SpacingTokens.sm,
  },

  priceRange: {
    flexDirection: 'row' as any,
    justifyContent: 'space-between' as any,
    alignItems: 'center' as any,
  },

  priceValue: {
    fontSize: TypographyTokens.fontSizeMd,
    fontWeight: TypographyTokens.fontWeightMedium,
    color: ColorTokens.textPrimary,
  },

  priceCurrency: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
  },
});

/**
 * Dynamic style generators for responsive slider styling
 */

/**
 * Get container styles based on orientation and size
 */
export const getSliderContainerStyles = (
  orientation: 'horizontal' | 'vertical' = 'horizontal',
  size: 'sm' | 'md' | 'lg' = 'md',
  disabled?: boolean
) => {
  const orientationStyles = orientation === 'horizontal'
    ? sliderNativeStyles.sliderHorizontal
    : sliderNativeStyles.sliderVertical;
  const sizeStyles = sliderNativeStyles[`slider${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof sliderNativeStyles];

  return {
    ...sliderNativeStyles.sliderContainer,
    ...orientationStyles,
    ...sizeStyles,
    opacity: disabled ? 0.6 : 1,
  };
};

/**
 * Get wrapper styles based on orientation
 */
export const getSliderWrapperStyles = (orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  const orientationStyles = orientation === 'horizontal'
    ? sliderNativeStyles.sliderHorizontal
    : sliderNativeStyles.sliderVertical;

  return {
    ...sliderNativeStyles.sliderWrapper,
    ...orientationStyles,
  };
};

/**
 * Get track styles based on orientation and size
 */
export const getSliderTrackStyles = (
  orientation: 'horizontal' | 'vertical' = 'horizontal',
  size: 'sm' | 'md' | 'lg' = 'md',
  variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'default'
) => {
  const orientationStyles = orientation === 'horizontal'
    ? sliderNativeStyles.sliderTrackHorizontal
    : sliderNativeStyles.sliderTrackVertical;
  const sizeStyles = sliderNativeStyles[`sliderTrack${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof sliderNativeStyles];

  return {
    ...sliderNativeStyles.sliderTrack,
    ...orientationStyles,
    ...sizeStyles,
  };
};

/**
 * Get track filled styles based on orientation and variant
 */
export const getSliderTrackFilledStyles = (
  orientation: 'horizontal' | 'vertical' = 'horizontal',
  variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'default',
  percentage: number = 0
) => {
  const orientationStyles = orientation === 'horizontal'
    ? sliderNativeStyles.sliderTrackFilledHorizontal
    : sliderNativeStyles.sliderTrackFilledVertical;

  const styles: any = {
    ...sliderNativeStyles.sliderTrackFilled,
    ...orientationStyles,
  };

  // Apply variant colors
  switch (variant) {
    case 'primary':
      styles.backgroundColor = ColorTokens.primary;
      break;
    case 'secondary':
      styles.backgroundColor = ColorTokens.textSecondary;
      break;
    case 'success':
      styles.backgroundColor = ColorTokens.success;
      break;
    case 'warning':
      styles.backgroundColor = ColorTokens.warning;
      break;
    case 'danger':
      styles.backgroundColor = ColorTokens.danger;
      break;
    default:
      styles.backgroundColor = ColorTokens.primary;
  }

  // Apply size based on orientation
  if (orientation === 'horizontal') {
    styles.width = `${percentage}%`;
  } else {
    styles.height = `${percentage}%`;
  }

  return styles;
};

/**
 * Get handle styles based on type, size, and state
 */
export const getSliderHandleStyles = (
  handleType: 'default' | 'thumb' | 'dot' | 'line' = 'thumb',
  size: 'sm' | 'md' | 'lg' = 'md',
  variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'default',
  focused?: boolean,
  disabled?: boolean,
  dragging?: boolean
) => {
  const typeStyles = sliderNativeStyles[`sliderHandle${handleType.charAt(0).toUpperCase() + handleType.slice(1)}` as keyof typeof sliderNativeStyles];
  const sizeStyles = sliderNativeStyles[`sliderHandle${handleType.charAt(0).toUpperCase() + handleType.slice(1)}${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof sliderNativeStyles];

  const styles: any = {
    ...sliderNativeStyles.sliderHandle,
    ...typeStyles,
    ...sizeStyles,
  };

  // Apply variant colors
  switch (variant) {
    case 'primary':
      styles.backgroundColor = ColorTokens.primary;
      styles.borderColor = ColorTokens.primary;
      break;
    case 'secondary':
      styles.backgroundColor = ColorTokens.textSecondary;
      styles.borderColor = ColorTokens.textSecondary;
      break;
    case 'success':
      styles.backgroundColor = ColorTokens.success;
      styles.borderColor = ColorTokens.success;
      break;
    case 'warning':
      styles.backgroundColor = ColorTokens.warning;
      styles.borderColor = ColorTokens.warning;
      break;
    case 'danger':
      styles.backgroundColor = ColorTokens.danger;
      styles.borderColor = ColorTokens.danger;
      break;
    default:
      styles.backgroundColor = ColorTokens.primary;
      styles.borderColor = ColorTokens.primary;
  }

  if (focused) {
    styles.borderWidth = 3;
  }

  if (disabled) {
    styles.backgroundColor = ColorTokens.textSecondary;
    styles.borderColor = ColorTokens.textSecondary;
    styles.opacity = 0.6;
  }

  if (dragging) {
    styles.transform = [{ scale: 1.2 }];
  }

  return styles;
};

/**
 * Get value styles based on orientation
 */
export const getSliderValueStyles = (orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  const orientationStyles = orientation === 'horizontal'
    ? sliderNativeStyles.sliderValueHorizontal
    : sliderNativeStyles.sliderValueVertical;

  return {
    ...sliderNativeStyles.sliderValue,
    ...orientationStyles,
  };
};

/**
 * Get tooltip styles based on orientation
 */
export const getSliderTooltipStyles = (orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  const orientationStyles = orientation === 'horizontal'
    ? sliderNativeStyles.sliderValueTooltipHorizontal
    : sliderNativeStyles.sliderValueTooltipVertical;

  return {
    ...sliderNativeStyles.sliderValueTooltip,
    ...orientationStyles,
  };
};
