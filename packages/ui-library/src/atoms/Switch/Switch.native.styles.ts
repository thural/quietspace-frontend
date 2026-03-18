/**
 * Switch Native Styles
 *
 * React Native + Unistyles styles for Switch component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Switch Native Styles
 *
 * Comprehensive styling system for switch components
 * using React Native + Unistyles for native performance.
 */
export const switchNativeStyles = StyleSheet.create({
  /**
   * Base switch container styles
   */
  switchContainer: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center',
    justifyContent: 'flex-start' as any,
  },

  /**
   * Switch label styles
   */
  switchLabel: {
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    lineHeight: TypographyTokens.body.lineHeight,
    color: ColorTokens.textPrimary,
    textAlign: 'left' as any,
  },

  /**
   * Small label styles
   */
  switchLabelSm: {
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
  },

  /**
   * Large label styles
   */
  switchLabelLg: {
    fontSize: TypographyTokens.bodyLarge.fontSize,
    fontWeight: TypographyTokens.bodyLarge.fontWeight,
    lineHeight: TypographyTokens.bodyLarge.lineHeight,
  },

  /**
   * Switch input wrapper styles
   */
  switchInput: {
    position: 'relative' as any,
    display: 'inline-block',
    width: 50,
    height: 24,
  },

  /**
   * Small input wrapper styles
   */
  switchInputSm: {
    width: 40,
    height: 20,
  },

  /**
   * Large input wrapper styles
   */
  switchInputLg: {
    width: 60,
    height: 28,
  },

  /**
   * Hidden checkbox input styles
   */
  switchCheckbox: {
    opacity: 0,
    width: 0,
    height: 0,
    position: 'absolute' as any,
  },

  /**
   * Switch slider styles
   */
  switchSlider: {
    position: 'absolute' as any,
    cursor: 'pointer' as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: ColorTokens.border,
    transition: 'all 0.2s ease-in-out',
    borderRadius: 24,
  },

  /**
   * Small slider styles
   */
  switchSliderSm: {
    borderRadius: 20,
  },

  /**
   * Large slider styles
   */
  switchSliderLg: {
    borderRadius: 28,
  },

  /**
   * Checked slider styles
   */
  switchSliderChecked: {
    backgroundColor: ColorTokens.primary,
  },

  /**
   * Disabled slider styles
   */
  switchSliderDisabled: {
    backgroundColor: ColorTokens.disabled,
    cursor: 'not-allowed' as any,
    opacity: 0.6,
  },

  /**
   * Switch slider thumb styles
   */
  switchSliderBefore: {
    position: 'absolute' as any,
    content: '""',
    height: 18,
    width: 18,
    left: 3,
    bottom: 3,
    backgroundColor: ColorTokens.white,
    transition: 'all 0.2s ease-in-out',
    borderRadius: 50,
  },

  /**
   * Small slider thumb styles
   */
  switchSliderBeforeSm: {
    height: 14,
    width: 14,
    left: 3,
    bottom: 3,
  },

  /**
   * Large slider thumb styles
   */
  switchSliderBeforeLg: {
    height: 22,
    width: 22,
    left: 3,
    bottom: 3,
  },

  /**
   * Checked slider thumb styles
   */
  switchSliderBeforeChecked: {
    transform: [{ translateX: 26 }],
  },

  /**
   * Small checked slider thumb styles
   */
  switchSliderBeforeCheckedSm: {
    transform: [{ translateX: 20 }],
  },

  /**
   * Large checked slider thumb styles
   */
  switchSliderBeforeCheckedLg: {
    transform: [{ translateX: 32 }],
  },

  /**
   * Interactive switch styles
   */
  switchInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered switch styles
   */
  switchHovered: {
    opacity: 0.8,
  },

  /**
   * Focused switch styles
   */
  switchFocused: {
    borderWidth: 2,
    borderColor: ColorTokens.primary,
    borderRadius: RadiusTokens.sm,
  },

  /**
   * Error state styles
   */
  switchError: {
    borderColor: ColorTokens.error,
    borderWidth: 1,
  },

  /**
   * Disabled switch styles
   */
  switchDisabled: {
    opacity: 0.5,
  },

  /**
   * Error fallback styles
   */
  switchErrorFallback: {
    backgroundColor: ColorTokens.error,
    color: ColorTokens.white,
    padding: SpacingTokens.sm,
    borderRadius: RadiusTokens.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive switch styling
 */

/**
 * Get size styles
 */
export const getSwitchSizeStyles = (size: 'sm' | 'md' | 'lg' = 'md') => {
  switch (size) {
    case 'sm':
      return {
        width: 40,
        height: 20,
      };
    case 'lg':
      return {
        width: 60,
        height: 28,
      };
    default:
      return {
        width: 50,
        height: 24,
      };
  }
};

/**
 * Get label size styles
 */
export const getSwitchLabelSizeStyles = (size: 'sm' | 'md' | 'lg' = 'md') => {
  switch (size) {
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
    default:
      return {
        fontSize: TypographyTokens.body.fontSize,
        fontWeight: TypographyTokens.body.fontWeight,
        lineHeight: TypographyTokens.body.lineHeight,
      };
  }
};

/**
 * Get slider radius styles
 */
export const getSwitchSliderRadiusStyles = (size: 'sm' | 'md' | 'lg' = 'md') => {
  switch (size) {
    case 'sm':
      return {
        borderRadius: 20,
      };
    case 'lg':
      return {
        borderRadius: 28,
      };
    default:
      return {
        borderRadius: 24,
      };
  }
};

/**
 * Get thumb size styles
 */
export const getSwitchThumbSizeStyles = (size: 'sm' | 'md' | 'lg' = 'md') => {
  switch (size) {
    case 'sm':
      return {
        height: 14,
        width: 14,
        left: 3,
        bottom: 3,
      };
    case 'lg':
      return {
        height: 22,
        width: 22,
        left: 3,
        bottom: 3,
      };
    default:
      return {
        height: 18,
        width: 18,
        left: 3,
        bottom: 3,
      };
  }
};

/**
 * Get thumb transform styles
 */
export const getSwitchThumbTransformStyles = (checked: boolean = false, size: 'sm' | 'md' | 'lg' = 'md') => {
  if (!checked) return {};

  switch (size) {
    case 'sm':
      return {
        transform: [{ translateX: 20 }],
      };
    case 'lg':
      return {
        transform: [{ translateX: 32 }],
      };
    default:
      return {
        transform: [{ translateX: 26 }],
      };
  }
};

/**
 * Get slider state styles
 */
export const getSwitchSliderStateStyles = (checked: boolean = false, disabled: boolean = false) => {
  const styles: any = {};

  if (checked) {
    styles.backgroundColor = ColorTokens.primary;
  } else {
    styles.backgroundColor = ColorTokens.border;
  }

  if (disabled) {
    styles.backgroundColor = ColorTokens.disabled;
    styles.opacity = 0.6;
  }

  return styles;
};

/**
 * Get state styles
 */
export const getSwitchStateStyles = (hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = ColorTokens.primary;
    styles.borderRadius = RadiusTokens.sm;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (hasError) {
    styles.borderColor = ColorTokens.error;
    styles.borderWidth = 1;
  }

  return styles;
};

/**
 * Get container styles
 */
export const getSwitchContainerStyles = (disabled: boolean = false) => {
  return {
    ...switchNativeStyles.switchContainer,
    ...(disabled ? switchNativeStyles.switchDisabled : {}),
  };
};

/**
 * Get label styles
 */
export const getSwitchLabelStyles = (size: 'sm' | 'md' | 'lg' = 'md') => {
  const baseStyles = switchNativeStyles.switchLabel;
  const sizeStyles = getSwitchLabelSizeStyles(size);

  return {
    ...baseStyles,
    ...sizeStyles,
  };
};

/**
 * Get input wrapper styles
 */
export const getSwitchInputWrapperStyles = (size: 'sm' | 'md' | 'lg' = 'md') => {
  const baseStyles = switchNativeStyles.switchInput;
  const sizeStyles = getSwitchSizeStyles(size);

  return {
    ...baseStyles,
    ...sizeStyles,
  };
};

/**
 * Get slider styles
 */
export const getSwitchSliderStyles = (checked: boolean = false, disabled: boolean = false, size: 'sm' | 'md' | 'lg' = 'md') => {
  const baseStyles = switchNativeStyles.switchSlider;
  const sizeStyles = getSwitchSliderRadiusStyles(size);
  const stateStyles = getSwitchSliderStateStyles(checked, disabled);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get thumb styles
 */
export const getSwitchThumbStyles = (checked: boolean = false, size: 'sm' | 'md' | 'lg' = 'md') => {
  const baseStyles = switchNativeStyles.switchSliderBefore;
  const sizeStyles = getSwitchThumbSizeStyles(size);
  const transformStyles = getSwitchThumbTransformStyles(checked, size);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...transformStyles,
  };
};
