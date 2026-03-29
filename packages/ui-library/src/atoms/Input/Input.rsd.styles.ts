/**
 * Input RSD Styles
 *
 * RSD styling using css.create() from react-strict-dom.
 * Uses library-agnostic token system for consistent theming.
 * Follows styling boundary rule: only css.create() in .rsd.tsx files.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * RSD input styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base input styles
  base: {
    display: 'block',
    width: '100%',
    padding: theme.spacing.sm + "px",
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSizeMd,
    fontFamily: 'inherit',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
    outline: 'none',
  },

  // Input variants
  outlined: {
    border: `1px solid ${theme.colors.border}`,
    '&:hover': {
      borderColor: theme.colors.primary,
    },
    '&:focus': {
      borderColor: theme.colors.primary,
      boxShadow: `0 0 0 2px ${theme.colors.primary}20`,
    },
  },

  filled: {
    border: '1px solid transparent',
    backgroundColor: theme.colors.surface,
    '&:hover': {
      backgroundColor: theme.colors.primaryHover,
    },
    '&:focus': {
      backgroundColor: theme.colors.primaryHover,
      borderColor: theme.colors.primary,
    },
  },

  underlined: {
    border: 'none',
    borderBottom: `2px solid ${theme.colors.border}`,
    borderRadius: '0',
    backgroundColor: 'transparent',
    '&:hover': {
      borderBottomColor: theme.colors.primary,
    },
    '&:focus': {
      borderBottomColor: theme.colors.primary,
    },
  },

  standard: {
    border: 'none',
    backgroundColor: 'transparent',
    borderBottom: `1px solid ${theme.colors.border}`,
    borderRadius: '0',
    '&:hover': {
      borderBottomColor: theme.colors.primary,
    },
    '&:focus': {
      borderBottomColor: theme.colors.primary,
      borderBottomWidth: '2px',
    },
  },

  // Input sizes
  sm: {
    padding: `${theme.spacing.xs + "px"} ${theme.spacing.sm + "px"}`,
    fontSize: theme.typography.fontSizeSm,
    minHeight: '32px',
  },

  md: {
    padding: theme.spacing.sm + "px",
    fontSize: theme.typography.fontSizeMd,
    minHeight: '40px',
  },

  lg: {
    padding: `${theme.spacing.sm + "px"} ${theme.spacing.md + "px"}`,
    fontSize: theme.typography.fontSizeLg,
    minHeight: '48px',
  },

  // Input states
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
    backgroundColor: theme.colors.surface,
    color: theme.colors.textMuted,
  },

  error: {
    borderColor: theme.colors.danger,
    '&:hover': {
      borderColor: theme.colors.dangerHover,
    },
    '&:focus': {
      borderColor: theme.colors.danger,
      boxShadow: `0 0 0 2px ${theme.colors.danger}20`,
    },
  },

  focused: {
    borderColor: theme.colors.primary,
    boxShadow: `0 0 0 2px ${theme.colors.primary}20`,
  },

  // Multiline input (textarea)
  multiline: {
    minHeight: '80px',
    resize: 'vertical',
  },

  // Character count styling
  characterCount: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs + "px",
    textAlign: 'right',
  },

  // Helper text styling
  helperText: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs + "px",
  },

  // Error text styling
  errorText: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.danger,
    marginTop: theme.spacing.xs + "px",
  },

  // Label styling
  label: {
    display: 'block',
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs + "px",
  },

  // Required indicator
  required: {
    color: theme.colors.danger,
  },

  // Adornment container
  adornmentContainer: {
    display: 'flex',
    alignItems: 'center',
  },

  // Start adornment
  startAdornment: {
    marginRight: theme.spacing.sm + "px",
  },

  // End adornment
  endAdornment: {
    marginLeft: theme.spacing.sm + "px",
  },

  // Loading state
  loading: {
    opacity: 0.7,
    pointerEvents: 'none',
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
