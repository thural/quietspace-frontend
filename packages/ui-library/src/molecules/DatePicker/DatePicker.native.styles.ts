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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * DatePicker Native Styles
 *
 * Comprehensive styling system for date picker components
 * using React Native + Unistyles for native performance.
 */
export const datePickerNativeStyles = StyleSheet.create({
  /**
   * Base date picker container styles
   */
  datePickerContainer: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
    width: '100%',
    position: 'relative' as any,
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
    borderColor: ColorTokens.border,
    borderRadius: RadiusTokens.md,
    backgroundColor: ColorTokens.surface,
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    minHeight: 44,
  },

  /**
   * Date picker input styles
   */
  datePickerInput: {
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
   * Date picker placeholder styles
   */
  datePickerPlaceholder: {
    color: ColorTokens.textSecondary,
    fontStyle: 'italic' as any,
  },

  /**
   * Date picker icon container styles
   */
  datePickerIconContainer: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    marginLeft: SpacingTokens.sm,
  },

  /**
   * Date picker icon styles
   */
  datePickerIcon: {
    width: 20,
    height: 20,
    color: ColorTokens.textSecondary,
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
    backgroundColor: ColorTokens.surface,
    marginLeft: SpacingTokens.sm,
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
    backgroundColor: ColorTokens.surface,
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
   * Calendar header styles
   */
  calendarHeader: {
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
   * Calendar navigation styles
   */
  calendarNavigation: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    gap: SpacingTokens.md,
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
    backgroundColor: ColorTokens.surface,
  },

  /**
   * Calendar title styles
   */
  calendarTitle: {
    fontSize: TypographyTokens.bodyLarge.fontSize,
    fontWeight: TypographyTokens.bodyLarge.fontWeight,
    color: ColorTokens.textPrimary,
    textAlign: 'center' as any,
  },

  /**
   * Calendar week header styles
   */
  calendarWeekHeader: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    marginBottom: SpacingTokens.sm,
  },

  /**
   * Calendar week day styles
   */
  calendarWeekDay: {
    flex: 1,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    color: ColorTokens.textSecondary,
    textAlign: 'center' as any,
    paddingVertical: SpacingTokens.xs,
  },

  /**
   * Calendar days grid styles
   */
  calendarDaysGrid: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    gap: SpacingTokens.xs,
  },

  /**
   * Calendar week row styles
   */
  calendarWeekRow: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    gap: SpacingTokens.xs,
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
    borderRadius: RadiusTokens.sm,
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    color: ColorTokens.textPrimary,
    backgroundColor: 'transparent',
  },

  /**
   * Calendar day selected styles
   */
  calendarDaySelected: {
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.textPrimary,
  },

  /**
   * Calendar day today styles
   */
  calendarDayToday: {
    borderWidth: 1,
    borderColor: ColorTokens.primary,
    color: ColorTokens.primary,
  },

  /**
   * Calendar day disabled styles
   */
  calendarDayDisabled: {
    color: ColorTokens.textSecondary,
    opacity: 0.5,
  },

  /**
   * Calendar day range start styles
   */
  calendarDayRangeStart: {
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.textPrimary,
    borderTopLeftRadius: RadiusTokens.sm,
    borderBottomLeftRadius: RadiusTokens.sm,
  },

  /**
   * Calendar day range end styles
   */
  calendarDayRangeEnd: {
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.textPrimary,
    borderTopRightRadius: RadiusTokens.sm,
    borderBottomRightRadius: RadiusTokens.sm,
  },

  /**
   * Calendar day range middle styles
   */
  calendarDayRangeMiddle: {
    backgroundColor: ColorTokens.primaryHover,
    color: ColorTokens.textPrimary,
  },

  /**
   * Calendar footer styles
   */
  calendarFooter: {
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
   * Calendar today button styles
   */
  calendarTodayButton: {
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.textPrimary,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
  },

  /**
   * Calendar close button styles
   */
  calendarCloseButton: {
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.surface,
    color: ColorTokens.textPrimary,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
  },

  /**
   * Size variants
   */
  datePickerXs: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.xs,
    minHeight: 32,
    fontSize: TypographyTokens.caption.fontSize,
  },

  datePickerSm: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.sm,
    minHeight: 36,
    fontSize: TypographyTokens.bodySmall.fontSize,
  },

  datePickerLg: {
    paddingHorizontal: SpacingTokens.lg,
    paddingVertical: SpacingTokens.md,
    minHeight: 52,
    fontSize: TypographyTokens.bodyLarge.fontSize,
  },

  datePickerXl: {
    paddingHorizontal: SpacingTokens.xl,
    paddingVertical: SpacingTokens.lg,
    minHeight: 60,
    fontSize: TypographyTokens.h4.fontSize,
  },

  /**
   * Variant styles
   */
  datePickerDefault: {
    backgroundColor: ColorTokens.surface,
    borderColor: ColorTokens.border,
  },

  datePickerPrimary: {
    backgroundColor: ColorTokens.primaryHover,
    borderColor: ColorTokens.primary,
  },

  datePickerSecondary: {
    backgroundColor: ColorTokens.surface,
    borderColor: ColorTokens.border,
  },

  datePickerOutline: {
    backgroundColor: 'transparent',
    borderColor: ColorTokens.border,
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
    borderColor: ColorTokens.primary,
    borderWidth: 2,
  },

  datePickerDisabled: {
    backgroundColor: ColorTokens.textSecondary,
    borderColor: ColorTokens.textSecondary,
    opacity: 0.6,
  },

  datePickerError: {
    borderColor: ColorTokens.error,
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
    borderRadius: RadiusTokens.md,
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
    borderColor: ColorTokens.primary,
    borderRadius: RadiusTokens.md,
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
    backgroundColor: ColorTokens.error,
    color: ColorTokens.textPrimary,
    padding: SpacingTokens.md,
    borderRadius: RadiusTokens.md,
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
export const getDatePickerSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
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
export const getDatePickerVariantStyles = (variant: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' = 'default') => {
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
        backgroundColor: ColorTokens.surface,
        borderColor: ColorTokens.border,
      };
  }
};

