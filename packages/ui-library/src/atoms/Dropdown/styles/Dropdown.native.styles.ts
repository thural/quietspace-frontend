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
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Dropdown Native Styles
 *
 * Comprehensive styling system for dropdown components
 * using React Native + Unistyles for native performance.
 */
export const dropdownNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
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
    borderColor: theme.colors.border,
    borderRadius: theme.colors.radius.md,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.colors.spacing.md,
    paddingVertical: theme.colors.spacing.sm,
    minHeight: 44,
    cursor: 'pointer' as any,
  },

  /**
   * Dropdown trigger xs size
   */
  dropdownTriggerXs: {
    paddingHorizontal: theme.colors.spacing.sm,
    paddingVertical: theme.colors.spacing.xs,
    minHeight: 32,
    fontSize: theme.colors.typography.caption.fontSize,
  },

  /**
   * Dropdown trigger sm size
   */
  dropdownTriggerSm: {
    paddingHorizontal: theme.colors.spacing.sm,
    paddingVertical: theme.colors.spacing.sm,
    minHeight: 36,
    fontSize: theme.colors.typography.bodySmall.fontSize,
  },

  /**
   * Dropdown trigger lg size
   */
  dropdownTriggerLg: {
    paddingHorizontal: theme.colors.spacing.lg,
    paddingVertical: theme.colors.spacing.md,
    minHeight: 52,
    fontSize: theme.colors.typography.bodyLarge.fontSize,
  },

  /**
   * Dropdown trigger xl size
   */
  dropdownTriggerXl: {
    paddingHorizontal: theme.colors.spacing.xl,
    paddingVertical: theme.colors.spacing.lg,
    minHeight: 60,
    fontSize: theme.colors.typography.h4.fontSize,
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
    backgroundColor: theme.colors.backgroundLight,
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
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },

  /**
   * Dropdown trigger disabled state
   */
  dropdownTriggerDisabled: {
    backgroundColor: theme.colors.disabled,
    borderColor: theme.colors.disabled,
    color: theme.colors.textSecondary,
    opacity: 0.6,
    cursor: 'not-allowed' as any,
  },

  /**
   * Dropdown trigger error state
   */
  dropdownTriggerError: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },

  /**
   * Dropdown trigger text styles
   */
  dropdownTriggerText: {
    flex: 1,
    fontSize: theme.colors.typography.body.fontSize,
    fontWeight: theme.colors.typography.body.fontWeight,
    lineHeight: theme.colors.typography.body.lineHeight,
    color: theme.colors.textPrimary,
    textAlign: 'left' as any,
  },

  /**
   * Dropdown trigger placeholder styles
   */
  dropdownTriggerPlaceholder: {
    color: theme.colors.textSecondary,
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
    backgroundColor: theme.colors.backgroundLight,
    color: theme.colors.textSecondary,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: theme.colors.spacing.sm,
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
    borderTopColor: theme.colors.textSecondary,
    marginLeft: theme.colors.spacing.sm,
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
    borderTopColor: theme.colors.disabled,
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
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.colors.radius.md,
    shadowColor: theme.colors.shadow,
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
    padding: theme.colors.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    fontSize: theme.colors.typography.body.fontSize,
    color: theme.colors.textPrimary,
  },

  /**
   * Dropdown option styles
   */
  dropdownOption: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center' as any,
    justifyContent: 'flex-start' as any,
    padding: theme.colors.spacing.sm,
    fontSize: theme.colors.typography.body.fontSize,
    fontWeight: theme.colors.typography.body.fontWeight,
    lineHeight: theme.colors.typography.body.lineHeight,
    color: theme.colors.textPrimary,
    backgroundColor: 'transparent',
    transition: 'all 0.2s ease-in-out',
    cursor: 'pointer' as any,
  },

  /**
   * Dropdown option disabled state
   */
  dropdownOptionDisabled: {
    color: theme.colors.disabled,
    opacity: 0.6,
    cursor: 'not-allowed' as any,
  },

  /**
   * Dropdown option selected state
   */
  dropdownOptionSelected: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
  },

  /**
   * Dropdown option checkbox styles
   */
  dropdownOptionCheckbox: {
    width: 16,
    height: 16,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderRadius: 2,
    backgroundColor: theme.colors.background,
    marginRight: theme.colors.spacing.sm,
  },

  /**
   * Dropdown option checkbox checked state
   */
  dropdownOptionCheckboxChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  /**
   * Dropdown option checkbox checkmark styles
   */
  dropdownOptionCheckboxCheckmark: {
    width: 8,
    height: 8,
    backgroundColor: theme.colors.white,
    borderRadius: 1,
  },

  /**
   * Dropdown option icon styles
   */
  dropdownOptionIcon: {
    marginRight: theme.colors.spacing.sm,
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
    fontSize: theme.colors.typography.bodySmall.fontSize,
    fontWeight: theme.colors.typography.bodySmall.fontWeight,
    lineHeight: theme.colors.typography.bodySmall.lineHeight,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },

  /**
   * Dropdown option description selected state
   */
  dropdownOptionDescriptionSelected: {
    color: theme.colors.white,
    opacity: 0.9,
  },

  /**
   * Dropdown group styles
   */
  dropdownGroup: {
    padding: theme.colors.spacing.sm,
    fontSize: theme.colors.typography.bodySmall.fontSize,
    fontWeight: theme.colors.typography.bodySmall.fontWeight,
    lineHeight: theme.colors.typography.bodySmall.lineHeight,
    color: theme.colors.textSecondary,
    backgroundColor: theme.colors.backgroundLight,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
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
    backgroundColor: theme.colors.disabled,
    borderRadius: theme.colors.radius.md,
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
    borderColor: theme.colors.primary,
    borderRadius: theme.colors.radius.md,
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
    backgroundColor: theme.colors.error,
    color: theme.colors.white,
    padding: theme.colors.spacing.sm,
    borderRadius: theme.colors.radius.md,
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
export const getDropdownSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        paddingHorizontal: theme.colors.spacing.sm,
        paddingVertical: theme.colors.spacing.xs,
        minHeight: 32,
        fontSize: theme.colors.typography.caption.fontSize,
      };
    case 'sm':
      return {
        paddingHorizontal: theme.colors.spacing.sm,
        paddingVertical: theme.colors.spacing.sm,
        minHeight: 36,
        fontSize: theme.colors.typography.bodySmall.fontSize,
      };
    case 'lg':
      return {
        paddingHorizontal: theme.colors.spacing.lg,
        paddingVertical: theme.colors.spacing.md,
        minHeight: 52,
        fontSize: theme.colors.typography.bodyLarge.fontSize,
      };
    case 'xl':
      return {
        paddingHorizontal: theme.colors.spacing.xl,
        paddingVertical: theme.colors.spacing.lg,
        minHeight: 60,
        fontSize: theme.colors.typography.h4.fontSize,
      };
    default:
      return {
        paddingHorizontal: theme.colors.spacing.md,
        paddingVertical: theme.colors.spacing.sm,
        minHeight: 44,
        fontSize: theme.colors.typography.body.fontSize,
      };
  }
};

