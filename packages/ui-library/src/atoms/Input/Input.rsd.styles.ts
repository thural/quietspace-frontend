/**
 * Input Consolidated RSD Styles
 *
 * Consolidated React Strict DOM styles using css.create with library-agnostic tokens.
 * Merges universal styles from both native and RSD implementations.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ThemeTokens from core theming for universal styling.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create consolidated RSD styles for Input component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base input container styles (consolidated from native + RSD)
  inputContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md + "px",
    paddingVertical: theme.spacing.sm + "px",
    backgroundColor: theme.colors.background,
    minHeight: '44px',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
    outline: 'none',
    boxSizing: 'border-box',
  },

  // Base input field styles (consolidated from native + RSD)
  input: {
    flex: 1,
    fontSize: theme.typography.fontSizeMd,
    color: theme.colors.textPrimary,
    fontFamily: theme.typography.fontFamilyPrimary,
    backgroundColor: 'transparent',
    border: 'none',
    outline: 'none',
    padding: 0,
    margin: 0,
  },

  // Input container states (consolidated from native)
  inputContainerFocused: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    boxShadow: `0 0 0 2px ${theme.colors.primary}20`,
  },

  inputContainerError: {
    borderColor: theme.colors.error,
    backgroundColor: theme.colors.error + '10',
  },

  inputContainerDisabled: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    opacity: 0.6,
    cursor: 'not-allowed',
  },

  // Input text states (from native)
  inputDisabled: {
    color: theme.colors.textMuted,
    cursor: 'not-allowed',
  },

  inputPlaceholder: {
    color: theme.colors.textSecondary,
  },

  // Size variants (consolidated from native + RSD)
  inputSm: {
    paddingHorizontal: theme.spacing.sm + "px",
    paddingVertical: theme.spacing.xs + "px",
    minHeight: '36px',
    fontSize: theme.typography.fontSizeSm,
  },

  inputMd: {
    paddingHorizontal: theme.spacing.md + "px",
    paddingVertical: theme.spacing.sm + "px",
    minHeight: '44px',
    fontSize: theme.typography.fontSizeMd,
  },

  inputLg: {
    paddingHorizontal: theme.spacing.lg + "px",
    paddingVertical: theme.spacing.md + "px",
    minHeight: '52px',
    fontSize: theme.typography.fontSizeLg,
  },

  // Variant styles (consolidated from native + RSD)
  inputOutlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.border,
    '&:hover': {
      borderColor: theme.colors.primary,
    },
    '&:focus': {
      borderColor: theme.colors.primary,
      boxShadow: `0 0 0 2px ${theme.colors.primary}20`,
    },
  },

  inputFilled: {
    backgroundColor: theme.colors.surface,
    borderWidth: 0,
    '&:hover': {
      backgroundColor: theme.colors.primary + '10',
    },
    '&:focus': {
      backgroundColor: theme.colors.primary + '10',
      borderColor: theme.colors.primary,
      borderWidth: 1,
    },
  },

  inputUnderlined: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    borderRadius: '0',
    paddingHorizontal: '0',
    '&:hover': {
      borderBottomColor: theme.colors.primary,
    },
    '&:focus': {
      borderBottomColor: theme.colors.primary,
      borderBottomWidth: 2,
    },
  },

  // Label styles (from native)
  label: {
    display: 'block',
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs + "px",
  },

  labelRequired: {
    color: theme.colors.error,
  },

  labelDisabled: {
    color: theme.colors.textMuted,
  },

  // Helper text styles (from native)
  helperText: {
    fontSize: theme.typography.fontSizeXs,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs + "px",
  },

  helperTextError: {
    color: theme.colors.error,
  },

  // Error text styles (from native)
  errorText: {
    fontSize: theme.typography.fontSizeXs,
    color: theme.colors.error,
    marginTop: theme.spacing.xs + "px",
  },

  // Character count styles (from native)
  characterCount: {
    fontSize: theme.typography.fontSizeXs,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs + "px",
    textAlign: 'right',
  },

  characterCountError: {
    color: theme.colors.error,
  },

  // Adornment styles (from native)
  startAdornment: {
    marginRight: theme.spacing.sm + "px",
  },

  endAdornment: {
    marginLeft: theme.spacing.sm + "px",
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Input with adornments (from native)
  inputWithStartAdornment: {
    paddingLeft: theme.spacing.sm + "px",
  },

  inputWithEndAdornment: {
    paddingRight: theme.spacing.sm + "px",
  },

  inputWithBothAdornments: {
    paddingHorizontal: theme.spacing.sm + "px",
  },

  // State styles (consolidated from native)
  inputSuccess: {
    borderColor: theme.colors.success,
    backgroundColor: theme.colors.success + '10',
  },

  inputWarning: {
    borderColor: theme.colors.warning,
    backgroundColor: theme.colors.warning + '10',
  },

  inputInfo: {
    borderColor: theme.colors.info,
    backgroundColor: theme.colors.info + '10',
  },

  // Multiline styles (from native)
  inputMultiline: {
    minHeight: '80px',
    textAlignVertical: 'top',
    paddingTop: theme.spacing.md + "px",
    resize: 'vertical',
  },

  // Loading and interaction states (from native)
  loadingIndicator: {
    marginLeft: theme.spacing.sm + "px",
  },

  loading: {
    opacity: 0.7,
    pointerEvents: 'none',
  },

  clearButton: {
    marginLeft: theme.spacing.sm + "px",
    padding: theme.spacing.xs + "px",
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surface,
  },

  // Icon styles (from native)
  searchIcon: {
    marginRight: theme.spacing.sm + "px",
    color: theme.colors.textSecondary,
  },

  passwordToggle: {
    marginLeft: theme.spacing.sm + "px",
    padding: theme.spacing.xs + "px",
  },

  // Width variants (from native)
  fullWidth: {
    width: '100%',
  },

  autoWidth: {
    width: 'auto',
  },

  // Accessibility styles (from native)
  highContrast: {
    borderWidth: 2,
    borderColor: theme.colors.textPrimary,
  },

  // Focus and interaction styles (consolidated from native + RSD)
  focusRing: {
    '&:focus': {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: 2,
    },
  },

  hoverStyles: {
    '&:hover': {
      borderColor: theme.colors.primary,
    },
  },

  activeStyles: {
    '&:active': {
      backgroundColor: theme.colors.primary + '10',
    },
  },

  disabledHover: {
    '&:hover': {
      cursor: 'not-allowed',
      borderColor: theme.colors.border,
    },
  },

  // Specialized input types (from native)
  searchInput: {
    paddingLeft: theme.spacing.xl + "px",
  },

  numberInput: {
    textAlign: 'center',
  },

  passwordInput: {
    letterSpacing: '2px',
  },

  textArea: {
    minHeight: '100px',
    textAlignVertical: 'top',
    paddingTop: theme.spacing.md + "px",
  },

  codeInput: {
    fontFamily: theme.typography.fontFamilyMono,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md + "px",
    borderRadius: theme.radius.md,
  },

  // Responsive styles (from native)
  responsive: {
    '@media (max-width: 640px)': {
      fontSize: theme.typography.fontSizeSm,
      minHeight: '40px',
    },
  },
});

/**
 * Dynamic styles for RSD Input component
 */
export const createRsdDynamicStyles = () => css.create({
  // Custom background color
  withBackgroundColor: (color: string) => ({
    backgroundColor: color,
  }),

  // Custom border color
  withBorderColor: (color: string) => ({
    borderColor: color,
  }),

  // Custom text color
  withTextColor: (color: string) => ({
    color: color,
  }),

  // Custom width
  withWidth: (width: string | number) => ({
    width: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom height
  withHeight: (height: string | number) => ({
    height: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom padding
  withPadding: (padding: string | number) => ({
    padding: typeof padding === 'number' ? `${padding}px` : padding,
  }),

  // Custom margin
  withMargin: (margin: string | number) => ({
    margin: typeof margin === 'number' ? `${margin}px` : margin,
  }),
});
