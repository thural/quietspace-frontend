/**
 * CheckBox Native Styles
 *
 * React Native + Unistyles styles for CheckBox component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * CheckBox Native Styles
 *
 * Comprehensive styling system for checkbox components
 * using React Native + Unistyles for native performance.
 */
export const checkBoxNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base checkbox container styles
   */
  checkBoxContainer: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
  },

  /**
   * Checkbox wrapper styles
   */
  checkBoxWrapper: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'flex-start' as any,
  },

  /**
   * Hidden checkbox input styles
   */
  checkBoxInput: {
    opacity: 0,
    width: 0,
    height: 0,
    position: 'absolute' as any,
  },

  /**
   * Checkbox visual container styles
   */
  checkBoxVisual: {
    position: 'relative' as any,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Checkbox visual xs size
   */
  checkBoxVisualXs: {
    width: 16,
    height: 16,
  },

  /**
   * Checkbox visual sm size
   */
  checkBoxVisualSm: {
    width: 20,
    height: 20,
  },

  /**
   * Checkbox visual md size
   */
  checkBoxVisualMd: {
    width: 24,
    height: 24,
  },

  /**
   * Checkbox visual lg size
   */
  checkBoxVisualLg: {
    width: 28,
    height: 28,
  },

  /**
   * Checkbox visual xl size
   */
  checkBoxVisualXl: {
    width: 32,
    height: 32,
  },

  /**
   * Checkbox visual checked state
   */
  checkBoxVisualChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  /**
   * Checkbox visual disabled state
   */
  checkBoxVisualDisabled: {
    backgroundColor: theme.colors.disabled,
    borderColor: theme.colors.disabled,
    opacity: 0.6,
  },

  /**
   * Checkbox visual error state
   */
  checkBoxVisualError: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },

  /**
   * Checkbox visual focused state
   */
  checkBoxVisualFocused: {
    borderColor: theme.colors.primary,
    borderWidth: 3,
  },

  /**
   * Checkbox wrapper disabled state
   */
  checkBoxWrapperDisabled: {
    opacity: 0.6,
  },

  /**
   * Checkbox checkmark styles
   */
  checkBoxCheckmark: {
    position: 'absolute' as any,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    opacity: 0,
    transform: [{ scale: 0 }],
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Checkbox checkmark xs size
   */
  checkBoxCheckmarkXs: {
    width: 8,
    height: 8,
  },

  /**
   * Checkbox checkmark sm size
   */
  checkBoxCheckmarkSm: {
    width: 10,
    height: 10,
  },

  /**
   * Checkbox checkmark md size
   */
  checkBoxCheckmarkMd: {
    width: 12,
    height: 12,
  },

  /**
   * Checkbox checkmark lg size
   */
  checkBoxCheckmarkLg: {
    width: 14,
    height: 14,
  },

  /**
   * Checkbox checkmark xl size
   */
  checkBoxCheckmarkXl: {
    width: 16,
    height: 16,
  },

  /**
   * Checkbox checkmark visible state
   */
  checkBoxCheckmarkVisible: {
    opacity: 1,
    transform: [{ scale: 1 }],
  },

  /**
   * Checkbox label styles
   */
  checkBoxLabel: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    marginLeft: theme.spacing.sm,
    textAlign: 'left' as any,
  },

  /**
   * Checkbox label xs size
   */
  checkBoxLabelXs: {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightNormal,
  },

  /**
   * Checkbox label sm size
   */
  checkBoxLabelSm: {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightNormal,
    lineHeight: theme.typography.lineHeightNormal,
  },

  /**
   * Checkbox label lg size
   */
  checkBoxLabelLg: {
    fontSize: theme.typography.fontSizeLg,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
  },

  /**
   * Checkbox label xl size
   */
  checkBoxLabelXl: {
    fontSize: theme.typography.fontSize2xl,
    fontWeight: theme.typography.fontWeightSemibold,
    lineHeight: theme.typography.lineHeightTight,
  },

  /**
   * Checkbox error message styles
 */
  checkBoxErrorFallback: {
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive checkbox styling
 */

/**
 * Get size styles
 */
export const getCheckBoxSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        width: 16,
        height: 16,
      };
    case 'sm':
      return {
        width: 20,
        height: 20,
      };
    case 'lg':
      return {
        width: 28,
        height: 28,
      };
    case 'xl':
      return {
        width: 32,
        height: 32,
      };
    default:
      return {
        width: 24,
        height: 24,
      };
  }
};

/**
 * Get checkmark state styles
 */
