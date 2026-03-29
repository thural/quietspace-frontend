/**
 * Radio Native Styles
 *
 * React Native + Unistyles styles for Radio component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Radio Native Styles
 *
 * Comprehensive styling system for radio components
 * using React Native + Unistyles for native performance.
 */
export const radioNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base radio container styles
   */
  radioContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
    position: 'relative',
  },

  /**
   * Radio wrapper styles
   */
  radioWrapper: {
    position: 'relative' as any,
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'flex-start' as any,
    paddingVertical: theme.spacing.xs,
  },

  /**
   * Radio input styles
   */
  radioInput: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderRadius: 10, // Circular for radio
    backgroundColor: theme.colors.surface,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Radio input checked styles
   */
  radioInputChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  /**
   * Radio input focused styles
   */
  radioInputFocused: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },

  /**
   * Radio input disabled styles
   */
  radioInputDisabled: {
    backgroundColor: theme.colors.textSecondary,
    borderColor: theme.colors.textSecondary,
    opacity: 0.6,
  },

  /**
   * Radio input error styles
   */
  radioInputError: {
    borderColor: theme.colors.danger,
    borderWidth: 2,
  },

  /**
   * Radio dot styles (inner circle when checked)
   */
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.textPrimary,
  },

  /**
   * Radio label styles
   */
  radioLabel: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightNormal,
    color: theme.colors.textPrimary,
    marginLeft: theme.spacing.sm,
    flex: 1,
    lineHeight: theme.typography.lineHeightNormal,
  },

  /**
   * Radio label disabled styles
   */
  radioLabelDisabled: {
    color: theme.colors.textSecondary,
    opacity: 0.6,
  },

  /**
   * Radio label focused styles
   */
  radioLabelFocused: {
    color: theme.colors.primary,
  },

  /**
   * Radio label error styles
   */
  radioLabelError: {
    color: theme.colors.danger,
  },

  /**
   * Radio description styles
   */
  radioDescription: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.sm,
    lineHeight: theme.typography.lineHeightNormal,
  },

  /**
   * Radio helper text styles
   */
  radioHelperText: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.sm,
    lineHeight: theme.typography.lineHeightNormal,
  },

  /**
   * Radio error text styles
   */
  radioErrorText: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.danger,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.sm,
    lineHeight: theme.typography.lineHeightNormal,
  },

  /**
   * Size variants
   */
  radioXs: {
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
  },

  radioSm: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
  },

  radioMd: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },

  radioLg: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },

  radioXl: {
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.lg,
  },

  /**
   * Input size variants
   */
  radioInputXs: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },

  radioInputSm: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },

  radioInputMd: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },

  radioInputLg: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },

  radioInputXl: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },

  /**
   * Dot size variants
   */
  radioDotXs: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  radioDotSm: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },

  radioDotMd: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  radioDotLg: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  radioDotXl: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },

  /**
   * Label size variants
   */
  radioLabelXs: {
    fontSize: theme.typography.fontSizeXs,
  },

  radioLabelSm: {
    fontSize: theme.typography.fontSizeSm,
  },

  radioLabelMd: {
    fontSize: theme.typography.fontSizeMd,
  },

  radioLabelLg: {
    fontSize: theme.typography.fontSizeLg,
  },

  radioLabelXl: {
    fontSize: theme.typography.fontSizeXl,
  },

  /**
   * Variant styles
   */
  radioDefault: {
    // Default styles are already applied
  },

  radioPrimary: {
    // Primary variant styles
  },

  radioSuccess: {
    // Success variant styles
  },

  radioWarning: {
    // Warning variant styles
  },

  radioError: {
    // Error variant styles
  },

  /**
   * State styles
   */
  radioFocused: {
    // Focused styles are applied dynamically
  },

  radioDisabled: {
    // Disabled styles are applied dynamically
  },

  radioErrorState: {
    // Error state styles are applied dynamically
  },

  /**
   * Label position variants
   */
  radioLabelLeft: {
    flexDirection: 'row-reverse' as any,
  },

  radioLabelRight: {
    flexDirection: 'row' as any,
  },

  /**
   * Interactive radio styles
   */
  radioInteractive: {
    // Interactive styles for touch feedback
  },

  /**
   * Hovered radio styles
   */
  radioHovered: {
    opacity: 0.8,
  },

  /**
   * Pressed radio styles
   */
  radioPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },

  /**
   * Loading state styles
   */
  radioLoadingContainer: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    paddingVertical: theme.spacing.md,
  },

  radioLoadingText: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },

  /**
   * Error fallback styles
   */
  radioErrorFallback: {
    backgroundColor: theme.colors.danger,
    color: theme.colors.textPrimary,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Screen reader only styles
   */
  radioSrOnly: {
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
   * Icon container styles
   */
  radioIconContainer: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    marginRight: theme.spacing.xs,
  },

  /**
   * Icon styles
   */
  radioIcon: {
    fontSize: 16,
    color: theme.colors.textPrimary,
  },

  /**
   * Icon checked styles
   */
  radioIconChecked: {
    color: theme.colors.primary,
  },

  /**
   * Icon disabled styles
   */
  radioIconDisabled: {
    color: theme.colors.textSecondary,
    opacity: 0.6,
  },
});

/**
 * Dynamic style generators for responsive radio styling
 */

/**
 * Get container styles based on size and state
 */
