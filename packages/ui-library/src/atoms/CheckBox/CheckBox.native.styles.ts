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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * CheckBox Native Styles
 *
 * Comprehensive styling system for checkbox components
 * using React Native + Unistyles for native performance.
 */
export const checkBoxNativeStyles = StyleSheet.create({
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
    borderColor: ColorTokens.border,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.background,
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
    backgroundColor: ColorTokens.primary,
    borderColor: ColorTokens.primary,
  },

  /**
   * Checkbox visual disabled state
   */
  checkBoxVisualDisabled: {
    backgroundColor: ColorTokens.disabled,
    borderColor: ColorTokens.disabled,
    opacity: 0.6,
  },

  /**
   * Checkbox visual error state
   */
  checkBoxVisualError: {
    borderColor: ColorTokens.error,
    borderWidth: 2,
  },

  /**
   * Checkbox visual focused state
   */
  checkBoxVisualFocused: {
    borderColor: ColorTokens.primary,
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
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    lineHeight: TypographyTokens.body.lineHeight,
    color: ColorTokens.textPrimary,
    marginLeft: SpacingTokens.sm,
    textAlign: 'left' as any,
  },

  /**
   * Checkbox label xs size
   */
  checkBoxLabelXs: {
    fontSize: TypographyTokens.caption.fontSize,
    fontWeight: TypographyTokens.caption.fontWeight,
    lineHeight: TypographyTokens.caption.lineHeight,
  },

  /**
   * Checkbox label sm size
   */
  checkBoxLabelSm: {
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
  },

  /**
   * Checkbox label lg size
   */
  checkBoxLabelLg: {
    fontSize: TypographyTokens.bodyLarge.fontSize,
    fontWeight: TypographyTokens.bodyLarge.fontWeight,
    lineHeight: TypographyTokens.bodyLarge.lineHeight,
  },

  /**
   * Checkbox label xl size
   */
  checkBoxLabelXl: {
    fontSize: TypographyTokens.h4.fontSize,
    fontWeight: TypographyTokens.h4.fontWeight,
    lineHeight: TypographyTokens.h4.lineHeight,
  },

  /**
   * Checkbox error message styles
   */
  checkBoxError: {
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    color: ColorTokens.error,
    marginTop: SpacingTokens.xs,
    textAlign: 'left' as any,
  },

  /**
   * Checkbox loading state styles
   */
  checkBoxLoading: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Checkbox loading placeholder styles
   */
  checkBoxLoadingPlaceholder: {
    width: 24,
    height: 24,
    backgroundColor: ColorTokens.disabled,
    borderRadius: RadiusTokens.sm,
  },

  /**
   * Checkbox focus indicator styles
   */
  checkBoxFocusIndicator: {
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
  checkBoxSrOnly: {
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
   * Interactive checkbox styles
   */
  checkBoxInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered checkbox styles
   */
  checkBoxHovered: {
    opacity: 0.8,
  },

  /**
   * Error fallback styles
   */
  checkBoxErrorFallback: {
    backgroundColor: ColorTokens.error,
    color: ColorTokens.white,
    padding: SpacingTokens.sm,
    borderRadius: RadiusTokens.md,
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
export const getCheckBoxSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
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
 * Get label size styles
 */
export const getCheckBoxLabelSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        fontSize: TypographyTokens.caption.fontSize,
        fontWeight: TypographyTokens.caption.fontWeight,
        lineHeight: TypographyTokens.caption.lineHeight,
      };
    case 'sm':
      return {
        fontSize: TypographyTokens.bodySmall.fontSize,
        fontWeight: TypographyTokens.bodySmall.fontWeight,
        lineHeight: TypographyTokens.bodySmall.lineHeight,
      };
    case 'lg':
      return {
        fontSize: TypographyTokens.bodyLarge.fontSize,
        fontWeight: TypographyTokens.bodyLarge.fontWeight,
        lineHeight: TypographyTokens.bodyLarge.lineHeight,
      };
    case 'xl':
      return {
        fontSize: TypographyTokens.h4.fontSize,
        fontWeight: TypographyTokens.h4.fontWeight,
        lineHeight: TypographyTokens.h4.lineHeight,
      };
    default:
      return {
        fontSize: TypographyTokens.body.fontSize,
        fontWeight: TypographyTokens.body.fontWeight,
        lineHeight: TypographyTokens.body.lineHeight,
      };
  }
};

/**
 * Get checkmark size styles
 */
export const getCheckBoxCheckmarkSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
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
export const getCheckBoxVisualStateStyles = (checked: boolean = false, disabled: boolean = false, hasError: boolean = false, isFocused: boolean = false) => {
  const styles: any = {};

  if (checked) {
    styles.backgroundColor = ColorTokens.primary;
    styles.borderColor = ColorTokens.primary;
  } else {
    styles.backgroundColor = ColorTokens.background;
    styles.borderColor = ColorTokens.border;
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

  if (isFocused) {
    styles.borderColor = ColorTokens.primary;
    styles.borderWidth = 3;
  }

  return styles;
};

/**
 * Get checkmark state styles
 */
export const getCheckBoxCheckmarkStateStyles = (checked: boolean = false) => {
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
export const getCheckBoxStateStyles = (hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 3;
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
export const getCheckBoxContainerStyles = (disabled: boolean = false) => {
  return {
    ...checkBoxNativeStyles.checkBoxContainer,
    ...(disabled ? checkBoxNativeStyles.checkBoxWrapperDisabled : {}),
  };
};

/**
 * Get wrapper styles
 */
export const getCheckBoxWrapperStyles = (disabled: boolean = false, hasError: boolean = false, isFocused: boolean = false) => {
  const baseStyles = checkBoxNativeStyles.checkBoxWrapper;
  const stateStyles = getCheckBoxStateStyles(false, isFocused, disabled, hasError);

  return {
    ...baseStyles,
    ...stateStyles,
  };
};

/**
 * Get visual styles
 */
export const getCheckBoxVisualStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', checked: boolean = false, disabled: boolean = false, hasError: boolean = false, isFocused: boolean = false) => {
  const baseStyles = checkBoxNativeStyles.checkBoxVisual;
  const sizeStyles = getCheckBoxSizeStyles(size);
  const stateStyles = getCheckBoxVisualStateStyles(checked, disabled, hasError, isFocused);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get checkmark styles
 */
export const getCheckBoxCheckmarkStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', checked: boolean = false) => {
  const baseStyles = checkBoxNativeStyles.checkBoxCheckmark;
  const sizeStyles = getCheckBoxCheckmarkSizeStyles(size);
  const stateStyles = getCheckBoxCheckmarkStateStyles(checked);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get label styles
 */
export const getCheckBoxLabelStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', disabled: boolean = false) => {
  const baseStyles = checkBoxNativeStyles.checkBoxLabel;
  const sizeStyles = getCheckBoxLabelSizeStyles(size);
  const stateStyles = disabled ? { opacity: 0.6 } : {};

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};
