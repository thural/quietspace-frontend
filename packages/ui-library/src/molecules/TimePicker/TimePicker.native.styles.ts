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
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * TimePicker Native Styles
 *
 * Comprehensive styling system for time picker components
 * using React Native + Unistyles for native performance.
 */
export const timePickerNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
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
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    minHeight: 44,
  },

  /**
   * Time picker input styles
   */
  timePickerInput: {
    flex: 1,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.textPrimary,
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
  },

  /**
   * Time picker placeholder styles
   */
  timePickerPlaceholder: {
    color: theme.colors.textSecondary,
    fontStyle: 'italic' as any,
  },

  /**
   * Time picker icon container styles
   */
  timePickerIconContainer: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    marginLeft: theme.spacing.sm,
  },

  /**
   * Time picker icon styles
   */
  timePickerIcon: {
    width: 20,
    height: 20,
    color: theme.colors.textSecondary,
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
    backgroundColor: theme.colors.surface,
    marginLeft: theme.spacing.sm,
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
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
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
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },

  /**
   * Clock title styles
   */
  clockTitle: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.bodyLarge.fontWeight,
    color: theme.colors.textPrimary,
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
    backgroundColor: theme.colors.surface,
  },

  /**
   * Clock time display styles
   */
  clockTimeDisplay: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    marginBottom: theme.spacing.lg,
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
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight,
    color: theme.colors.textPrimary,
    lineHeight: theme.typography.h2.lineHeight,
    minWidth: 80,
    textAlign: 'center' as any,
  },

  /**
   * Clock time label styles
   */
  clockTimeLabel: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    textTransform: 'uppercase' as any,
  },

  /**
   * Clock separator styles
   */
  clockSeparator: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight,
    color: theme.colors.textPrimary,
    marginHorizontal: theme.spacing.sm,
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
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },

  /**
   * Clock period button styles
   */
  clockPeriodButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  /**
   * Clock period button active styles
   */
  clockPeriodButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  /**
   * Clock period text styles
   */
  clockPeriodText: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    color: theme.colors.textPrimary,
  },

  /**
   * Clock period text active styles
   */
  clockPeriodTextActive: {
    color: theme.colors.textPrimary,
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
    marginBottom: theme.spacing.lg,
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
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    marginVertical: 2,
    borderRadius: theme.radius.sm,
    backgroundColor: 'transparent',
  },

  /**
   * Clock wheel item selected styles
   */
  clockWheelItemSelected: {
    backgroundColor: theme.colors.primary,
  },

  /**
   * Clock wheel item text styles
   */
  clockWheelItemText: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    color: theme.colors.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Clock wheel item text selected styles
   */
  clockWheelItemTextSelected: {
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.bodyLarge.fontWeight,
  },

  /**
   * Clock footer styles
   */
  clockFooter: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'space-between' as any,
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },

  /**
   * Clock now button styles
   */
  clockNowButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.primary,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
  },

  /**
   * Clock confirm button styles
   */
  clockConfirmButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.success,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
  },

  /**
   * Size variants
   */
  timePickerXs: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    minHeight: 32,
    fontSize: theme.typography.caption.fontSize,
  },

  timePickerSm: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    minHeight: 36,
    fontSize: theme.typography.bodySmall.fontSize,
  },

  timePickerLg: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    minHeight: 52,
    fontSize: theme.typography.bodyLarge.fontSize,
  },

  timePickerXl: {
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.lg,
    minHeight: 60,
    fontSize: theme.typography.h4.fontSize,
  },

  /**
   * Variant styles
   */
  timePickerDefault: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  },

  timePickerPrimary: {
    backgroundColor: theme.colors.primaryHover,
    borderColor: theme.colors.primary,
  },

  timePickerSecondary: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  },

  timePickerOutline: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.border,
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
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },

  timePickerDisabled: {
    backgroundColor: theme.colors.textSecondary,
    borderColor: theme.colors.textSecondary,
    opacity: 0.6,
  },

  timePickerError: {
    borderColor: theme.colors.error,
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
    borderRadius: theme.radius.md,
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
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.md,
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
    backgroundColor: theme.colors.error,
    color: theme.colors.textPrimary,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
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
export const getTimePickerSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.xs,
        minHeight: 32,
        fontSize: theme.typography.caption.fontSize,
      };
    case 'sm':
      return {
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.sm,
        minHeight: 36,
        fontSize: theme.typography.bodySmall.fontSize,
      };
    case 'lg':
      return {
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        minHeight: 52,
        fontSize: theme.typography.bodyLarge.fontSize,
      };
    case 'xl':
      return {
        paddingHorizontal: theme.spacing.xl,
        paddingVertical: theme.spacing.lg,
        minHeight: 60,
        fontSize: theme.typography.h4.fontSize,
      };
    default:
      return {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        minHeight: 44,
        fontSize: theme.typography.body.fontSize,
      };
  }
};

