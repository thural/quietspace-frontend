/**
 * TimePicker Native Styles
 *
 * React Native + Unistyles styles for TimePicker component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * TimePicker Native Styles
 *
 * Comprehensive styling system for time picker components
 * using React Native + Unistyles for native performance.
 */
export const timePickerNativeStyles = StyleSheet.create({
  /**
   * Base time picker container styles
   */
  timePickerContainer: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
    width: '100%',
    position: 'relative' as any,
  },

  /**
   * Time picker wrapper styles
   */
  timePickerWrapper: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'space-between' as any,
    borderWidth: 1,
    borderColor: ColorTokens.border,
    borderRadius: RadiusTokens.md,
    backgroundColor: ColorTokens.background,
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    minHeight: 44,
  },

  /**
   * Time picker input styles
   */
  timePickerInput: {
    flex: 1,
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    lineHeight: TypographyTokens.body.lineHeight,
    color: ColorTokens.textPrimary,
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
  },

  /**
   * Time picker placeholder styles
   */
  timePickerPlaceholder: {
    color: ColorTokens.textSecondary,
    fontStyle: 'italic' as any,
  },

  /**
   * Time picker icon container styles
   */
  timePickerIconContainer: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    marginLeft: SpacingTokens.sm,
  },

  /**
   * Time picker icon styles
   */
  timePickerIcon: {
    width: 20,
    height: 20,
    color: ColorTokens.textSecondary,
  },

  /**
   * Time picker clear button styles
   */
  timePickerClearButton: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: ColorTokens.surface,
    marginLeft: SpacingTokens.sm,
  },

  /**
   * Time picker clock overlay styles
   */
  timePickerOverlay: {
    position: 'absolute' as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center' as any,
    alignItems: 'center' as any,
    zIndex: 1000,
  },

  /**
   * Time picker clock container styles
   */
  timePickerClockContainer: {
    backgroundColor: ColorTokens.background,
    borderRadius: RadiusTokens.lg,
    padding: SpacingTokens.md,
    maxWidth: '90%',
    maxHeight: '80%',
    minWidth: 320,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },

  /**
   * Clock header styles
   */
  clockHeader: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'space-between' as any,
    marginBottom: SpacingTokens.md,
    paddingBottom: SpacingTokens.sm,
    borderBottomWidth: 1,
    borderBottomColor: ColorTokens.border,
  },

  /**
   * Clock title styles
   */
  clockTitle: {
    fontSize: TypographyTokens.bodyLarge.fontSize,
    fontWeight: TypographyTokens.bodyLarge.fontWeight,
    color: ColorTokens.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Clock close button styles
   */
  clockCloseButton: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: ColorTokens.surface,
  },

  /**
   * Clock time display styles
   */
  clockTimeDisplay: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    marginBottom: SpacingTokens.lg,
  },

  /**
   * Clock time unit styles
   */
  clockTimeUnit: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Clock time value styles
   */
  clockTimeValue: {
    fontSize: TypographyTokens.h2.fontSize,
    fontWeight: TypographyTokens.h2.fontWeight,
    color: ColorTokens.textPrimary,
    lineHeight: TypographyTokens.h2.lineHeight,
    minWidth: 80,
    textAlign: 'center' as any,
  },

  /**
   * Clock time label styles
   */
  clockTimeLabel: {
    fontSize: TypographyTokens.caption.fontSize,
    fontWeight: TypographyTokens.caption.fontWeight,
    color: ColorTokens.textSecondary,
    marginTop: SpacingTokens.xs,
    textTransform: 'uppercase' as any,
  },

  /**
   * Clock separator styles
   */
  clockSeparator: {
    fontSize: TypographyTokens.h2.fontSize,
    fontWeight: TypographyTokens.h2.fontWeight,
    color: ColorTokens.textPrimary,
    marginHorizontal: SpacingTokens.sm,
    alignSelf: 'center' as any,
  },

  /**
   * Clock period selector styles
   */
  clockPeriodSelector: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    marginBottom: SpacingTokens.lg,
    gap: SpacingTokens.sm,
  },

  /**
   * Clock period button styles
   */
  clockPeriodButton: {
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.surface,
    borderWidth: 1,
    borderColor: ColorTokens.border,
  },

  /**
   * Clock period button active styles
   */
  clockPeriodButtonActive: {
    backgroundColor: ColorTokens.primary,
    borderColor: ColorTokens.primary,
  },

  /**
   * Clock period text styles
   */
  clockPeriodText: {
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    color: ColorTokens.textPrimary,
  },

  /**
   * Clock period text active styles
   */
  clockPeriodTextActive: {
    color: ColorTokens.textPrimary,
  },

  /**
   * Clock wheel container styles
   */
  clockWheelContainer: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    height: 200,
    marginBottom: SpacingTokens.lg,
  },

  /**
   * Clock wheel styles
   */
  clockWheel: {
    flex: 1,
    height: '100%',
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Clock wheel scroll view styles
   */
  clockWheelScrollView: {
    height: '100%',
  },

  /**
   * Clock wheel item styles
   */
  clockWheelItem: {
    paddingVertical: SpacingTokens.sm,
    paddingHorizontal: SpacingTokens.md,
    marginVertical: 2,
    borderRadius: RadiusTokens.sm,
    backgroundColor: 'transparent',
  },

  /**
   * Clock wheel item selected styles
   */
  clockWheelItemSelected: {
    backgroundColor: ColorTokens.primary,
  },

  /**
   * Clock wheel item text styles
   */
  clockWheelItemText: {
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    color: ColorTokens.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Clock wheel item text selected styles
   */
  clockWheelItemTextSelected: {
    color: ColorTokens.textPrimary,
    fontWeight: TypographyTokens.bodyLarge.fontWeight,
  },

  /**
   * Clock footer styles
   */
  clockFooter: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'space-between' as any,
    marginTop: SpacingTokens.md,
    paddingTop: SpacingTokens.sm,
    borderTopWidth: 1,
    borderTopColor: ColorTokens.border,
  },

  /**
   * Clock now button styles
   */
  clockNowButton: {
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.textPrimary,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
  },

  /**
   * Clock confirm button styles
   */
  clockConfirmButton: {
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.success,
    color: ColorTokens.textPrimary,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
  },

  /**
   * Size variants
   */
  timePickerXs: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.xs,
    minHeight: 32,
    fontSize: TypographyTokens.caption.fontSize,
  },

  timePickerSm: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.sm,
    minHeight: 36,
    fontSize: TypographyTokens.bodySmall.fontSize,
  },

  timePickerLg: {
    paddingHorizontal: SpacingTokens.lg,
    paddingVertical: SpacingTokens.md,
    minHeight: 52,
    fontSize: TypographyTokens.bodyLarge.fontSize,
  },

  timePickerXl: {
    paddingHorizontal: SpacingTokens.xl,
    paddingVertical: SpacingTokens.lg,
    minHeight: 60,
    fontSize: TypographyTokens.h4.fontSize,
  },

  /**
   * Variant styles
   */
  timePickerDefault: {
    backgroundColor: ColorTokens.surface,
    borderColor: ColorTokens.border,
  },

  timePickerPrimary: {
    backgroundColor: ColorTokens.primaryHover,
    borderColor: ColorTokens.primary,
  },

  timePickerSecondary: {
    backgroundColor: ColorTokens.surface,
    borderColor: ColorTokens.border,
  },

  timePickerOutline: {
    backgroundColor: 'transparent',
    borderColor: ColorTokens.border,
    borderWidth: 2,
  },

  timePickerGhost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderWidth: 0,
  },

  /**
   * State styles
   */
  timePickerFocused: {
    borderColor: ColorTokens.primary,
    borderWidth: 2,
  },

  timePickerDisabled: {
    backgroundColor: ColorTokens.textSecondary,
    borderColor: ColorTokens.textSecondary,
    opacity: 0.6,
  },

  timePickerError: {
    borderColor: ColorTokens.error,
    borderWidth: 2,
  },

  /**
   * Loading state styles
   */
  timePickerLoading: {
    opacity: 0.6,
  },

  /**
   * Loading overlay styles
   */
  timePickerLoadingOverlay: {
    position: 'absolute' as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    borderRadius: RadiusTokens.md,
  },

  /**
   * Focus indicator styles
   */
  timePickerFocusIndicator: {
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
  timePickerSrOnly: {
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
   * Interactive time picker styles
   */
  timePickerInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered time picker styles
   */
  timePickerHovered: {
    opacity: 0.8,
  },

  /**
   * Error fallback styles
   */
  timePickerErrorFallback: {
    backgroundColor: ColorTokens.error,
    color: ColorTokens.textPrimary,
    padding: SpacingTokens.md,
    borderRadius: RadiusTokens.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive time picker styling
 */

/**
 * Get size styles
 */
export const getTimePickerSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        paddingHorizontal: SpacingTokens.sm,
        paddingVertical: SpacingTokens.xs,
        minHeight: 32,
        fontSize: TypographyTokens.caption.fontSize,
      };
    case 'sm':
      return {
        paddingHorizontal: SpacingTokens.sm,
        paddingVertical: SpacingTokens.sm,
        minHeight: 36,
        fontSize: TypographyTokens.bodySmall.fontSize,
      };
    case 'lg':
      return {
        paddingHorizontal: SpacingTokens.lg,
        paddingVertical: SpacingTokens.md,
        minHeight: 52,
        fontSize: TypographyTokens.bodyLarge.fontSize,
      };
    case 'xl':
      return {
        paddingHorizontal: SpacingTokens.xl,
        paddingVertical: SpacingTokens.lg,
        minHeight: 60,
        fontSize: TypographyTokens.h4.fontSize,
      };
    default:
      return {
        paddingHorizontal: SpacingTokens.md,
        paddingVertical: SpacingTokens.sm,
        minHeight: 44,
        fontSize: TypographyTokens.body.fontSize,
      };
  }
};