/**
 * Get state styles
 */
export const getDatePickerStateStyles = (focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (focused) {
    styles.borderColor = ColorTokens.primary;
    styles.borderWidth = 2;
  }

  if (disabled) {
    styles.backgroundColor = ColorTokens.disabled;
    styles.borderColor = ColorTokens.disabled;
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = ColorTokens.error;
    styles.borderWidth = 2;
  }

  return styles;
};

/**
 * Get calendar day styles
 */
export const getCalendarDayStyles = (
  date: Date,
  selectedDate: Date | [Date, Date] | null,
  today: Date,
  minDate?: Date,
  maxDate?: Date,
  disabledDates?: Date[]
) => {
  const styles: any = {
    ...datePickerNativeStyles.calendarDay,
  };

  // Check if disabled
  const isDisabled = (minDate && date < minDate) ||
    (maxDate && date > maxDate) ||
    (disabledDates && disabledDates.some(d => d.toDateString() === date.toDateString()));

  if (isDisabled) {
    return {
      ...styles,
      ...datePickerNativeStyles.calendarDayDisabled,
    };
  }

  // Check if today
  if (date.toDateString() === today.toDateString()) {
    styles.borderRadius = RadiusTokens.sm;
    styles.borderWidth = 1;
    styles.borderColor = ColorTokens.primary;
    styles.color = ColorTokens.primary;
  }

  // Check if selected (single)
  if (selectedDate && !(selectedDate instanceof Array) && date.toDateString() === selectedDate.toDateString()) {
    return {
      ...styles,
      ...datePickerNativeStyles.calendarDaySelected,
    };
  }

  // Check if selected (range)
  if (selectedDate && selectedDate instanceof Array) {
    const [startDate, endDate] = selectedDate;

    if (startDate && date.toDateString() === startDate.toDateString()) {
      return {
        ...styles,
        ...datePickerNativeStyles.calendarDayRangeStart,
      };
    }

    if (endDate && date.toDateString() === endDate.toDateString()) {
      return {
        ...styles,
        ...datePickerNativeStyles.calendarDayRangeEnd,
      };
    }

    if (startDate && endDate && date > startDate && date < endDate) {
      return {
        ...styles,
        ...datePickerNativeStyles.calendarDayRangeMiddle,
      };
    }
  }

  return styles;
};

/**
 * Get container styles
 */
export const getDatePickerContainerStyles = (disabled: boolean = false) => {
  return {
    ...datePickerNativeStyles.datePickerContainer,
    ...(disabled ? { opacity: 0.6 } : {}),
  };
};

/**
 * Get wrapper styles
 */
export const getDatePickerWrapperStyles = (
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  variant: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' = 'default',
  focused: boolean = false,
  disabled: boolean = false,
  hasError: boolean = false
) => {
  const baseStyles = datePickerNativeStyles.datePickerWrapper;
  const sizeStyles = getDatePickerSizeStyles(size);
  const variantStyles = getDatePickerVariantStyles(variant);
  const stateStyles = getDatePickerStateStyles(focused, disabled, hasError);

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
export const getDatePickerCalendarContainerStyles = () => {
  return datePickerNativeStyles.datePickerCalendarContainer;
};
