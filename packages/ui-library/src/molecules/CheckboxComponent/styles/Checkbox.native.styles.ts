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
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Checkbox Native Styles
 *
 * Comprehensive styling system for checkbox components
 * using React Native + Unistyles for native performance.
 */
export const checkboxNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base checkbox container styles
   */
  checkboxContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
    position: 'relative',
  },

  /**
   * Checkbox wrapper styles
   */
  checkboxWrapper: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: theme.spacing.xs,
  },

  /**
   * Checkbox input styles
   */
  checkboxInput: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.neutral[100],
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /**
   * Checkbox input checked styles
   */
  checkboxInputChecked: {
    backgroundColor: theme.colors.brand[500],
    borderColor: theme.colors.brand[500],
  },

  /**
   * Checkbox input focused styles
   */
  checkboxInputFocused: {
    borderColor: theme.colors.brand[500],
    borderWidth: 2,
  },

  /**
   * Checkbox input disabled styles
   */
  checkboxInputDisabled: {
    backgroundColor: theme.colors.neutral[500],
    borderColor: theme.colors.neutral[500],
    opacity: 0.6,
  },

  /**
   * Checkbox input error styles
   */
  checkboxInputError: {
    borderColor: theme.colors.semantic.error,
    borderWidth: 2,
  },

  /**
   * Checkbox checkmark styles
   */
  checkboxCheckmark: {
    color: theme.colors.text.primary,
    fontSize: 12,
    fontWeight: theme.typography.fontWeight.bold,
    lineHeight: 12,
  },

  /**
   * Checkbox label styles
   */
  checkboxLabel: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.normal,
    color: theme.colors.text.primary,
    marginLeft: theme.spacing.sm,
    flex: 1,
    lineHeight: theme.typography.lineHeight.normal,
  },

  /**
   * Checkbox label disabled styles
   */
  checkboxLabelDisabled: {
    color: theme.colors.text.secondary,
    opacity: 0.6,
  },

  /**
   * Checkbox label focused styles
   */
  checkboxLabelFocused: {
    color: theme.colors.brand[500],
  },

  /**
   * Checkbox label error styles
   */
  checkboxLabelError: {
    color: theme.colors.semantic.error,
  },

  /**
   * Size variants
   */
  checkboxXs: {
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
  },

  checkboxSm: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
  },

  checkboxMd: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },

  checkboxLg: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },

  checkboxXl: {
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.lg,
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
    width: 22,
    height: 22,
  },

  checkboxInputXl: {
    width: 24,
    height: 24,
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
    fontSize: theme.typography.fontSize.xs,
  },

  checkboxLabelSm: {
    fontSize: theme.typography.fontSize.sm,
  },

  checkboxLabelMd: {
    fontSize: theme.typography.fontSize.md,
  },

  checkboxLabelLg: {
    fontSize: theme.typography.fontSize.lg,
  },

  checkboxLabelXl: {
    fontSize: theme.typography.fontSize.xl,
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
   * Hover and interaction states
   */
  checkboxHover: {
    transform: [{ scale: 1.02 }],
  },

  checkboxPressed: {
    transform: [{ scale: 0.98 }],
  },

  /**
   * Loading state styles
   */
  checkboxLoadingContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
  },

  checkboxLoadingText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    fontStyle: 'italic',
  },

  /**
   * Error fallback styles
   */
  checkboxErrorFallback: {
    backgroundColor: theme.colors.semantic.error,
    color: theme.colors.text.primary,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /**
   * Screen reader only styles
   */
  checkboxSrOnly: {
    position: 'absolute',
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    borderWidth: 0,
  },
});

/**
 * Dynamic style generators for responsive checkbox styling
 */

/**
 * Get container styles based on size and state
 */
export const getCheckboxContainerStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  disabled?: boolean
) => {
  const styles = checkboxNativeStyles(theme);
  
  return {
    ...styles.checkboxContainer,
    ...styles[`checkbox${size.charAt(0).toUpperCase() + size.slice(1)}`],
    opacity: disabled ? 0.6 : 1,
  };
};

/**
 * Get wrapper styles
 */
export const getCheckboxWrapperStyles = (theme: ThemeTokens) => {
  return checkboxNativeStyles(theme).checkboxWrapper;
};

/**
 * Get input styles based on variant, size, and state
 */
export const getCheckboxInputStyles = (
  theme: ThemeTokens,
  variant: 'default' | 'primary' | 'secondary' = 'default',
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked?: boolean,
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const styles = checkboxNativeStyles(theme);
  
  const inputStyles: any = {
    ...styles.checkboxInput,
    ...styles[`checkboxInput${size.charAt(0).toUpperCase() + size.slice(1)}`],
    ...styles[`checkbox${variant.charAt(0).toUpperCase() + variant.slice(1)}`],
  };

  if (checked) {
    inputStyles.backgroundColor = theme.colors.brand[500];
    inputStyles.borderColor = theme.colors.brand[500];
  }

  if (focused) {
    inputStyles.borderColor = theme.colors.brand[500];
    inputStyles.borderWidth = 2;
  }

  if (disabled) {
    inputStyles.backgroundColor = theme.colors.neutral[500];
    inputStyles.borderColor = theme.colors.neutral[500];
    inputStyles.opacity = 0.6;
  }

  if (hasError) {
    inputStyles.borderColor = theme.colors.semantic.error;
    inputStyles.borderWidth = 2;
  }

  return inputStyles;
};

/**
 * Get checkmark styles based on size and state
 */
export const getCheckboxCheckmarkStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked?: boolean,
  disabled?: boolean
) => {
  const styles = checkboxNativeStyles(theme);
  
  const checkmarkStyles: any = {
    ...styles.checkboxCheckmark,
    ...styles[`checkboxCheckmark${size.charAt(0).toUpperCase() + size.slice(1)}`],
  };

  if (!checked) {
    checkmarkStyles.display = 'none';
  }

  if (disabled) {
    checkmarkStyles.color = theme.colors.text.secondary;
  }

  return checkmarkStyles;
};

/**
 * Get label styles based on size and state
 */
export const getCheckboxLabelStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const styles = checkboxNativeStyles(theme);
  
  const labelStyles: any = {
    ...styles.checkboxLabel,
    ...styles[`checkboxLabel${size.charAt(0).toUpperCase() + size.slice(1)}`],
  };

  if (focused) {
    labelStyles.color = theme.colors.brand[500];
  }

  if (disabled) {
    labelStyles.color = theme.colors.text.secondary;
    labelStyles.opacity = 0.6;
  }

  if (hasError) {
    labelStyles.color = theme.colors.semantic.error;
  }

  return labelStyles;
};

/**
 * Get state styles for checkbox
 */
export const getCheckboxStateStyles = (
  theme: ThemeTokens,
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const stateStyles: any = {};

  if (focused) {
    stateStyles.borderColor = theme.colors.brand[500];
    stateStyles.borderWidth = 2;
  }

  if (disabled) {
    stateStyles.opacity = 0.6;
  }

  if (hasError) {
    stateStyles.borderColor = theme.colors.semantic.error;
    stateStyles.borderWidth = 2;
  }

  return stateStyles;
};
