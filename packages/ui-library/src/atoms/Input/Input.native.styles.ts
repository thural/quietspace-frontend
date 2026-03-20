/**
 * Input Native Styles
 *
 * React Native + Unistyles styles for Input component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Input Native Styles
 * 
 * Comprehensive styling system for input components
 * using React Native + Unistyles for native performance.
 */
export const inputNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base input container styles
   */
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.background.primary,
    borderColor: theme.colors.border.primary,
    minHeight: 44, // iOS touch target minimum
  },

  /**
   * Input container styles - focused state
   */
  inputContainerFocused: {
    borderColor: theme.colors.primary.main,
    borderWidth: 2,
  },

  /**
   * Input container styles - error state
   */
  inputContainerError: {
    borderColor: theme.colors.error.main,
    backgroundColor: theme.colors.error.surface,
  },

  /**
   * Input container styles - disabled state
   */
  inputContainerDisabled: {
    backgroundColor: theme.colors.background.disabled,
    borderColor: theme.colors.border.disabled,
    opacity: 0.6,
  },

  /**
   * Input text field styles
   */
  input: {
    flex: 1,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
    fontFamily: theme.typography.fontFamily.primary,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },

  /**
   * Input text styles - multiline
   */
  inputMultiline: {
    textAlignVertical: 'top',
    minHeight: 80,
  },

  /**
   * Input text styles - disabled
   */
  inputDisabled: {
    color: theme.colors.text.disabled,
  },

  /**
   * Input text styles - placeholder
   */
  inputPlaceholder: {
    color: theme.colors.text.secondary,
  },

  /**
   * Size variants - small
   */
  inputSm: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    minHeight: 36,
  },

  /**
   * Size variants - medium (default)
   */
  inputMd: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    minHeight: 44,
  },

  /**
   * Size variants - large
   */
  inputLg: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    minHeight: 52,
  },

  /**
   * Variant styles - outlined
   */
  inputOutlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.border.primary,
  },

  /**
   * Variant styles - filled
   */
  inputFilled: {
    backgroundColor: theme.colors.background.secondary,
    borderWidth: 0,
  },

  /**
   * Variant styles - underlined
   */
  inputUnderlined: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.primary,
    borderRadius: 0,
    paddingHorizontal: 0,
  },

  /**
   * Label styles
   */
  label: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },

  /**
   * Label styles - required
   */
  labelRequired: {
    color: theme.colors.error.main,
  },

  /**
   * Label styles - disabled
   */
  labelDisabled: {
    color: theme.colors.text.disabled,
  },

  /**
   * Helper text styles
   */
  helperText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  },

  /**
   * Helper text styles - error
   */
  helperTextError: {
    color: theme.colors.error.main,
  },

  /**
   * Error text styles
   */
  errorText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.error.main,
    marginTop: theme.spacing.xs,
  },

  /**
   * Character count styles
   */
  characterCount: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
    textAlign: 'right',
  },

  /**
   * Character count styles - error
   */
  characterCountError: {
    color: theme.colors.error.main,
  },

  /**
   * Start adornment container
   */
  startAdornment: {
    marginRight: theme.spacing.sm,
  },

  /**
   * End adornment container
   */
  endAdornment: {
    marginLeft: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },

  /**
   * Loading indicator styles
   */
  loadingIndicator: {
    marginLeft: theme.spacing.sm,
  },

  /**
   * Clear button styles
   */
  clearButton: {
    marginLeft: theme.spacing.sm,
    padding: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.background.secondary,
  },

  /**
   * Search icon styles
   */
  searchIcon: {
    marginRight: theme.spacing.sm,
    color: theme.colors.text.secondary,
  },

  /**
   * Password visibility toggle styles
   */
  passwordToggle: {
    marginLeft: theme.spacing.sm,
    padding: theme.spacing.xs,
  },

  /**
   * Input container with start adornment
   */
  inputWithStartAdornment: {
    paddingLeft: theme.spacing.sm,
  },

  /**
   * Input container with end adornment
   */
  inputWithEndAdornment: {
    paddingRight: theme.spacing.sm,
  },

  /**
   * Input container with both adornments
   */
  inputWithBothAdornments: {
    paddingHorizontal: theme.spacing.sm,
  },

  /**
   * Success state styles
   */
  inputSuccess: {
    borderColor: theme.colors.success.main,
    backgroundColor: theme.colors.success.surface,
  },

  /**
   * Warning state styles
   */
  inputWarning: {
    borderColor: theme.colors.warning.main,
    backgroundColor: theme.colors.warning.surface,
  },

  /**
   * Info state styles
   */
  inputInfo: {
    borderColor: theme.colors.info.main,
    backgroundColor: theme.colors.info.surface,
  },

  /**
   * Primary variant styles
   */
  inputPrimary: {
    borderColor: theme.colors.primary.main,
    backgroundColor: theme.colors.primary.surface,
  },

  /**
   * Secondary variant styles
   */
  inputSecondary: {
    borderColor: theme.colors.secondary.main,
    backgroundColor: theme.colors.secondary.surface,
  },

  /**
   * Full width styles
   */
  fullWidth: {
    width: '100%',
  },

  /**
   * Auto width styles
   */
  autoWidth: {
    width: 'auto',
  },

  /**
   * Fixed width styles
   */
  fixedWidth: (width: number) => ({
    width,
  }),

  /**
   * Responsive styles for different screen sizes
   */
  responsive: {
    small: {
      fontSize: theme.typography.fontSize.sm,
      minHeight: 40,
    },
    medium: {
      fontSize: theme.typography.fontSize.md,
      minHeight: 44,
    },
    large: {
      fontSize: theme.typography.fontSize.lg,
      minHeight: 48,
    },
  },

  /**
   * Animation styles
   */
  inputFocusAnimation: {
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Shake animation for errors
   */
  shakeAnimation: {
    animation: 'shake 0.5s ease-in-out',
  },

  /**
   * Pulse animation for loading
   */
  pulseAnimation: {
    animation: 'pulse 1.5s ease-in-out infinite',
  },

  /**
   * Accessibility styles
   */
  highContrast: {
    borderWidth: 2,
    borderColor: theme.colors.text.primary,
  },

  /**
   * Dark mode styles
   */
  darkMode: {
    backgroundColor: theme.colors.background.primary,
    borderColor: theme.colors.border.primary,
    color: theme.colors.text.primary,
  },

  /**
   * Light mode styles
   */
  lightMode: {
    backgroundColor: theme.colors.background.primary,
    borderColor: theme.colors.border.primary,
    color: theme.colors.text.primary,
  },

  /**
   * Platform-specific styles - iOS
   */
  ios: {
    letterSpacing: 0.5,
    includeFontPadding: false,
  },

  /**
   * Platform-specific styles - Android
   */
  android: {
    includeFontPadding: false,
    textAlignVertical: 'center',
  },

  /**
   * Web-specific styles (for React Native Web)
   */
  web: {
    outline: 'none',
    fontFamily: theme.typography.fontFamily.primary,
  },

  /**
   * Focus ring styles for web
   */
  focusRing: {
    ':focus': {
      outline: `2px solid ${theme.colors.primary.main}`,
      outlineOffset: 2,
    },
  },

  /**
   * Hover styles for web
   */
  hoverStyles: {
    ':hover': {
      borderColor: theme.colors.primary.light,
    },
  },

  /**
   * Active styles for web
   */
  activeStyles: {
    ':active': {
      backgroundColor: theme.colors.primary.surface,
    },
  },

  /**
   * Disabled hover styles for web
   */
  disabledHover: {
    ':hover': {
      cursor: 'not-allowed',
      borderColor: theme.colors.border.disabled,
    },
  },

  /**
   * Input group container
   */
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },

  /**
   * Input group item
   */
  inputGroupItem: {
    flex: 1,
  },

  /**
   * Input group separator
   */
  inputGroupSeparator: {
    width: 1,
    backgroundColor: theme.colors.border.primary,
    marginHorizontal: theme.spacing.xs,
  },

  /**
   * Input prefix styles
   */
  inputPrefix: {
    marginRight: theme.spacing.sm,
    color: theme.colors.text.secondary,
    fontSize: theme.typography.fontSize.md,
  },

  /**
   * Input suffix styles
   */
  inputSuffix: {
    marginLeft: theme.spacing.sm,
    color: theme.colors.text.secondary,
    fontSize: theme.typography.fontSize.md,
  },

  /**
   * Input with icon styles
   */
  inputWithIcon: {
    paddingLeft: theme.spacing.xl,
  },

  /**
   * Input icon styles
   */
  inputIcon: {
    position: 'absolute',
    left: theme.spacing.md,
    top: '50%',
    transform: [{ translateY: -12 }],
    color: theme.colors.text.secondary,
  },

  /**
   * Input with clear button styles
   */
  inputWithClearButton: {
    paddingRight: theme.spacing.xl,
  },

  /**
   * Clear button icon styles
   */
  clearButtonIcon: {
    position: 'absolute',
    right: theme.spacing.md,
    top: '50%',
    transform: [{ translateY: -12 }],
    color: theme.colors.text.secondary,
  },

  /**
   * Validation icon styles
   */
  validationIcon: {
    position: 'absolute',
    right: theme.spacing.md,
    top: '50%',
    transform: [{ translateY: -12 }],
  },

  /**
   * Success validation icon
   */
  successIcon: {
    color: theme.colors.success.main,
  },

  /**
   * Error validation icon
   */
  errorIcon: {
    color: theme.colors.error.main,
  },

  /**
   * Warning validation icon
   */
  warningIcon: {
    color: theme.colors.warning.main,
  },

  /**
   * Info validation icon
   */
  infoIcon: {
    color: theme.colors.info.main,
  },

  /**
   * Search input specific styles
   */
  searchInput: {
    paddingLeft: theme.spacing.xl,
  },

  /**
   * Search input icon styles
   */
  searchInputIcon: {
    position: 'absolute',
    left: theme.spacing.md,
    top: '50%',
    transform: [{ translateY: -12 }],
    color: theme.colors.text.secondary,
  },

  /**
   * Number input specific styles
   */
  numberInput: {
    textAlign: 'center',
  },

  /**
   * Password input specific styles
   */
  passwordInput: {
    letterSpacing: 2,
  },

  /**
   * Email input specific styles
   */
  emailInput: {
    keyboardType: 'email-address',
    autoCapitalize: 'none',
    autoCorrect: false,
  },

  /**
   * URL input specific styles
   */
  urlInput: {
    keyboardType: 'url',
    autoCapitalize: 'none',
    autoCorrect: false,
  },

  /**
   * Phone input specific styles
   */
  phoneInput: {
    keyboardType: 'phone-pad',
  },

  /**
   * Numeric input specific styles
   */
  numericInput: {
    keyboardType: 'numeric',
  },

  /**
   * Decimal input specific styles
   */
  decimalInput: {
    keyboardType: 'decimal-pad',
  },

  /**
   * Text area specific styles
   */
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: theme.spacing.md,
  },

  /**
   * Rich text input specific styles
   */
  richTextInput: {
    minHeight: 150,
    textAlignVertical: 'top',
    paddingTop: theme.spacing.md,
  },

  /**
   * Code input specific styles
   */
  codeInput: {
    fontFamily: theme.typography.fontFamily.monospace,
    backgroundColor: theme.colors.background.secondary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
  },

  /**
   * Markdown input specific styles
   */
  markdownInput: {
    fontFamily: theme.typography.fontFamily.monospace,
    minHeight: 120,
    textAlignVertical: 'top',
  },

  /**
   * RTL support styles
   */
  rtl: {
    flexDirection: 'row-reverse',
  },

  /**
   * RTL text alignment
   */
  rtlText: {
    textAlign: 'right',
  },

  /**
   * High contrast mode styles
   */
  highContrastMode: {
    borderWidth: 2,
    borderColor: theme.colors.text.primary,
    backgroundColor: theme.colors.background.primary,
    color: theme.colors.text.primary,
  },

  /**
   * Reduced motion styles
   */
  reducedMotion: {
    transition: 'none',
    animation: 'none',
  },

  /**
   * Large text styles
   */
  largeText: {
    fontSize: theme.typography.fontSize.xl,
    minHeight: 56,
  },

  /**
   * Extra large text styles
   */
  extraLargeText: {
    fontSize: theme.typography.fontSize['2xl'],
    minHeight: 64,
  },
}));