/**
 * Get variant styles
 */
export const getTimePickerVariantStyles = (theme: ThemeTokens, variant: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' = 'default') => {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: theme.colors.primaryHover,
        borderColor: theme.colors.primary,
      };
    case 'secondary':
      return {
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
      };
    case 'outline':
      return {
        backgroundColor: 'transparent',
        borderColor: theme.colors.border,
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
        backgroundColor: theme.colors.background,
        borderColor: theme.colors.border,
      };
  }
};

/**
 * Get state styles
 */
export const getTimePickerStateStyles = (theme: ThemeTokens, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (focused) {
    styles.borderColor = theme.colors.primary;
    styles.borderWidth = 2;
  }

  if (disabled) {
    styles.backgroundColor = theme.colors.textSecondary;
    styles.borderColor = theme.colors.textSecondary;
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 2;
  }

  return styles;
};

/**
 * Get clock wheel item styles
 */
export const getClockWheelItemStyles = (theme: ThemeTokens, selected: boolean = false, disabled: boolean = false) => {
  const styles = timePickerNativeStyles(theme);
  const baseStyles = styles.clockWheelItem;

  if (disabled) {
    return {
      ...baseStyles,
      opacity: 0.5,
    };
  }

  if (selected) {
    return {
      ...baseStyles,
      ...styles.clockWheelItemSelected,
    };
  }

  return baseStyles;
};

/**
 * Get clock wheel item text styles
 */
export const getClockWheelItemTextStyles = (theme: ThemeTokens, selected: boolean = false, disabled: boolean = false) => {
  const styles = timePickerNativeStyles(theme);
  const baseStyles = styles.clockWheelItemText;

  if (disabled) {
    return {
      ...baseStyles,
      color: theme.colors.textSecondary,
    };
  }

  if (selected) {
    return {
      ...baseStyles,
      ...styles.clockWheelItemTextSelected,
    };
  }

  return baseStyles;
};

/**
 * Get clock period button styles
 */
export const getClockPeriodButtonStyles = (theme: ThemeTokens, active: boolean = false, disabled: boolean = false) => {
  const styles = timePickerNativeStyles(theme);
  const baseStyles = styles.clockPeriodButton;

  if (disabled) {
    return {
      ...baseStyles,
      opacity: 0.5,
    };
  }

  if (active) {
    return {
      ...baseStyles,
      ...styles.clockPeriodButtonActive,
    };
  }

  return baseStyles;
};

/**
 * Get clock period text styles
 */
export const getClockPeriodTextStyles = (theme: ThemeTokens, active: boolean = false, disabled: boolean = false) => {
  const styles = timePickerNativeStyles(theme);
  const baseStyles = styles.clockPeriodText;

  if (disabled) {
    return {
      ...baseStyles,
      color: theme.colors.textSecondary,
    };
  }

  if (active) {
    return {
      ...baseStyles,
      ...styles.clockPeriodTextActive,
    };
  }

  return baseStyles;
};

/**
 * Get container styles
 */
export const getTimePickerContainerStyles = (theme: ThemeTokens, disabled: boolean = false) => {
  const styles = timePickerNativeStyles(theme);
  return {
    ...styles.timePickerContainer,
    ...(disabled ? { opacity: 0.6 } : {}),
  };
};

/**
 * Get wrapper styles
 */
export const getTimePickerWrapperStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  variant: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' = 'default',
  focused: boolean = false,
  disabled: boolean = false,
  hasError: boolean = false
) => {
  const baseStyles = timePickerNativeStyles(theme).timePickerWrapper;
  const sizeStyles = getTimePickerSizeStyles(theme, size);
  const variantStyles = getTimePickerVariantStyles(theme, variant);
  const stateStyles = getTimePickerStateStyles(theme, focused, disabled, hasError);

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
export const getTimePickerClockContainerStyles = (theme: ThemeTokens) => {
  const styles = timePickerNativeStyles(theme);
  return styles.timePickerClockContainer;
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
