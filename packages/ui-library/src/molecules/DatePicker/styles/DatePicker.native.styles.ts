/**
 * DatePicker Native Styles
 *
 * React Native + Unistyles styles for DatePicker component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * DatePicker Native Styles
 *
 * Comprehensive styling system for date picker components
 * using React Native + Unistyles for native performance.
 */
export const datePickerNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base date picker container styles
   */
  datePickerContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
    position: 'relative',
  },

  /**
   * Date picker wrapper styles
   */
  datePickerWrapper: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'space-between' as any,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    minHeight: 44,
  },

  /**
   * Date picker input styles
   */
  datePickerInput: {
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
   * Date picker placeholder styles
   */
  datePickerPlaceholder: {
    color: theme.colors.textSecondary,
    fontStyle: 'italic' as any,
  },

  /**
   * Date picker icon container styles
   */
  datePickerIconContainer: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    marginLeft: theme.spacing.sm,
  },

  /**
   * Date picker icon styles
   */
  datePickerIcon: {
    width: 20,
    height: 20,
    color: theme.colors.textSecondary,
  },

  /**
   * Date picker clear button styles
   */
  datePickerClearButton: {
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
   * Date picker calendar overlay styles
   */
  datePickerOverlay: {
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
   * Date picker calendar container styles
   */
  datePickerCalendarContainer: {
    backgroundColor: theme.colors.surface,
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
   * Calendar header styles
   */
  calendarHeader: {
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
   * Calendar navigation styles
   */
  calendarNavigation: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    gap: theme.spacing.md,
  },

  /**
   * Calendar navigation button styles
   */
  calendarNavigationButton: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
  },

  /**
   * Calendar title styles
   */
  calendarTitle: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.bodyLarge.fontWeight,
    color: theme.colors.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Calendar week header styles
   */
  calendarWeekHeader: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    marginBottom: theme.spacing.sm,
  },

  /**
   * Calendar week day styles
   */
  calendarWeekDay: {
    flex: 1,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    color: theme.colors.textSecondary,
    textAlign: 'center' as any,
    paddingVertical: theme.spacing.xs,
  },

  /**
   * Calendar days grid styles
   */
  calendarDaysGrid: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: theme.spacing.xs,
  },

  /**
   * Calendar week row styles
   */
  calendarWeekRow: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    gap: theme.spacing.xs,
  },

  /**
   * Calendar day styles
   */
  calendarDay: {
    flex: 1,
    aspectRatio: 1,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    borderRadius: theme.radius.sm,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    color: theme.colors.textPrimary,
    backgroundColor: 'transparent',
  },

  /**
   * Calendar day selected styles
   */
  calendarDaySelected: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.textPrimary,
  },

  /**
   * Calendar day today styles
   */
  calendarDayToday: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    color: theme.colors.primary,
  },

  /**
   * Calendar day disabled styles
   */
  calendarDayDisabled: {
    color: theme.colors.textSecondary,
    opacity: 0.5,
  },

  /**
   * Calendar day range start styles
   */
  calendarDayRangeStart: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.textPrimary,
    borderTopLeftRadius: theme.radius.sm,
    borderBottomLeftRadius: theme.radius.sm,
  },

  /**
   * Calendar day range end styles
   */
  calendarDayRangeEnd: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.textPrimary,
    borderTopRightRadius: theme.radius.sm,
    borderBottomRightRadius: theme.radius.sm,
  },

  /**
   * Calendar day range middle styles
   */
  calendarDayRangeMiddle: {
    backgroundColor: theme.colors.primaryHover,
    color: theme.colors.textPrimary,
  },

  /**
   * Calendar footer styles
   */
  calendarFooter: {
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
   * Calendar today button styles
   */
  calendarTodayButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.primary,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
  },

  /**
   * Calendar close button styles
   */
  calendarCloseButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
  },

  /**
   * Size variants
   */
  datePickerXs: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    minHeight: 32,
    fontSize: theme.typography.caption.fontSize,
  },

  datePickerSm: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    minHeight: 36,
    fontSize: theme.typography.bodySmall.fontSize,
  },

  datePickerLg: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    minHeight: 52,
    fontSize: theme.typography.bodyLarge.fontSize,
  },

  datePickerXl: {
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.lg,
    minHeight: 60,
    fontSize: theme.typography.h4.fontSize,
  },

  /**
   * Variant styles
   */
  datePickerDefault: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  },

  datePickerPrimary: {
    backgroundColor: theme.colors.primaryHover,
    borderColor: theme.colors.primary,
  },

  datePickerSecondary: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  },

  datePickerOutline: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.border,
    borderWidth: 2,
  },

  datePickerGhost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderWidth: 0,
  },

  /**
   * State styles
   */
  datePickerFocused: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },

  datePickerDisabled: {
    backgroundColor: theme.colors.textSecondary,
    borderColor: theme.colors.textSecondary,
    opacity: 0.6,
  },

  datePickerError: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },

  /**
   * Loading state styles
   */
  datePickerLoading: {
    opacity: 0.6,
  },

  /**
   * Loading overlay styles
   */
  datePickerLoadingOverlay: {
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
  datePickerFocusIndicator: {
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
  datePickerSrOnly: {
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
   * Interactive date picker styles
   */
  datePickerInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered date picker styles
   */
  datePickerHovered: {
    opacity: 0.8,
  },

  /**
   * Error fallback styles
   */
  datePickerErrorFallback: {
    backgroundColor: theme.colors.error,
    color: theme.colors.textPrimary,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive date picker styling
 */

/**
 * Get size styles
 */
export const getDatePickerSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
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
export const getDatePickerVariantStyles = (theme: ThemeTokens, variant: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' = 'default') => {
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
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
      };
  }
};

/**
 * Get state styles
 */
export const getDatePickerStateStyles = (theme: ThemeTokens, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (focused) {
    styles.borderColor = theme.colors.primary;
    styles.borderWidth = 2;
  }

  if (disabled) {
    styles.backgroundColor = theme.colors.disabled;
    styles.borderColor = theme.colors.disabled;
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 2;
  }

  return styles;
};

/**
 * Get calendar day styles
 */
export const getCalendarDayStyles = (
  theme: ThemeTokens,
  date: Date,
  selectedDate: Date | [Date, Date] | null,
  today: Date,
  minDate?: Date,
  maxDate?: Date,
  disabledDates?: Date[]
) => {
  const styles = datePickerNativeStyles(theme);
  return {
    ...styles.calendarDay,
  };

  // Check if disabled
  const isDisabled = (minDate && date < minDate) ||
    (maxDate && date > maxDate) ||
    (disabledDates && disabledDates.some(d => d.toDateString() === date.toDateString()));

  if (isDisabled) {
    return {
      ...styles,
      ...styles.calendarDayDisabled,
    };
  }

  // Check if today
  if (date.toDateString() === today.toDateString()) {
    styles.borderRadius = theme.radius.sm;
    styles.borderWidth = 1;
    styles.borderColor = theme.colors.primary;
    styles.color = theme.colors.primary;
  }

  // Check if selected (single)
  if (selectedDate && !(selectedDate instanceof Array) && date.toDateString() === selectedDate.toDateString()) {
    return {
      ...styles,
      ...styles.calendarDaySelected,
    };
  }

  // Check if selected (range)
  if (selectedDate && selectedDate instanceof Array) {
    const [startDate, endDate] = selectedDate;

    if (startDate && date.toDateString() === startDate.toDateString()) {
      return {
        ...styles,
        ...styles.calendarDayRangeStart,
      };
    }

    if (endDate && date.toDateString() === endDate.toDateString()) {
      return {
        ...styles,
        ...styles.calendarDayRangeEnd,
      };
    }

    if (startDate && endDate && date > startDate && date < endDate) {
      return {
        ...styles,
        ...styles.calendarDayRangeMiddle,
      };
    }
  }

  return styles;
};

/**
 * Get container styles
 */
export const getDatePickerContainerStyles = (theme: ThemeTokens, disabled: boolean = false) => {
  const styles = datePickerNativeStyles(theme);
  return {
    ...styles.datePickerContainer,
    ...(disabled ? { opacity: 0.6 } : {}),
  };
};

/**
 * Get wrapper styles
 */
export const getDatePickerWrapperStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  variant: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' = 'default',
  focused: boolean = false,
  disabled: boolean = false,
  hasError: boolean = false
) => {
  const baseStyles = datePickerNativeStyles(theme).datePickerWrapper;
  const sizeStyles = getDatePickerSizeStyles(theme, size);
  const variantStyles = getDatePickerVariantStyles(theme, variant);
  const stateStyles = getDatePickerStateStyles(theme, focused, disabled, hasError);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...variantStyles,
    ...stateStyles,
  };
};

/**
 * Get calendar container styles
 */
export const getDatePickerCalendarContainerStyles = (theme: ThemeTokens) => {
  const styles = datePickerNativeStyles(theme);
  return styles.datePickerCalendarContainer;
};
