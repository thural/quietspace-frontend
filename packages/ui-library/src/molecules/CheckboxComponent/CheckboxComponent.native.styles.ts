/**
 * Checkbox Native Styles
 *
 * React Native + Unistyles styles for Checkbox component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../../quiet-space/core-theming/src/public/tokens';

/**
 * Checkbox Native Styles
 *
 * Comprehensive styling system for checkbox components
 * using React Native + Unistyles for native performance.
 */
export const checkboxNativeStyles = StyleSheet.create({
  /**
   * Base checkbox container styles
   */
  checkboxContainer: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
    width: '100%',
    position: 'relative' as any,
  },

  /**
   * Checkbox wrapper styles
   */
  checkboxWrapper: {
    position: 'relative' as any,
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'flex-start' as any,
    paddingVertical: SpacingTokens.xs,
  },

  /**
   * Checkbox input styles
   */
  checkboxInput: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: ColorTokens.border.light,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.neutral[100],
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Checkbox input checked styles
   */
  checkboxInputChecked: {
    backgroundColor: ColorTokens.brand[500],
    borderColor: ColorTokens.brand[500],
  },

  /**
   * Checkbox input focused styles
   */
  checkboxInputFocused: {
    borderColor: ColorTokens.brand[500],
    borderWidth: 2,
  },

  /**
   * Checkbox input disabled styles
   */
  checkboxInputDisabled: {
    backgroundColor: ColorTokens.neutral[500],
    borderColor: ColorTokens.neutral[500],
    opacity: 0.6,
  },

  /**
   * Checkbox input error styles
   */
  checkboxInputError: {
    borderColor: ColorTokens.semantic.error,
    borderWidth: 2,
  },

  /**
   * Checkbox checkmark styles
   */
  checkboxCheckmark: {
    color: ColorTokens.text.primary,
    fontSize: 12,
    fontWeight: TypographyTokens.fontWeight.bold,
    lineHeight: 12,
  },

  /**
   * Checkbox label styles
   */
  checkboxLabel: {
    fontSize: TypographyTokens.fontSize.md,
    fontWeight: TypographyTokens.fontWeight.bold,
    lineHeight: TypographyTokens.lineHeight.normal,
    color: ColorTokens.text.primary,
    marginLeft: SpacingTokens.sm,
    flex: 1,
  },

  /**
   * Checkbox label disabled styles
   */
  checkboxLabelDisabled: {
    color: ColorTokens.neutral[500],
    opacity: 0.6,
  },

  /**
   * Checkbox label focused styles
   */
  checkboxLabelFocused: {
    color: ColorTokens.brand[500],
  },

  /**
   * Checkbox label error styles
   */
  checkboxLabelError: {
    color: ColorTokens.semantic.error,
  },

  /**
   * Size variants
   */
  checkboxXs: {
    paddingHorizontal: SpacingTokens.xs,
    paddingVertical: SpacingTokens.xs,
  },

  checkboxSm: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.sm,
  },

  checkboxMd: {
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
  },

  checkboxLg: {
    paddingHorizontal: SpacingTokens.lg,
    paddingVertical: SpacingTokens.md,
  },

  checkboxXl: {
    paddingHorizontal: SpacingTokens.xl,
    paddingVertical: SpacingTokens.lg,
  },

  /**
   * Input size variants
   */
  checkboxInputXs: {
    width: 16,
    height: 16,
  },

  checkboxInputSm: {
    width: 18,
    height: 18,
  },

  checkboxInputMd: {
    width: 20,
    height: 20,
  },

  checkboxInputLg: {
    width: 24,
    height: 24,
  },

  checkboxInputXl: {
    width: 28,
    height: 28,
  },

  /**
   * Checkmark size variants
   */
  checkboxCheckmarkXs: {
    fontSize: 10,
    lineHeight: 10,
  },

  checkboxCheckmarkSm: {
    fontSize: 11,
    lineHeight: 11,
  },

  checkboxCheckmarkMd: {
    fontSize: 12,
    lineHeight: 12,
  },

  checkboxCheckmarkLg: {
    fontSize: 14,
    lineHeight: 14,
  },

  checkboxCheckmarkXl: {
    fontSize: 16,
    lineHeight: 16,
  },

  /**
   * Label size variants
   */
  checkboxLabelXs: {
    fontSize: TypographyTokens.fontSize.xs,
  },

  checkboxLabelSm: {
    fontSize: TypographyTokens.fontSize.sm,
  },

  checkboxLabelMd: {
    fontSize: TypographyTokens.fontSize.md,
  },

  checkboxLabelLg: {
    fontSize: TypographyTokens.fontSize.lg,
  },

  checkboxLabelXl: {
    fontSize: TypographyTokens.fontSize.xl,
  },

  /**
   * Variant styles
   */
  checkboxDefault: {
    // Default styles are already applied
  },

  checkboxPrimary: {
    // Primary variant styles
  },

  checkboxSecondary: {
    // Secondary variant styles
  },

  /**
   * State styles
   */
  checkboxFocused: {
    // Focused styles are applied dynamically
  },

  checkboxDisabled: {
    // Disabled styles are applied dynamically
  },

  checkboxError: {
    // Error styles are applied dynamically
  },

  /**
   * Interactive checkbox styles
   */
  checkboxInteractive: {
    // Interactive styles for touch feedback
  },

  /**
   * Hovered checkbox styles
   */
  checkboxHovered: {
    opacity: 0.8,
  },

  /**
   * Pressed checkbox styles
   */
  checkboxPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },

  /**
   * Loading state styles
   */
  checkboxLoadingContainer: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    paddingVertical: SpacingTokens.md,
  },

  checkboxLoadingText: {
    fontSize: TypographyTokens.fontSize.sm,
    color: ColorTokens.neutral[500],
    fontStyle: 'italic',
  },

  /**
   * Error fallback styles
   */
  checkboxErrorFallback: {
    backgroundColor: ColorTokens.semantic.error,
    color: ColorTokens.text.primary,
    padding: SpacingTokens.md,
    borderRadius: RadiusTokens.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Screen reader only styles
   */
  checkboxSrOnly: {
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
});