/**
 * Dynamic style generator for responsive sizing
 */
export const getInputSizeStyles = (size: 'sm' | 'md' | 'lg') => {
  switch (size) {
    case 'sm':
      return {
        container: inputNativeStyles.inputSm,
        text: { fontSize: 14 },
      };
    case 'md':
      return {
        container: inputNativeStyles.inputMd,
        text: { fontSize: 16 },
      };
    case 'lg':
      return {
        container: inputNativeStyles.inputLg,
        text: { fontSize: 18 },
      };
    default:
      return {
        container: inputNativeStyles.inputMd,
        text: { fontSize: 16 },
      };
  }
};

/**
 * Dynamic style generator for variants
 */
export const getInputVariantStyles = (variant: 'outlined' | 'filled' | 'underlined') => {
  switch (variant) {
    case 'outlined':
      return inputNativeStyles.inputOutlined;
    case 'filled':
      return inputNativeStyles.inputFilled;
    case 'underlined':
      return inputNativeStyles.inputUnderlined;
    default:
      return inputNativeStyles.inputOutlined;
  }
};

/**
 * Dynamic style generator for states
 */
export const getInputStateStyles = (state: 'default' | 'focused' | 'error' | 'success' | 'warning' | 'info') => {
  switch (state) {
    case 'focused':
      return inputNativeStyles.inputContainerFocused;
    case 'error':
      return inputNativeStyles.inputContainerError;
    case 'success':
      return inputNativeStyles.inputSuccess;
    case 'warning':
      return inputNativeStyles.inputWarning;
    case 'info':
      return inputNativeStyles.inputInfo;
    default:
      return {};
  }
};

/**
 * Platform-specific style adjustments
 */
export const getPlatformSpecificStyles = () => {
  const { select } = UnistylesRuntime;

  if (select('web')) {
    return {
      input: inputNativeStyles.web,
      focusRing: inputNativeStyles.focusRing,
      hover: inputNativeStyles.hoverStyles,
      active: inputNativeStyles.activeStyles,
    };
  }

  if (select('ios')) {
    return {
      input: inputNativeStyles.ios,
    };
  }

  if (select('android')) {
    return {
      input: inputNativeStyles.android,
    };
  }

  return {};
};

/**
 * Accessibility style generator
 */
export const getAccessibilityStyles = (highContrast: boolean, largeText: boolean) => {
  const styles: any = {};

  if (highContrast) {
    Object.assign(styles, inputNativeStyles.highContrastMode);
  }

  if (largeText) {
    Object.assign(styles, inputNativeStyles.largeText);
  }

  return styles;
};

export default inputNativeStyles;