/**
 * Get variant styles
 */
export const getTimePickerVariantStyles = (variant: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' = 'default') => {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: ColorTokens.primaryHover,
        borderColor: ColorTokens.primary,
      };
    case 'secondary':
      return {
        backgroundColor: ColorTokens.surface,
        borderColor: ColorTokens.border,
      };
    case 'outline':
      return {
        backgroundColor: 'transparent',
        borderColor: ColorTokens.border,
        borderWidth: 2,
      };
    case 'ghost':
      return {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        borderWidth: 0,
      };
    default:
      return {
        backgroundColor: ColorTokens.background,
        borderColor: ColorTokens.border,
      };
  }
};

/**
 * Get state styles
 */
export const getTimePickerStateStyles = (focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (focused) {
    styles.borderColor = ColorTokens.primary;
    styles.borderWidth = 2;
  }

  if (disabled) {
    styles.backgroundColor = ColorTokens.textSecondary;
    styles.borderColor = ColorTokens.textSecondary;
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = ColorTokens.error;
    styles.borderWidth = 2;
  }

  return styles;
};

/**
 * Get clock wheel item styles
 */
export const getClockWheelItemStyles = (selected: boolean = false, disabled: boolean = false) => {
  const baseStyles = timePickerNativeStyles.clockWheelItem;

  if (disabled) {
    return {
      ...baseStyles,
      opacity: 0.5,
    };
  }

  if (selected) {
    return {
      ...baseStyles,
      ...timePickerNativeStyles.clockWheelItemSelected,
    };
  }

  return baseStyles;
};

