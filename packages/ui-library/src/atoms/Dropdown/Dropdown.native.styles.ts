/**
 * Dropdown Native Styles
 *
 * React Native + Unistyles styles for Dropdown component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Dropdown Native Styles
 *
 * Comprehensive styling system for dropdown components
 * using React Native + Unistyles for native performance.
 */
export const dropdownNativeStyles = StyleSheet.create({
  /**
   * Base dropdown container styles
   */
  dropdownContainer: {
    position: 'relative' as any,
    display: 'flex' as any,
    flexDirection: 'column' as any,
    alignItems: 'flex-start' as any,
    justifyContent: 'flex-start' as any,
  },

  /**
   * Dropdown trigger styles
   */
  dropdownTrigger: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'space-between' as any,
    borderWidth: 1,
    borderColor: ColorTokens.border,
    borderRadius: RadiusTokens.md,
    backgroundColor: ColorTokens.background,
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    minHeight: 44,
    cursor: 'pointer' as any,
  },

  /**
   * Dropdown trigger xs size
   */
  dropdownTriggerXs: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.xs,
    minHeight: 32,
    fontSize: TypographyTokens.caption.fontSize,
  },

  /**
   * Dropdown trigger sm size
   */
  dropdownTriggerSm: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.sm,
    minHeight: 36,
    fontSize: TypographyTokens.bodySmall.fontSize,
  },

  /**
   * Dropdown trigger lg size
   */
  dropdownTriggerLg: {
    paddingHorizontal: SpacingTokens.lg,
    paddingVertical: SpacingTokens.md,
    minHeight: 52,
    fontSize: TypographyTokens.bodyLarge.fontSize,
  },

  /**
   * Dropdown trigger xl size
   */
  dropdownTriggerXl: {
    paddingHorizontal: SpacingTokens.xl,
    paddingVertical: SpacingTokens.lg,
    minHeight: 60,
    fontSize: TypographyTokens.h4.fontSize,
  },

  /**
   * Dropdown trigger outlined variant
   */
  dropdownTriggerOutlined: {
    backgroundColor: 'transparent',
    borderWidth: 2,
  },

  /**
   * Dropdown trigger filled variant
   */
  dropdownTriggerFilled: {
    backgroundColor: ColorTokens.backgroundLight,
    borderWidth: 1,
  },

  /**
   * Dropdown trigger minimal variant
   */
  dropdownTriggerMinimal: {
    borderWidth: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
  },

  /**
   * Dropdown trigger focused state
   */
  dropdownTriggerFocused: {
    borderColor: ColorTokens.primary,
    borderWidth: 2,
  },

  /**
   * Dropdown trigger disabled state
   */
  dropdownTriggerDisabled: {
    backgroundColor: ColorTokens.disabled,
    borderColor: ColorTokens.disabled,
    color: ColorTokens.textSecondary,
    opacity: 0.6,
    cursor: 'not-allowed' as any,
  },

  /**
   * Dropdown trigger error state
   */
  dropdownTriggerError: {
    borderColor: ColorTokens.error,
    borderWidth: 2,
  },

  /**
   * Dropdown trigger text styles
   */
  dropdownTriggerText: {
    flex: 1,
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    lineHeight: TypographyTokens.body.lineHeight,
    color: ColorTokens.textPrimary,
    textAlign: 'left' as any,
  },

  /**
   * Dropdown trigger placeholder styles
   */
  dropdownTriggerPlaceholder: {
    color: ColorTokens.textSecondary,
    fontStyle: 'italic' as any,
  },

  /**
   * Dropdown clear button styles
   */
  dropdownClearButton: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: ColorTokens.backgroundLight,
    color: ColorTokens.textSecondary,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: SpacingTokens.sm,
    cursor: 'pointer' as any,
  },

  /**
   * Dropdown arrow styles
   */
  dropdownArrow: {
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
    marginLeft: SpacingTokens.sm,
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Dropdown arrow xs size
   */
  dropdownArrowXs: {
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 4,
  },

  /**
   * Dropdown arrow sm size
   */
  dropdownArrowSm: {
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 5,
  },

  /**
   * Dropdown arrow lg size
   */
  dropdownArrowLg: {
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 7,
  },

  /**
   * Dropdown arrow xl size
   */
  dropdownArrowXl: {
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
  },

  /**
   * Dropdown arrow disabled state
   */
  dropdownArrowDisabled: {
    borderTopColor: ColorTokens.disabled,
    opacity: 0.6,
  },

  /**
   * Dropdown arrow open state
   */
  dropdownArrowOpen: {
    transform: [{ rotate: '180deg' }],
  },

  /**
   * Dropdown menu styles
   */
  dropdownMenu: {
    position: 'absolute' as any,
    top: '100%',
    left: 0,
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
    minWidth: 200,
    maxHeight: 300,
    opacity: 0,
    transform: [{ translateY: -10 }],
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Dropdown menu bottom-left position
   */
  dropdownMenuBottomLeft: {
    top: '100%',
    left: 0,
  },

  /**
   * Dropdown menu bottom-right position
   */
  dropdownMenuBottomRight: {
    top: '100%',
    right: 0,
    left: 'auto',
  },

  /**
   * Dropdown menu top-left position
   */
  dropdownMenuTopLeft: {
    bottom: '100%',
    top: 'auto',
    left: 0,
  },

  /**
   * Dropdown menu top-right position
   */
  dropdownMenuTopRight: {
    bottom: '100%',
    top: 'auto',
    right: 0,
    left: 'auto',
  },

  /**
   * Dropdown menu center position
   */
  dropdownMenuCenter: {
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
  },

  /**
   * Dropdown menu open state
   */
  dropdownMenuOpen: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },

  /**
   * Dropdown search styles
   */
  dropdownSearch: {
    padding: SpacingTokens.sm,
    borderBottomWidth: 1,
    borderBottomColor: ColorTokens.border,
    fontSize: TypographyTokens.body.fontSize,
    color: ColorTokens.textPrimary,
  },

  /**
   * Dropdown option styles
   */
  dropdownOption: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'flex-start' as any,
    padding: SpacingTokens.sm,
    fontSize: TypographyTokens.body.fontSize,
    fontWeight: TypographyTokens.body.fontWeight,
    lineHeight: TypographyTokens.body.lineHeight,
    color: ColorTokens.textPrimary,
    backgroundColor: 'transparent',
    transition: 'all 0.2s ease-in-out',
    cursor: 'pointer' as any,
  },

  /**
   * Dropdown option disabled state
   */
  dropdownOptionDisabled: {
    color: ColorTokens.disabled,
    opacity: 0.6,
    cursor: 'not-allowed' as any,
  },

  /**
   * Dropdown option selected state
   */
  dropdownOptionSelected: {
    backgroundColor: ColorTokens.primary,
    color: ColorTokens.white,
  },

  /**
   * Dropdown option checkbox styles
   */
  dropdownOptionCheckbox: {
    width: 16,
    height: 16,
    borderWidth: 2,
    borderColor: ColorTokens.border,
    borderRadius: 2,
    backgroundColor: ColorTokens.background,
    marginRight: SpacingTokens.sm,
  },

  /**
   * Dropdown option checkbox checked state
   */
  dropdownOptionCheckboxChecked: {
    backgroundColor: ColorTokens.primary,
    borderColor: ColorTokens.primary,
  },

  /**
   * Dropdown option checkbox checkmark styles
   */
  dropdownOptionCheckboxCheckmark: {
    width: 8,
    height: 8,
    backgroundColor: ColorTokens.white,
    borderRadius: 1,
  },

  /**
   * Dropdown option icon styles
   */
  dropdownOptionIcon: {
    marginRight: SpacingTokens.sm,
  },

  /**
   * Dropdown option text styles
   */
  dropdownOptionText: {
    flex: 1,
  },

  /**
   * Dropdown option description styles
   */
  dropdownOptionDescription: {
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    color: ColorTokens.textSecondary,
    marginTop: 2,
  },

  /**
   * Dropdown option description selected state
   */
  dropdownOptionDescriptionSelected: {
    color: ColorTokens.white,
    opacity: 0.9,
  },

  /**
   * Dropdown group styles
   */
  dropdownGroup: {
    padding: SpacingTokens.sm,
    fontSize: TypographyTokens.bodySmall.fontSize,
    fontWeight: TypographyTokens.bodySmall.fontWeight,
    lineHeight: TypographyTokens.bodySmall.lineHeight,
    color: ColorTokens.textSecondary,
    backgroundColor: ColorTokens.backgroundLight,
    borderBottomWidth: 1,
    borderBottomColor: ColorTokens.border,
  },

  /**
   * Dropdown loading state styles
   */
  dropdownLoading: {
    display: 'flex' as any,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
    minHeight: 44,
  },

  /**
   * Dropdown loading placeholder styles
   */
  dropdownLoadingPlaceholder: {
    width: '100%',
    height: 44,
    backgroundColor: ColorTokens.disabled,
    borderRadius: RadiusTokens.md,
  },

  /**
   * Dropdown focus indicator styles
   */
  dropdownFocusIndicator: {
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
  dropdownSrOnly: {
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
   * Interactive dropdown styles
   */
  dropdownInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hovered dropdown styles
   */
  dropdownHovered: {
    opacity: 0.8,
  },

  /**
   * Error fallback styles
   */
  dropdownErrorFallback: {
    backgroundColor: ColorTokens.error,
    color: ColorTokens.white,
    padding: SpacingTokens.sm,
    borderRadius: RadiusTokens.md,
    alignItems: 'center' as any,
    justifyContent: 'center' as any,
  },
});

