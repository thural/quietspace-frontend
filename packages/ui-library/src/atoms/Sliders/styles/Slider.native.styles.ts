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
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Slider Native Styles
 *
 * Comprehensive styling system for slider components
 * using React Native + Unistyles for native performance.
 */
export const sliderNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base slider container styles
   */
  sliderContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
    position: 'relative',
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
    backgroundColor: theme.colors.border,
    borderRadius: theme.radius.sm,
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
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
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
    backgroundColor: theme.colors.primary,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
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
    borderColor: theme.colors.primary,
    borderWidth: 3,
  },

  /**
   * Handle disabled styles
   */
  sliderHandleDisabled: {
    backgroundColor: theme.colors.textSecondary,
    borderColor: theme.colors.textSecondary,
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
    backgroundColor: theme.colors.border,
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
    backgroundColor: theme.colors.border,
  },

  /**
   * Mark line styles
   */
  sliderMarkLine: {
    backgroundColor: theme.colors.border,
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
    fontSize: theme.typography.fontSizeXs,
    color: theme.colors.textSecondary,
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
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Horizontal value styles
   */
  sliderValueHorizontal: {
    marginTop: theme.spacing.xs,
  },

  /**
   * Vertical value styles
   */
  sliderValueVertical: {
    marginLeft: theme.spacing.xs,
  },

  /**
   * Value tooltip styles
   */
  sliderValueTooltip: {
    position: 'absolute' as any,
    backgroundColor: theme.colors.primary,
    color: theme.colors.textPrimary,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: theme.spacing.xs / 2,
    borderRadius: theme.radius.sm,
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightMedium,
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
    paddingVertical: theme.spacing.md,
  },

  sliderLoadingText: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },

  /**
   * Error fallback styles
   */
  sliderErrorFallback: {
    backgroundColor: theme.colors.danger,
    color: theme.colors.textPrimary,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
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
    gap: theme.spacing.sm,
  },

  volumeIcon: {
    fontSize: 20,
    color: theme.colors.textSecondary,
  },

  volumeIconMuted: {
    color: theme.colors.danger,
  },

  /**
   * Price slider specific styles
   */
  priceSliderContainer: {
    flexDirection: 'column' as any,
    gap: theme.spacing.sm,
  },

  priceRange: {
    flexDirection: 'row' as any,
    justifyContent: 'space-between' as any,
    alignItems: 'center' as any,
  },

  priceValue: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textPrimary,
  },

  priceCurrency: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
  },
});

/**
 * Dynamic style generators for responsive slider styling
 */

/**
 * Get container styles based on orientation and size
 */
export const getSliderContainerStyles = (
  theme: ThemeTokens,
  orientation: 'horizontal' | 'vertical' = 'horizontal',
  size: 'sm' | 'md' | 'lg' = 'md',
  disabled?: boolean
) => {
  const styles = sliderNativeStyles(theme);
  const orientationStyles = orientation === 'horizontal'
    ? styles.sliderHorizontal
    : styles.sliderVertical;
  const sizeStyles = styles[`slider${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof styles];

  return {
    ...styles.sliderContainer,
    ...orientationStyles,
    ...sizeStyles,
    opacity: disabled ? 0.6 : 1,
  };
};

/**
 * Get wrapper styles based on orientation
 */
export const getSliderWrapperStyles = (theme: ThemeTokens, orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  const styles = sliderNativeStyles(theme);
  const orientationStyles = orientation === 'horizontal'
    ? styles.sliderHorizontal
    : styles.sliderVertical;

  return {
    ...styles.sliderWrapper,
    ...orientationStyles,
  };
};

/**
 * Get track styles based on orientation and size
 */
export const getSliderTrackStyles = (
  theme: ThemeTokens,
  orientation: 'horizontal' | 'vertical' = 'horizontal',
  size: 'sm' | 'md' | 'lg' = 'md',
  variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'default'
) => {
  const styles = sliderNativeStyles(theme);
  const orientationStyles = orientation === 'horizontal'
    ? styles.sliderTrackHorizontal
    : styles.sliderTrackVertical;
  const sizeStyles = styles[`sliderTrack${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof styles];

  return {
    ...styles.sliderTrack,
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
      styles.backgroundColor = theme.colors.primary;
      break;
    case 'secondary':
      styles.backgroundColor = theme.colors.textSecondary;
      break;
    case 'success':
      styles.backgroundColor = theme.colors.success;
      break;
    case 'warning':
      styles.backgroundColor = theme.colors.warning;
      break;
    case 'danger':
      styles.backgroundColor = theme.colors.danger;
      break;
    default:
      styles.backgroundColor = theme.colors.primary;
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
      styles.backgroundColor = theme.colors.primary;
      styles.borderColor = theme.colors.primary;
      break;
    case 'secondary':
      styles.backgroundColor = theme.colors.textSecondary;
      styles.borderColor = theme.colors.textSecondary;
      break;
    case 'success':
      styles.backgroundColor = theme.colors.success;
      styles.borderColor = theme.colors.success;
      break;
    case 'warning':
      styles.backgroundColor = theme.colors.warning;
      styles.borderColor = theme.colors.warning;
      break;
    case 'danger':
      styles.backgroundColor = theme.colors.danger;
      styles.borderColor = theme.colors.danger;
      break;
    default:
      styles.backgroundColor = theme.colors.primary;
      styles.borderColor = theme.colors.primary;
  }

  if (focused) {
    styles.borderWidth = 3;
  }

  if (disabled) {
    styles.backgroundColor = theme.colors.textSecondary;
    styles.borderColor = theme.colors.textSecondary;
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