/**
 * Get clock wheel item text styles
 */
export const getClockWheelItemTextStyles = (selected: boolean = false, disabled: boolean = false) => {
  const baseStyles = timePickerNativeStyles.clockWheelItemText;

  if (disabled) {
    return {
      ...baseStyles,
      color: ColorTokens.textSecondary,
    };
  }

  if (selected) {
    return {
      ...baseStyles,
      ...timePickerNativeStyles.clockWheelItemTextSelected,
    };
  }

  return baseStyles;
};

/**
 * Get clock period button styles
 */
export const getClockPeriodButtonStyles = (active: boolean = false, disabled: boolean = false) => {
  const baseStyles = timePickerNativeStyles.clockPeriodButton;

  if (disabled) {
    return {
      ...baseStyles,
      opacity: 0.5,
    };
  }

  if (active) {
    return {
      ...baseStyles,
      ...timePickerNativeStyles.clockPeriodButtonActive,
    };
  }

  return baseStyles;
};

/**
 * Get clock period text styles
 */
export const getClockPeriodTextStyles = (active: boolean = false, disabled: boolean = false) => {
  const baseStyles = timePickerNativeStyles.clockPeriodText;

  if (disabled) {
    return {
      ...baseStyles,
      color: ColorTokens.textSecondary,
    };
  }

  if (active) {
    return {
      ...baseStyles,
      ...timePickerNativeStyles.clockPeriodTextActive,
    };
  }

  return baseStyles;
};

/**
 * Get container styles
 */
export const getTimePickerContainerStyles = (disabled: boolean = false) => {
  return {
    ...timePickerNativeStyles.timePickerContainer,
    ...(disabled ? { opacity: 0.6 } : {}),
  };
};

/**
 * Get wrapper styles
 */
export const getTimePickerWrapperStyles = (
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  variant: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' = 'default',
  focused: boolean = false,
  disabled: boolean = false,
  hasError: boolean = false
) => {
  const baseStyles = timePickerNativeStyles.timePickerWrapper;
  const sizeStyles = getTimePickerSizeStyles(size);
  const variantStyles = getTimePickerVariantStyles(variant);
  const stateStyles = getTimePickerStateStyles(focused, disabled, hasError);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...variantStyles,
    ...stateStyles,
  };
};

/**
 * Get clock container styles
 */
export const getTimePickerClockContainerStyles = () => {
  return timePickerNativeStyles.timePickerClockContainer;
};

/**
 * Format time to string
 */
export const formatTime = (date: Date, format: '12-hour' | '24-hour' = '12-hour', showSeconds: boolean = false): string => {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const period = hours >= 12 ? 'PM' : 'AM';

  if (format === '12-hour') {
    hours = hours % 12 || 12;
  }

  const hoursStr = hours.toString().padStart(2, '0');
  const minutesStr = minutes.toString().padStart(2, '0');
  const secondsStr = seconds.toString().padStart(2, '0');

  let timeString = `${hoursStr}:${minutesStr}`;

  if (showSeconds) {
    timeString += `:${secondsStr}`;
  }

  if (format === '12-hour') {
    timeString += ` ${period}`;
  }

  return timeString;
};