/**
 * Dynamic style generators for responsive checkbox styling
 */

/**
 * Get container styles based on size and state
 */
export const getCheckboxContainerStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', disabled?: boolean) => {
  const sizeStyles = checkboxNativeStyles[`checkbox${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof checkboxNativeStyles];

  return {
    ...checkboxNativeStyles.checkboxContainer,
    ...sizeStyles,
    opacity: disabled ? 0.6 : 1,
  };
};

/**
 * Get wrapper styles
 */
export const getCheckboxWrapperStyles = () => {
  return checkboxNativeStyles.checkboxWrapper;
};

/**
 * Get input styles based on variant, size, and state
 */
export const getCheckboxInputStyles = (
  variant: 'default' | 'primary' | 'secondary' = 'default',
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked?: boolean,
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const baseStyles = checkboxNativeStyles.checkboxInput;
  const sizeStyles = checkboxNativeStyles[`checkboxInput${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof checkboxNativeStyles];
  const variantStyles = checkboxNativeStyles[`checkbox${variant.charAt(0).toUpperCase() + variant.slice(1)}` as keyof typeof checkboxNativeStyles];

  const styles: any = {
    ...baseStyles,
    ...sizeStyles,
    ...variantStyles,
  };

  if (checked) {
    styles.backgroundColor = ColorTokens.primary;
    styles.borderColor = ColorTokens.primary;
  }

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
    styles.borderColor = ColorTokens.danger;
    styles.borderWidth = 2;
  }

  return styles;
};

/**
 * Get checkmark styles based on size and state
 */
export const getCheckboxCheckmarkStyles = (
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked?: boolean,
  disabled?: boolean
) => {
  const baseStyles = checkboxNativeStyles.checkboxCheckmark;
  const sizeStyles = checkboxNativeStyles[`checkboxCheckmark${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof checkboxNativeStyles];

  const styles: any = {
    ...baseStyles,
    ...sizeStyles,
  };

  if (!checked) {
    styles.display = 'none';
  }

  if (disabled) {
    styles.color = ColorTokens.textSecondary;
  }

  return styles;
};

/**
 * Get label styles based on size and state
 */
export const getCheckboxLabelStyles = (
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const baseStyles = checkboxNativeStyles.checkboxLabel;
  const sizeStyles = checkboxNativeStyles[`checkboxLabel${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof checkboxNativeStyles];

  const styles: any = {
    ...baseStyles,
    ...sizeStyles,
  };

  if (focused) {
    styles.color = ColorTokens.primary;
  }

  if (disabled) {
    styles.color = ColorTokens.textSecondary;
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.color = ColorTokens.danger;
  }

  return styles;
};

/**
 * Get state styles for checkbox
 */
export const getCheckboxStateStyles = (focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (focused) {
    styles.borderColor = ColorTokens.primary;
    styles.borderWidth = 2;
  }

  if (disabled) {
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = ColorTokens.danger;
    styles.borderWidth = 2;
  }

  return styles;
};
