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
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Switch Native Styles
 *
 * Comprehensive styling system for switch components
 * using React Native + Unistyles for native performance.
 */
export const switchNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base switch container styles
   */
  switchContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  /**
   * Switch label styles
   */
  switchLabel: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.textPrimary,
    textAlign: 'left' as any,
  },

  /**
   * Small label styles
   */
  switchLabelSm: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: theme.typography.bodySmall.fontWeight,
    lineHeight: theme.typography.bodySmall.lineHeight,
  },

  /**
   * Large label styles
   */
  switchLabelLg: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.bodyLarge.fontWeight,
    lineHeight: theme.typography.bodyLarge.lineHeight,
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
    backgroundColor: theme.colors.border,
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
    backgroundColor: theme.colors.primary,
  },

  /**
   * Disabled slider styles
   */
  switchSliderDisabled: {
    backgroundColor: theme.colors.disabled,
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
    backgroundColor: theme.colors.white,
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
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
  },

  /**
   * Error state styles
   */
  switchError: {
    borderColor: theme.colors.error,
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
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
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
export const getSwitchSizeStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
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
export const getSwitchLabelSizeStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
  switch (size) {
    case 'sm':
      return {
        fontSize: theme.typography.bodySmall.fontSize,
        fontWeight: theme.typography.bodySmall.fontWeight,
        lineHeight: theme.typography.bodySmall.lineHeight,
      };
    case 'lg':
      return {
        fontSize: theme.typography.bodyLarge.fontSize,
        fontWeight: theme.typography.bodyLarge.fontWeight,
        lineHeight: theme.typography.bodyLarge.lineHeight,
      };
    default:
      return {
        fontSize: theme.typography.body.fontSize,
        fontWeight: theme.typography.body.fontWeight,
        lineHeight: theme.typography.body.lineHeight,
      };
  }
};

/**
 * Get slider radius styles
 */
export const getSwitchSliderRadiusStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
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
export const getSwitchThumbSizeStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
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
export const getSwitchThumbTransformStyles = (theme: ThemeTokens, checked: boolean = false, size: 'sm' | 'md' | 'lg' = 'md') => {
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
export const getSwitchSliderStateStyles = (theme: ThemeTokens, checked: boolean = false, disabled: boolean = false) => {
  const styles: any = {};

  if (checked) {
    styles.backgroundColor = theme.colors.primary;
  } else {
    styles.backgroundColor = theme.colors.border;
  }

  if (disabled) {
    styles.backgroundColor = theme.colors.disabled;
    styles.opacity = 0.6;
  }

  return styles;
};

/**
 * Get state styles
 */
export const getSwitchStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = theme.colors.primary;
    styles.borderRadius = theme.radius.sm;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 1;
  }

  return styles;
};

/**
 * Get container styles
 */
export const getSwitchContainerStyles = (theme: ThemeTokens, disabled: boolean = false) => {
  const styles = switchNativeStyles(theme);
  return {
    ...styles.switchContainer,
    ...(disabled ? styles.switchDisabled : {}),
  };
};

/**
 * Get label styles
 */
export const getSwitchLabelStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
  const styles = switchNativeStyles(theme);
  const baseStyles = styles.switchLabel;
  const sizeStyles = getSwitchLabelSizeStyles(theme, size);

  return {
    ...baseStyles,
    ...sizeStyles,
  };
};

/**
 * Get input wrapper styles
 */
export const getSwitchInputWrapperStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
  const styles = switchNativeStyles(theme);
  const baseStyles = styles.switchInput;
  const sizeStyles = getSwitchSizeStyles(theme, size);

  return {
    ...baseStyles,
    ...sizeStyles,
  };
};

/**
 * Get slider styles
 */
export const getSwitchSliderStyles = (theme: ThemeTokens, checked: boolean = false, disabled: boolean = false, size: 'sm' | 'md' | 'lg' = 'md') => {
  const styles = switchNativeStyles(theme);
  const baseStyles = styles.switchSlider;
  const sizeStyles = getSwitchSliderRadiusStyles(theme, size);
  const stateStyles = getSwitchSliderStateStyles(theme, checked, disabled);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get thumb styles
 */
export const getSwitchThumbStyles = (theme: ThemeTokens, checked: boolean = false, size: 'sm' | 'md' | 'lg' = 'md') => {
  const styles = switchNativeStyles(theme);
  const baseStyles = styles.switchSliderBefore;
  const sizeStyles = getSwitchThumbSizeStyles(theme, size);
  const transformStyles = getSwitchThumbTransformStyles(theme, checked, size);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...transformStyles,
  };
};