/**
 * Dynamic style generators for responsive dropdown styling
 */

/**
 * Get size styles
 */
export const getDropdownSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        paddingHorizontal: SpacingTokens.sm,
        paddingVertical: SpacingTokens.xs,
        minHeight: 32,
        fontSize: TypographyTokens.caption.fontSize,
      };
    case 'sm':
      return {
        paddingHorizontal: SpacingTokens.sm,
        paddingVertical: SpacingTokens.sm,
        minHeight: 36,
        fontSize: TypographyTokens.bodySmall.fontSize,
      };
    case 'lg':
      return {
        paddingHorizontal: SpacingTokens.lg,
        paddingVertical: SpacingTokens.md,
        minHeight: 52,
        fontSize: TypographyTokens.bodyLarge.fontSize,
      };
    case 'xl':
      return {
        paddingHorizontal: SpacingTokens.xl,
        paddingVertical: SpacingTokens.lg,
        minHeight: 60,
        fontSize: TypographyTokens.h4.fontSize,
      };
    default:
      return {
        paddingHorizontal: SpacingTokens.md,
        paddingVertical: SpacingTokens.sm,
        minHeight: 44,
        fontSize: TypographyTokens.body.fontSize,
      };
  }
};

/**
 * Get variant styles
 */
export const getDropdownVariantStyles = (variant: 'default' | 'outlined' | 'filled' | 'minimal' = 'default') => {
  switch (variant) {
    case 'outlined':
      return {
        backgroundColor: 'transparent',
        borderWidth: 2,
      };
    case 'filled':
      return {
        backgroundColor: ColorTokens.backgroundLight,
        borderWidth: 1,
      };
    case 'minimal':
      return {
        borderWidth: 0,
        backgroundColor: 'transparent',
        paddingHorizontal: 0,
        paddingVertical: 0,
      };
    default:
      return {
        backgroundColor: ColorTokens.background,
        borderWidth: 1,
      };
  }
};