export const getCheckBoxCheckmarkStateStyles = (theme: ThemeTokens, checked: boolean = false) => {
  if (checked) {
    return {
      opacity: 1,
      transform: [{ scale: 1 }],
    };
  }

  return {
    opacity: 0,
    transform: [{ scale: 0 }],
  };
};

/**
 * Get state styles
 */
export const getCheckBoxStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 3;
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
export const getCheckBoxContainerStyles = (theme: ThemeTokens, disabled: boolean = false) => {
  const styles = checkBoxNativeStyles(theme);
  return {
    ...styles.checkBoxContainer,
    ...(disabled ? styles.checkBoxWrapperDisabled : {}),
  };
};

/**
 * Get wrapper styles
 */
export const getCheckBoxWrapperStyles = (theme: ThemeTokens, disabled: boolean = false, hasError: boolean = false, isFocused: boolean = false) => {
  const styles = checkBoxNativeStyles(theme);
  const baseStyles = styles.checkBoxWrapper;
  const stateStyles = getCheckBoxStateStyles(theme, false, isFocused, disabled, hasError);

  return {
    ...baseStyles,
    ...stateStyles,
  };
};

/**
 * Get visual styles
 */
export const getCheckBoxVisualStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', checked: boolean = false, disabled: boolean = false, hasError: boolean = false, isFocused: boolean = false) => {
  const styles = checkBoxNativeStyles(theme);
  const baseStyles = styles.checkBoxVisual;
  const sizeStyles = getCheckBoxSizeStyles(theme, size);
  const stateStyles = getCheckBoxVisualStateStyles(theme, checked, disabled, hasError, isFocused);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get checkmark styles
 */
export const getCheckBoxCheckmarkStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', checked: boolean = false) => {
  const styles = checkBoxNativeStyles(theme);
  const baseStyles = styles.checkBoxCheckmark;
  const sizeStyles = getCheckBoxCheckmarkSizeStyles(theme, size);
  const stateStyles = getCheckBoxCheckmarkStateStyles(theme, checked);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get label styles
 */
export const getCheckBoxLabelStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', disabled: boolean = false) => {
  const styles = checkBoxNativeStyles(theme);
  const baseStyles = styles.checkBoxLabel;
  const sizeStyles = getCheckBoxLabelSizeStyles(theme, size);
  const stateStyles = disabled ? { opacity: 0.6 } : {};

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get label size styles
 */
export const getCheckBoxLabelSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        fontSize: theme.typography.fontSizeSm,
        fontWeight: theme.typography.fontWeightNormal,
        lineHeight: theme.typography.lineHeightNormal,
      };
    case 'sm':
      return {
        fontSize: theme.typography.fontSizeSm,
        fontWeight: theme.typography.fontWeightNormal,
        lineHeight: theme.typography.lineHeightNormal,
      };
    case 'lg':
      return {
        fontSize: theme.typography.fontSizeLg,
        fontWeight: theme.typography.fontWeightMedium,
        lineHeight: theme.typography.lineHeightNormal,
      };
    case 'xl':
      return {
        fontSize: theme.typography.fontSize2xl,
        fontWeight: theme.typography.fontWeightSemibold,
        lineHeight: theme.typography.lineHeightTight,
      };
    default:
      return {
        fontSize: theme.typography.fontSizeMd,
        fontWeight: theme.typography.fontWeightMedium,
        lineHeight: theme.typography.lineHeightNormal,
      };
  }
};

/**
 * Get checkmark size styles
 */
export const getCheckBoxCheckmarkSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        width: 8,
        height: 8,
      };
    case 'sm':
      return {
        width: 10,
        height: 10,
      };
    case 'lg':
      return {
        width: 14,
        height: 14,
      };
    case 'xl':
      return {
        width: 16,
        height: 16,
      };
    default:
      return {
        width: 12,
        height: 12,
      };
  }
};

/**
 * Get visual state styles
 */
export const getCheckBoxVisualStateStyles = (theme: ThemeTokens, checked: boolean = false, disabled: boolean = false, hasError: boolean = false, isFocused: boolean = false) => {
  const styles: any = {};

  if (checked) {
    styles.backgroundColor = theme.colors.primary;
    styles.borderColor = theme.colors.primary;
  } else {
    styles.backgroundColor = theme.colors.background;
    styles.borderColor = theme.colors.border;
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

  if (isFocused) {
    styles.borderColor = theme.colors.primary;
    styles.borderWidth = 3;
  }

  return styles;
};
