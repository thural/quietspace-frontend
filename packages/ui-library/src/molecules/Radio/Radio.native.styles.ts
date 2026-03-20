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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '@quiet-space/core-theming';

/**
 * Radio Native Styles
 *
 * Comprehensive styling system for radio components
 * using React Native + Unistyles for native performance.
 */
export const radioNativeStyles = StyleSheet.create({
  /**
   * Base radio container styles
   */
  radioContainer: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
    width: '100%',
    position: 'relative' as any,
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
    paddingVertical: SpacingTokens.xs,
  },

  /**
   * Radio input styles
   */
  radioInput: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: ColorTokens.border,
    borderRadius: 10, // Circular for radio
    backgroundColor: ColorTokens.surface,
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },

  /**
   * Radio input checked styles
   */
  radioInputChecked: {
    backgroundColor: ColorTokens.primary,
    borderColor: ColorTokens.primary,
  },

  /**
   * Radio input focused styles
   */
  radioInputFocused: {
    borderColor: ColorTokens.primary,
    borderWidth: 2,
  },

  /**
   * Radio input disabled styles
   */
  radioInputDisabled: {
    backgroundColor: ColorTokens.textSecondary,
    borderColor: ColorTokens.textSecondary,
    opacity: 0.6,
  },

  /**
   * Radio input error styles
   */
  radioInputError: {
    borderColor: ColorTokens.danger,
    borderWidth: 2,
  },

  /**
   * Radio dot styles (inner circle when checked)
   */
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ColorTokens.textPrimary,
  },

  /**
   * Radio label styles
   */
  radioLabel: {
    fontSize: TypographyTokens.fontSizeMd,
    fontWeight: TypographyTokens.fontWeightNormal,
    color: ColorTokens.textPrimary,
    marginLeft: SpacingTokens.sm,
    flex: 1,
    lineHeight: TypographyTokens.lineHeightNormal,
  },

  /**
   * Radio label disabled styles
   */
  radioLabelDisabled: {
    color: ColorTokens.textSecondary,
    opacity: 0.6,
  },

  /**
   * Radio label focused styles
   */
  radioLabelFocused: {
    color: ColorTokens.primary,
  },

  /**
   * Radio label error styles
   */
  radioLabelError: {
    color: ColorTokens.danger,
  },

  /**
   * Radio description styles
   */
  radioDescription: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    marginTop: SpacingTokens.xs,
    marginLeft: SpacingTokens.sm,
    lineHeight: TypographyTokens.lineHeightNormal,
  },

  /**
   * Radio helper text styles
   */
  radioHelperText: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    marginTop: SpacingTokens.xs,
    marginLeft: SpacingTokens.sm,
    lineHeight: TypographyTokens.lineHeightNormal,
  },

  /**
   * Radio error text styles
   */
  radioErrorText: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.danger,
    marginTop: SpacingTokens.xs,
    marginLeft: SpacingTokens.sm,
    lineHeight: TypographyTokens.lineHeightNormal,
  },

  /**
   * Size variants
   */
  radioXs: {
    paddingHorizontal: SpacingTokens.xs,
    paddingVertical: SpacingTokens.xs,
  },

  radioSm: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.sm,
  },

  radioMd: {
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
  },

  radioLg: {
    paddingHorizontal: SpacingTokens.lg,
    paddingVertical: SpacingTokens.md,
  },

  radioXl: {
    paddingHorizontal: SpacingTokens.xl,
    paddingVertical: SpacingTokens.lg,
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
    fontSize: TypographyTokens.fontSizeXs,
  },

  radioLabelSm: {
    fontSize: TypographyTokens.fontSizeSm,
  },

  radioLabelMd: {
    fontSize: TypographyTokens.fontSizeMd,
  },

  radioLabelLg: {
    fontSize: TypographyTokens.fontSizeLg,
  },

  radioLabelXl: {
    fontSize: TypographyTokens.fontSizeXl,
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
    paddingVertical: SpacingTokens.md,
  },

  radioLoadingText: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    fontStyle: 'italic',
  },

  /**
   * Error fallback styles
   */
  radioErrorFallback: {
    backgroundColor: ColorTokens.danger,
    color: ColorTokens.textPrimary,
    padding: SpacingTokens.md,
    borderRadius: RadiusTokens.md,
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
    marginRight: SpacingTokens.xs,
  },

  /**
   * Icon styles
   */
  radioIcon: {
    fontSize: 16,
    color: ColorTokens.textPrimary,
  },

  /**
   * Icon checked styles
   */
  radioIconChecked: {
    color: ColorTokens.primary,
  },

  /**
   * Icon disabled styles
   */
  radioIconDisabled: {
    color: ColorTokens.textSecondary,
    opacity: 0.6,
  },
});

/**
 * Dynamic style generators for responsive radio styling
 */

/**
 * Get container styles based on size and state
 */
export const getRadioContainerStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', disabled?: boolean) => {
  const sizeStyles = radioNativeStyles[`radio${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof radioNativeStyles];

  return {
    ...radioNativeStyles.radioContainer,
    ...sizeStyles,
    opacity: disabled ? 0.6 : 1,
  };
};

/**
 * Get wrapper styles based on label position
 */
export const getRadioWrapperStyles = (labelPosition: 'left' | 'right' = 'right') => {
  const positionStyles = labelPosition === 'left'
    ? radioNativeStyles.radioLabelLeft
    : radioNativeStyles.radioLabelRight;

  return {
    ...radioNativeStyles.radioWrapper,
    ...positionStyles,
  };
};

/**
 * Get input styles based on variant, size, and state
 */
export const getRadioInputStyles = (
  variant: 'default' | 'primary' | 'success' | 'warning' | 'error' = 'default',
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked?: boolean,
  focused?: boolean,
  disabled?: boolean,
  hasError?: boolean
) => {
  const baseStyles = radioNativeStyles.radioInput;
  const sizeStyles = radioNativeStyles[`radioInput${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof radioNativeStyles];
  const variantStyles = radioNativeStyles[`radio${variant.charAt(0).toUpperCase() + variant.slice(1)}` as keyof typeof radioNativeStyles];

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
 * Get radio dot styles based on size and state
 */
export const getRadioDotStyles = (
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  checked?: boolean,
  disabled?: boolean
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
    styles.backgroundColor = ColorTokens.textSecondary;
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
 * Get description styles
 */
export const getRadioDescriptionStyles = (disabled?: boolean) => {
  const styles: any = {
    ...radioNativeStyles.radioDescription,
  };

  if (disabled) {
    styles.color = ColorTokens.textSecondary;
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
