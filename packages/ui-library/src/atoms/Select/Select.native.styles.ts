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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Select Native Styles
 *
 * Comprehensive styling system for select components
 * using React Native + Unistyles for native performance.
 */
export const selectNativeStyles = StyleSheet.create({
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
    borderColor: ColorTokens.border,
    borderRadius: RadiusTokens.md,
    backgroundColor: ColorTokens.background,
    color: ColorTokens.textPrimary,
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    lineHeight: TypographyTokens.body.lineHeight,
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    minHeight: 44,
    textAlign: 'left' as any,
  },

  /**
   * Select input xs size
   */
  selectInputXs: {
    fontSize: TypographyTokens.caption.fontSize,
    fontWeight: TypographyTokens.caption.fontWeight,
    lineHeight: TypographyTokens.caption.lineHeight,
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.xs,
    minHeight: 32,
  },

  /**
   * Select input sm size
   */
  selectInputSm: {
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.sm,
    minHeight: 36,
  },

  /**
   * Select input lg size
   */
  selectInputLg: {
    fontSize: TypographyTokens.bodyLarge.fontSize,
    fontWeight: TypographyTokens.bodyLarge.fontWeight,
    lineHeight: TypographyTokens.bodyLarge.lineHeight,
    paddingHorizontal: SpacingTokens.lg,
    paddingVertical: SpacingTokens.md,
    minHeight: 52,
  },

  /**
   * Select input xl size
   */
  selectInputXl: {
    fontSize: TypographyTokens.h4.fontSize,
    fontWeight: TypographyTokens.h4.fontWeight,
    lineHeight: TypographyTokens.h4.lineHeight,
    paddingHorizontal: SpacingTokens.xl,
    paddingVertical: SpacingTokens.lg,
    minHeight: 60,
  },

  /**
   * Select input focused state
   */
  selectInputFocused: {
    borderColor: ColorTokens.primary,
    borderWidth: 2,
  },

  /**
   * Select input disabled state
   */
  selectInputDisabled: {
    backgroundColor: ColorTokens.disabled,
    borderColor: ColorTokens.disabled,
    color: ColorTokens.textSecondary,
    opacity: 0.6,
  },

  /**
   * Select input error state
   */
  selectInputError: {
    borderColor: ColorTokens.error,
    borderWidth: 2,
  },

  /**
   * Select arrow styles
   */
  selectArrow: {
    position: 'absolute' as any,
    right: SpacingTokens.md,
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
    borderTopColor: ColorTokens.textSecondary,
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
    borderTopColor: ColorTokens.disabled,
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
    backgroundColor: ColorTokens.background,
    borderWidth: 1,
    borderColor: ColorTokens.border,
    borderRadius: RadiusTokens.md,
    shadowColor: ColorTokens.shadow,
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
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    lineHeight: TypographyTokens.body.lineHeight,
    color: ColorTokens.textPrimary,
    backgroundColor: 'transparent',
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Select option disabled state
   */
  selectOptionDisabled: {
    color: ColorTokens.disabled,
    opacity: 0.6,
  },

  /**
   * Select option selected state
   */
  selectOptionSelected: {
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.white,
  },

  /**
   * Select option hover state
   */
  selectOptionHover: {
    backgroundColor: ColorTokens.backgroundHover,
  },

  /**
   * Select helper text styles
   */
  selectHelperText: {
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    color: ColorTokens.textSecondary,
    marginTop: SpacingTokens.xs,
    textAlign: 'left' as any,
  },

  /**
   * Select helper text error state
   */
  selectHelperTextError: {
    color: ColorTokens.error,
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
    backgroundColor: ColorTokens.disabled,
    borderRadius: RadiusTokens.md,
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
    borderColor: ColorTokens.primary,
    borderRadius: RadiusTokens.md,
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
    backgroundColor: ColorTokens.error,
    color: ColorTokens.white,
    padding: SpacingTokens.sm,
    borderRadius: RadiusTokens.md,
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
        fontSize: TypographyTokens.caption.fontSize,
        fontWeight: TypographyTokens.caption.fontWeight,
        lineHeight: TypographyTokens.caption.lineHeight,
        paddingHorizontal: SpacingTokens.sm,
        paddingVertical: SpacingTokens.xs,
        minHeight: 32,
      };
    case 'sm':
      return {
        fontSize: TypographyTokens.bodySmall.fontSize,
        fontWeight: TypographyTokens.bodySmall.fontWeight,
        lineHeight: TypographyTokens.bodySmall.lineHeight,
        paddingHorizontal: SpacingTokens.sm,
        paddingVertical: SpacingTokens.sm,
        minHeight: 36,
      };
    case 'lg':
      return {
        fontSize: TypographyTokens.bodyLarge.fontSize,
        fontWeight: TypographyTokens.bodyLarge.fontWeight,
        lineHeight: TypographyTokens.bodyLarge.lineHeight,
        paddingHorizontal: SpacingTokens.lg,
        paddingVertical: SpacingTokens.md,
        minHeight: 52,
      };
    case 'xl':
      return {
        fontSize: TypographyTokens.h4.fontSize,
        fontWeight: TypographyTokens.h4.fontWeight,
        lineHeight: TypographyTokens.h4.lineHeight,
        paddingHorizontal: SpacingTokens.xl,
        paddingVertical: SpacingTokens.lg,
        minHeight: 60,
      };
    default:
      return {
        fontSize: TypographyTokens.body.fontSize,
        fontWeight: TypographyTokens.body.fontWeight,
        lineHeight: TypographyTokens.body.lineHeight,
        paddingHorizontal: SpacingTokens.md,
        paddingVertical: SpacingTokens.sm,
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
    styles.borderColor = ColorTokens.primary;
    styles.borderWidth = 2;
  } else {
    styles.borderColor = ColorTokens.border;
    styles.borderWidth = 1;
  }

  if (disabled) {
    styles.backgroundColor = ColorTokens.disabled;
    styles.borderColor = ColorTokens.disabled;
    styles.color = ColorTokens.textSecondary;
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = ColorTokens.error;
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
    styles.borderTopColor = ColorTokens.disabled;
    styles.opacity = 0.6;
  } else {
    styles.borderTopColor = ColorTokens.textSecondary;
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
    styles.color = ColorTokens.disabled;
    styles.opacity = 0.6;
  } else if (selected) {
    styles.backgroundColor = ColorTokens.primary;
    styles.color = ColorTokens.white;
  } else {
    styles.backgroundColor = 'transparent';
    styles.color = ColorTokens.textPrimary;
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
    styles.borderColor = ColorTokens.primary;
  }

  if (disabled) {
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = ColorTokens.error;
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
  const stateStyles = hasError ? { color: ColorTokens.error } : {};

  return {
    ...baseStyles,
    ...stateStyles,
  };
};
