/**
 * Select Native Styles
 *
 * React Native + Unistyles styles for Select component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Select Native Styles
 *
 * Comprehensive styling system for select components
 * using React Native + Unistyles for native performance.
 */
export const selectNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base select container styles
   */
  selectContainer: {
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
  },

  /**
   * Select wrapper styles
   */
  selectWrapper: {
    position: 'relative' as any,
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'space-between' as any,
  },

  /**
   * Select input styles
   */
  selectInput: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    minHeight: 44,
    textAlign: 'left' as any,
  },

  /**
   * Select input xs size
   */
  selectInputXs: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    lineHeight: theme.typography.caption.lineHeight,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    minHeight: 32,
  },

  /**
   * Select input sm size
   */
  selectInputSm: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    minHeight: 36,
  },

  /**
   * Select input lg size
   */
  selectInputLg: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.bodyLarge.fontWeight,
    lineHeight: theme.typography.bodyLarge.lineHeight,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    minHeight: 52,
  },

  /**
   * Select input xl size
   */
  selectInputXl: {
    fontSize: theme.typography.h4.fontSize,
    fontWeight: theme.typography.h4.fontWeight,
    lineHeight: theme.typography.h4.lineHeight,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.lg,
    minHeight: 60,
  },

  /**
   * Select input focused state
   */
  selectInputFocused: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },

  /**
   * Select input disabled state
   */
  selectInputDisabled: {
    backgroundColor: theme.colors.disabled,
    borderColor: theme.colors.disabled,
    color: theme.colors.textSecondary,
    opacity: 0.6,
  },

  /**
   * Select input error state
   */
  selectInputError: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },

  /**
   * Select arrow styles
   */
  selectArrow: {
    position: 'absolute' as any,
    right: theme.spacing.md,
    top: '50%',
    transform: [{ translateY: -50 }],
    width: 0,
    height: 0,
    borderStyle: 'solid' as any,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 6,
    borderBottomWidth: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: theme.colors.textSecondary,
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Select arrow xs size
   */
  selectArrowXs: {
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 4,
  },

  /**
   * Select arrow sm size
   */
  selectArrowSm: {
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 5,
  },

  /**
   * Select arrow lg size
   */
  selectArrowLg: {
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 7,
  },

  /**
   * Select arrow xl size
   */
  selectArrowXl: {
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
  },

  /**
   * Select arrow disabled state
   */
  selectArrowDisabled: {
    borderTopColor: theme.colors.disabled,
    opacity: 0.6,
  },

  /**
   * Select arrow open state
   */
  selectArrowOpen: {
    transform: [{ translateY: -50 }, { rotate: '180deg' }],
  },

  /**
   * Select dropdown styles
   */
  selectDropdown: {
    position: 'absolute' as any,
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 8,
    zIndex: 1000,
    maxHeight: 200,
    opacity: 0,
    transform: [{ translateY: -10 }],
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Select dropdown open state
   */
  selectDropdownOpen: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },

  /**
   * Select option styles
   */
  selectOption: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.textPrimary,
    backgroundColor: 'transparent',
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Select option disabled state
   */
  selectOptionDisabled: {
    color: theme.colors.disabled,
    opacity: 0.6,
  },

  /**
   * Select option selected state
   */
  selectOptionSelected: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
  },

  /**
   * Select option hover state
   */
  selectOptionHover: {
    backgroundColor: theme.colors.backgroundHover,
  },

  /**
   * Select helper text styles
   */
  selectHelperText: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    textAlign: 'left' as any,
  },

  /**
   * Select helper text error state
   */
  selectHelperTextError: {
    color: theme.colors.error,
  },

  /**
   * Select loading state styles
   */
  selectLoading: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    minHeight: 44,
  },

  /**
   * Select loading placeholder styles
   */
  selectLoadingPlaceholder: {
    width: '100%',
    height: 44,
    backgroundColor: theme.colors.disabled,
    borderRadius: theme.radius.md,
  },

  /**
   * Select focus indicator styles
   */
  selectFocusIndicator: {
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
  selectSrOnly: {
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
   * Interactive select styles
   */
  selectInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered select styles
   */
  selectHovered: {
    opacity: 0.8,
  },

  /**
   * Error fallback styles
   */
  selectErrorFallback: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive select styling
 */

/**
 * Get size styles
 */
export const getSelectSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        fontSize: theme.typography.caption.fontSize,
        fontWeight: theme.typography.caption.fontWeight,
        lineHeight: theme.typography.caption.lineHeight,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.xs,
        minHeight: 32,
      };
    case 'sm':
      return {
        fontSize: theme.typography.bodySmall.fontSize,
        fontWeight: theme.typography.bodySmall.fontWeight,
        lineHeight: theme.typography.bodySmall.lineHeight,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.sm,
        minHeight: 36,
      };
    case 'lg':
      return {
        fontSize: theme.typography.bodyLarge.fontSize,
        fontWeight: theme.typography.bodyLarge.fontWeight,
        lineHeight: theme.typography.bodyLarge.lineHeight,
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        minHeight: 52,
      };
    case 'xl':
      return {
        fontSize: theme.typography.h4.fontSize,
        fontWeight: theme.typography.h4.fontWeight,
        lineHeight: theme.typography.h4.lineHeight,
        paddingHorizontal: theme.spacing.xl,
        paddingVertical: theme.spacing.lg,
        minHeight: 60,
      };
    default:
      return {
        fontSize: theme.typography.body.fontSize,
        fontWeight: theme.typography.body.fontWeight,
        lineHeight: theme.typography.body.lineHeight,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        minHeight: 44,
      };
  }
};