/**
 * Get variant styles
 */
export const getDropdownVariantStyles = (theme: ThemeTokens, variant: 'default' | 'outlined' | 'filled' | 'minimal' = 'default') => {
  switch (variant) {
    case 'outlined':
      return {
        backgroundColor: 'transparent',
        borderWidth: 2,
      };
    case 'filled':
      return {
        backgroundColor: theme.colors.backgroundLight,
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
        backgroundColor: theme.colors.background,
        borderWidth: 1,
      };
  }
};

export const getDropdownArrowSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        borderLeftWidth: 4,
        borderRightWidth: 4,
        borderTopWidth: 4,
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
 * Get position styles
 */
export const getDropdownPositionStyles = (theme: ThemeTokens, position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center' = 'bottom-left') => {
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
export const getDropdownTriggerStateStyles = (theme: ThemeTokens, focused: boolean = false, disabled: boolean = false, hasError: boolean = false) => {
  const styles: any = {};

  if (focused) {
    styles.borderColor = theme.colors.primary;
    styles.borderWidth = 2;
  } else {
    styles.borderColor = theme.colors.border;
    styles.borderWidth = 1;
  }

  if (disabled) {
    styles.backgroundColor = theme.colors.disabled;
    styles.borderColor = theme.colors.disabled;
    styles.color = theme.colors.textSecondary;
    styles.opacity = 0.6;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 2;
  }

  return styles;
};

/**
 * Get arrow state styles
 */
export const getDropdownArrowStateStyles = (theme: ThemeTokens, disabled: boolean = false, isOpen: boolean = false) => {
  const styles: any = {};

  if (disabled) {
    styles.borderTopColor = theme.colors.disabled;
    styles.opacity = 0.6;
  } else {
    styles.borderTopColor = theme.colors.textSecondary;
  }

  if (isOpen) {
    styles.transform = [{ rotate: '180deg' }];
  }

  return styles;
};

/**
 * Get option state styles
 */
export const getDropdownOptionStateStyles = (theme: ThemeTokens, selected: boolean = false, disabled: boolean = false) => {
  const styles: any = {};

  if (disabled) {
    styles.color = theme.colors.disabled;
    styles.opacity = 0.6;
  } else if (selected) {
    styles.backgroundColor = theme.colors.primary;
    styles.color = theme.colors.white;
  } else {
    styles.backgroundColor = 'transparent';
    styles.color = theme.colors.textPrimary;
  }

  return styles;
};

/**
 * Get state styles
 */
export const getDropdownStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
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
export const getDropdownContainerStyles = (theme: ThemeTokens, disabled: boolean = false) => {
  const styles = dropdownNativeStyles(theme);
  return {
    ...styles.dropdownContainer,
    ...(disabled ? styles.dropdownTriggerDisabled : {}),
  };
};

/**
 * Get trigger styles
 */
export const getDropdownTriggerStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', variant: 'default' | 'outlined' | 'filled' | 'minimal' = 'default', focused: boolean = false, disabled: boolean = false, hasError: boolean = false) => {
  const styles = dropdownNativeStyles(theme);
  const baseStyles = styles.dropdownTrigger;
  const sizeStyles = getDropdownSizeStyles(theme, size);
  const variantStyles = getDropdownVariantStyles(theme, variant);
  const stateStyles = getDropdownTriggerStateStyles(theme, focused, disabled, hasError);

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
export const getDropdownArrowStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md', disabled: boolean = false, isOpen: boolean = false) => {
  const styles = dropdownNativeStyles(theme);
  const baseStyles = styles.dropdownArrow;
  const sizeStyles = getDropdownArrowSizeStyles(theme, size);
  const stateStyles = getDropdownArrowStateStyles(theme, disabled, isOpen);

  return {
    ...baseStyles,
    ...sizeStyles,
    ...stateStyles,
  };
};

/**
 * Get menu styles
 */
export const getDropdownMenuStyles = (theme: ThemeTokens, position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center' = 'bottom-left', isOpen: boolean = false) => {
  const styles = dropdownNativeStyles(theme);
  const baseStyles = styles.dropdownMenu;
  const positionStyles = getDropdownPositionStyles(theme, position);
  const stateStyles = isOpen ? styles.dropdownMenuOpen : {};

  return {
    ...baseStyles,
    ...positionStyles,
    ...stateStyles,
  };
};

/**
 * Get option styles
 */
export const getDropdownOptionStyles = (theme: ThemeTokens, selected: boolean = false, disabled: boolean = false) => {
  const styles = dropdownNativeStyles(theme);
  const baseStyles = styles.dropdownOption;
  const stateStyles = getDropdownOptionStateStyles(theme, selected, disabled);

  return {
    ...baseStyles,
    ...stateStyles,
  };
};