/**
 * Get position styles
 */
export const getDropdownPositionStyles = (position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center' = 'bottom-left') => {
  switch (position) {
    case 'bottom-left':
      return {
        top: '100%',
        left: 0,
      };
    case 'bottom-right':
      return {
        top: '100%',
        right: 0,
        left: 'auto',
      };
    case 'top-left':
      return {
        bottom: '100%',
        top: 'auto',
        left: 0,
      };
    case 'top-right':
      return {
        bottom: '100%',
        top: 'auto',
        right: 0,
        left: 'auto',
      };
    case 'center':
      return {
        top: '50%',
        left: '50%',
        transform: [{ translateX: -50 }, { translateY: -50 }],
      };
    default:
      return {
        top: '100%',
        left: 0,
      };
  }
};

/**
 * Get arrow size styles
 */
export const getDropdownArrowSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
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
 * Get trigger state styles
 */
export const getDropdownTriggerStateStyles = (focused: boolean = false, disabled: boolean = false, hasError: boolean = false) => {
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
export const getDropdownArrowStateStyles = (disabled: boolean = false, isOpen: boolean = false) => {
  const styles: any = {};

  if (disabled) {
    styles.borderTopColor = ColorTokens.disabled;
    styles.opacity = 0.6;
  } else {
    styles.borderTopColor = ColorTokens.textSecondary;
  }

  if (isOpen) {
    styles.transform = [{ rotate: '180deg' }];
  }

  return styles;
};

/**
 * Get option state styles
 */
export const getDropdownOptionStateStyles = (selected: boolean = false, disabled: boolean = false) => {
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
export const getDropdownStateStyles = (hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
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
export const getDropdownContainerStyles = (disabled: boolean = false) => {
  return {
    ...dropdownNativeStyles.dropdownContainer,
    ...(disabled ? { opacity: 0.6 } : {}),
  };
};

/**
 * Get trigger styles
 */
export const getDropdownTriggerStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', variant: 'default' | 'outlined' | 'filled' | 'minimal' = 'default', focused: boolean = false, disabled: boolean = false, hasError: boolean = false) => {
  const baseStyles = dropdownNativeStyles.dropdownTrigger;
  const sizeStyles = getDropdownSizeStyles(size);
  const variantStyles = getDropdownVariantStyles(variant);
  const stateStyles = getDropdownTriggerStateStyles(focused, disabled, hasError);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...variantStyles,
    ...stateStyles,
  };
};

/**
 * Get arrow styles
 */
export const getDropdownArrowStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', disabled: boolean = false, isOpen: boolean = false) => {
  const baseStyles = dropdownNativeStyles.dropdownArrow;
  const sizeStyles = getDropdownArrowSizeStyles(size);
  const stateStyles = getDropdownArrowStateStyles(disabled, isOpen);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get menu styles
 */
export const getDropdownMenuStyles = (position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center' = 'bottom-left', isOpen: boolean = false) => {
  const baseStyles = dropdownNativeStyles.dropdownMenu;
  const positionStyles = getDropdownPositionStyles(position);
  const stateStyles = isOpen ? dropdownNativeStyles.dropdownMenuOpen : {};

  return {
    ...baseStyles,
    ...positionStyles,
    ...stateStyles,
  };
};

/**
 * Get option styles
 */
export const getDropdownOptionStyles = (selected: boolean = false, disabled: boolean = false) => {
  const baseStyles = dropdownNativeStyles.dropdownOption;
  const stateStyles = getDropdownOptionStateStyles(selected, disabled);

  return {
    ...baseStyles,
    ...stateStyles,
  };
};
