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
    borderColor: theme.spacing.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /**
   * Checkbox input checked styles
   */
  checkboxInputChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  /**
   * Checkbox input focused styles
   */
  checkboxInputFocused: {
    borderColor: theme.colors.border.light,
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
    color: theme.colors.primary,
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
    fontSize: theme.typography.fontSizeXs,
  },

  checkboxLabelSm: {
    fontSize: theme.typography.fontSizeSm,
  },

  checkboxLabelMd: {
    fontSize: theme.typography.fontSizeMd,
  },

  checkboxLabelLg: {
    fontSize: theme.typography.fontSizeLg,
  },

  checkboxLabelXl: {
    fontSize: theme.typography.fontSizeXl,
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
    paddingVertical: theme.spacing.md,
  },

  checkboxLoadingText: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },

  /**
   * Error fallback styles
   */
  checkboxErrorFallback: {
    backgroundColor: theme.colors.danger,
    color: theme.colors.textPrimary,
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
      const sizeStyles = checkboxNativeStyles(theme)[`checkbox${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof ReturnType<typeof checkboxNativeStyles>];

      return {
        ...checkboxNativeStyles(theme).checkboxContainer,
        ...sizeStyles,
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
      const baseStyles = checkboxNativeStyles(theme).checkboxInput;
      const sizeStyles = checkboxNativeStyles(theme)[`checkboxInput${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof ReturnType<typeof checkboxNativeStyles>];
      const variantStyles = checkboxNativeStyles(theme)[`checkbox${variant.charAt(0).toUpperCase() + variant.slice(1)}` as keyof ReturnType<typeof checkboxNativeStyles>>;

      const styles: any = {
        ...baseStyles,
        ...sizeStyles,
        ...variantStyles,
      };

      if (checked) {
        styles.backgroundColor = theme.colors.primary;
        styles.borderColor = theme.colors.primary;
      }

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
        styles.borderColor = theme.colors.danger;
        styles.borderWidth = 2;
      }

      return styles;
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
      const baseStyles = checkboxNativeStyles(theme).checkboxCheckmark;
      const sizeStyles = checkboxNativeStyles(theme)[`checkboxCheckmark${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof ReturnType<typeof checkboxNativeStyles>>;

      const styles: any = {
        ...baseStyles,
        ...sizeStyles,
      };

      if (!checked) {
        styles.display = 'none';
      }
      if (!checked) {
        styles.display = 'none';
      }

      if (disabled) {
        styles.color = theme.colors.textSecondary;
      }

      return styles;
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
      const baseStyles = checkboxNativeStyles(theme).checkboxLabel;
      const sizeStyles = checkboxNativeStyles(theme)[`checkboxLabel${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof ReturnType<typeof checkboxNativeStyles>>;

      const styles: any = {
        ...baseStyles,
        ...sizeStyles,
      };

      if (focused) {
        styles.color = theme.colors.primary;
      }

      if (disabled) {
        styles.color = theme.colors.textSecondary;
        styles.opacity = 0.6;
      }

      if (hasError) {
        styles.color = theme.colors.danger;
      }

      return styles;
    };

    /**
     * Get state styles for checkbox
     */
    export const getCheckboxStateStyles = (theme: ThemeTokens, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
      const styles: any = {};

      if (focused) {
        styles.borderColor = theme.colors.primary;
        styles.borderWidth = 2;
      }

      if (disabled) {
        styles.opacity = 0.6;
      }

      if (hasError) {
        styles.borderColor = theme.colors.danger;
        styles.borderWidth = 2;
      }

      return styles;
    };