export const getRadioContainerStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', disabled?: boolean) => {
  const styles = radioNativeStyles(theme);
  const sizeStyles = styles[`radio${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof styles];

  return {
    ...styles.radioContainer,
    ...sizeStyles,
    opacity: disabled ? 0.6 : 1,
  };
};

/**
 * Get wrapper styles based on label position
 */
export const getRadioWrapperStyles = (theme: ThemeTokens, labelPosition: 'left' | 'right' = 'right') => {
  const styles = radioNativeStyles(theme);
  const positionStyles = labelPosition === 'left'
    ? styles.radioLabelLeft
    : styles.radioLabelRight;

  return {
    ...styles.radioWrapper,
    ...positionStyles,
  };
};

/**
 * Get input styles based on variant, size, and state
 */
export const getRadioInputStyles = (
  theme: ThemeTokens,
  variant: 'default' | 'primary' | 'success' | 'warning' | 'error' = 'default',
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked?: boolean,
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const styles = radioNativeStyles(theme);
  const baseStyles = styles.radioInput;
  const sizeStyles = styles[`radioInput${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof styles];
  const variantStyles = styles[`radio${variant.charAt(0).toUpperCase() + variant.slice(1)}` as keyof typeof styles];

  const stylesResult: any = {
    ...baseStyles,
    ...sizeStyles,
    ...variantStyles,
  };

  if (checked) {
    stylesResult.backgroundColor = theme.colors.primary;
    stylesResult.borderColor = theme.colors.primary;
  }

  if (focused) {
    stylesResult.borderColor = theme.colors.primary;
    stylesResult.borderWidth = 2;
  }

  if (disabled) {
    stylesResult.backgroundColor = theme.colors.disabled;
    stylesResult.borderColor = theme.colors.disabled;
    stylesResult.opacity = 0.6;
  }

  if (hasError) {
    stylesResult.borderColor = theme.colors.error;
    stylesResult.borderWidth = 2;
  }

  return stylesResult;
};

/**
 * Get radio dot styles based on size and state
 */
export const getRadioDotStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked?: boolean,
  disabled?: boolean
) => {
  const styles = radioNativeStyles(theme);
  const baseStyles = styles.radioDot;
  const sizeStyles = styles[`radioDot${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof styles];

  const stylesResult: any = {
    ...baseStyles,
    ...sizeStyles,
  };

  if (!checked) {
    stylesResult.display = 'none';
  }

  if (disabled) {
    stylesResult.backgroundColor = theme.colors.textSecondary;
  }

  return stylesResult;
};

/**
 * Get label styles based on size and state
 */
export const getRadioLabelStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const styles = radioNativeStyles(theme);
  const baseStyles = styles.radioLabel;
  const sizeStyles = styles[`radioLabel${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof styles];

  const stylesResult: any = {
    ...baseStyles,
    ...sizeStyles,
  };

  if (focused) {
    stylesResult.color = theme.colors.primary;
  }

  if (disabled) {
    stylesResult.color = theme.colors.textSecondary;
    stylesResult.opacity = 0.6;
  }

  if (hasError) {
    stylesResult.color = theme.colors.error;
  }

  return stylesResult;
};

/**
 * Get description styles
 */
export const getRadioDescriptionStyles = (theme: ThemeTokens, disabled?: boolean) => {
  const styles = radioNativeStyles(theme);
  const stylesResult: any = {
    ...styles.radioDescription,
  };

  if (disabled) {
    stylesResult.color = theme.colors.textSecondary;
    stylesResult.opacity = 0.6;
  }

  return stylesResult;
};

/**
 * Get helper text styles
 */
export const getRadioHelperTextStyles = (theme: ThemeTokens) => {
  const styles = radioNativeStyles(theme);
  return styles.radioHelperText;
};

/**
 * Get error text styles
 */
export const getRadioErrorTextStyles = (theme: ThemeTokens) => {
  const styles = radioNativeStyles(theme);
  return styles.radioErrorText;
};

/**
 * Get state styles for radio
 */
export const getRadioStateStyles = (theme: ThemeTokens, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (focused) {
    styles.borderColor = theme.colors.primary;
    styles.borderWidth = 2;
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
size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked ?: boolean,
  disabled ?: boolean
  ) => {
  const baseStyles = radioNativeStyles.radioDot;
  const sizeStyles = radioNativeStyles[`radioDot${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof radioNativeStyles];

  const styles: any = {
    ...baseStyles,
    ...sizeStyles,
  };

  if (!checked) {
    styles.display = 'none';
  }

  if (disabled) {
    styles.backgroundColor = theme.colors.textSecondary;
  }

  return styles;
};

/**
 * Get label styles based on size and state
 */
export const getRadioLabelStyles = (
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const baseStyles = radioNativeStyles.radioLabel;
  const sizeStyles = radioNativeStyles[`radioLabel${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof radioNativeStyles];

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
 * Get description styles
 */
export const getRadioDescriptionStyles = (disabled?: boolean) => {
  const styles: any = {
    ...radioNativeStyles.radioDescription,
  };

  if (disabled) {
    styles.color = theme.colors.textSecondary;
    styles.opacity = 0.6;
  }

  return styles;
};

/**
 * Get helper text styles
 */
export const getRadioHelperTextStyles = () => {
  return radioNativeStyles.radioHelperText;
};

/**
 * Get error text styles
 */
export const getRadioErrorTextStyles = () => {
  return radioNativeStyles.radioErrorText;
};

/**
 * Get state styles for radio
 */
export const getRadioStateStyles = (focused?: boolean, disabled?: boolean, hasError?: boolean) => {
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