/**
 * Get arrow size styles
 */
export const getSelectArrowSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        borderLeftWidth: 4,
        borderRightWidth: 4,
        borderTopWidth: 4,
      };
    case 'sm':
      return {
        borderLeftWidth: 5,
        borderRightWidth: 5,
        borderTopWidth: 5,
      };
    case 'lg':
      return {
        borderLeftWidth: 7,
        borderRightWidth: 7,
        borderTopWidth: 7,
      };
    case 'xl':
      return {
        borderLeftWidth: 8,
        borderRightWidth: 8,
        borderTopWidth: 8,
      };
    default:
      return {
        borderLeftWidth: 6,
        borderRightWidth: 6,
        borderTopWidth: 6,
      };
  }
};

/**
 * Get input state styles
 */
export const getSelectInputStateStyles = (focused: boolean = false, disabled: boolean = false, hasError: boolean = false) => {
  const styles: any = {};

  if (focused) {
    styles.borderColor = theme.colors.primary;
    styles.borderWidth = 2;
  } else {
    styles.borderColor = theme.colors.border;
    styles.borderWidth = 1;
  }

  if (disabled) {
    styles.backgroundColor = theme.colors.disabled;
    styles.borderColor = theme.colors.disabled;
    styles.color = theme.colors.textSecondary;
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 2;
  }

  return styles;
};

/**
 * Get arrow state styles
 */
export const getSelectArrowStateStyles = (disabled: boolean = false, isOpen: boolean = false) => {
  const styles: any = {};

  if (disabled) {
    styles.borderTopColor = theme.colors.disabled;
    styles.opacity = 0.6;
  } else {
    styles.borderTopColor = theme.colors.textSecondary;
  }

  if (isOpen) {
    styles.transform = [{ translateY: -50 }, { rotate: '180deg' }];
  } else {
    styles.transform = [{ translateY: -50 }];
  }

  return styles;
};

/**
 * Get option state styles
 */
export const getSelectOptionStateStyles = (selected: boolean = false, disabled: boolean = false) => {
  const styles: any = {};

  if (disabled) {
    styles.color = theme.colors.disabled;
    styles.opacity = 0.6;
  } else if (selected) {
    styles.backgroundColor = theme.colors.primary;
    styles.color = theme.colors.white;
  } else {
    styles.backgroundColor = 'transparent';
    styles.color = theme.colors.textPrimary;
  }

  return styles;
};

/**
 * Get state styles
 */
export const getSelectStateStyles = (hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = theme.colors.primary;
  }

  if (disabled) {
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 2;
  }

  return styles;
};

/**
 * Get container styles
 */
export const getSelectContainerStyles = (disabled: boolean = false) => {
  return {
    ...selectNativeStyles.selectContainer,
    ...(disabled ? { opacity: 0.6 } : {}),
  };
};

/**
 * Get wrapper styles
 */
export const getSelectWrapperStyles = (disabled: boolean = false, hasError: boolean = false, focused: boolean = false) => {
  const baseStyles = selectNativeStyles.selectWrapper;
  const stateStyles = getSelectStateStyles(false, focused, disabled, hasError);

  return {
    ...baseStyles,
    ...stateStyles,
  };
};

/**
 * Get input styles
 */
export const getSelectInputStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', focused: boolean = false, disabled: boolean = false, hasError: boolean = false) => {
  const baseStyles = selectNativeStyles.selectInput;
  const sizeStyles = getSelectSizeStyles(size);
  const stateStyles = getSelectInputStateStyles(focused, disabled, hasError);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get arrow styles
 */
export const getSelectArrowStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', disabled: boolean = false, isOpen: boolean = false) => {
  const baseStyles = selectNativeStyles.selectArrow;
  const sizeStyles = getSelectArrowSizeStyles(size);
  const stateStyles = getSelectArrowStateStyles(disabled, isOpen);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get option styles
 */
export const getSelectOptionStyles = (selected: boolean = false, disabled: boolean = false) => {
  const baseStyles = selectNativeStyles.selectOption;
  const stateStyles = getSelectOptionStateStyles(selected, disabled);

  return {
    ...baseStyles,
    ...stateStyles,
  };
};

/**
 * Get helper text styles
 */
export const getSelectHelperTextStyles = (hasError: boolean = false) => {
  const baseStyles = selectNativeStyles.selectHelperText;
  const stateStyles = hasError ? { color: theme.colors.error } : {};

  return {
    ...baseStyles,
    ...stateStyles,
  };
};
