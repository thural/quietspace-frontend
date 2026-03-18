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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../shared/themes/tokens';

/**
 * RSD input styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = () => css.create({
  // Base input styles
  base: {
    display: 'block',
    width: '100%',
    padding: SpacingTokens.sm,
    border: `1px solid ${ColorTokens.border}`,
    borderRadius: RadiusTokens.sm,
    backgroundColor: ColorTokens.background,
    color: ColorTokens.textPrimary,
    fontSize: TypographyTokens.fontSizeMd,
    fontFamily: 'inherit',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
    outline: 'none',
  },

  // Input variants
  outlined: {
    border: `1px solid ${ColorTokens.border}`,
    '&:hover': {
      borderColor: ColorTokens.primary,
    },
    '&:focus': {
      borderColor: ColorTokens.primary,
      boxShadow: `0 0 0 2px ${ColorTokens.primary}20`,
    },
  },

  filled: {
    border: '1px solid transparent',
    backgroundColor: ColorTokens.surface,
    '&:hover': {
      backgroundColor: ColorTokens.primaryHover,
    },
    '&:focus': {
      backgroundColor: ColorTokens.primaryHover,
      borderColor: ColorTokens.primary,
    },
  },

  underlined: {
    border: 'none',
    borderBottom: `2px solid ${ColorTokens.border}`,
    borderRadius: '0',
    backgroundColor: 'transparent',
    '&:hover': {
      borderBottomColor: ColorTokens.primary,
    },
    '&:focus': {
      borderBottomColor: ColorTokens.primary,
    },
  },

  standard: {
    border: 'none',
    backgroundColor: 'transparent',
    borderBottom: `1px solid ${ColorTokens.border}`,
    borderRadius: '0',
    '&:hover': {
      borderBottomColor: ColorTokens.primary,
    },
    '&:focus': {
      borderBottomColor: ColorTokens.primary,
      borderBottomWidth: '2px',
    },
  },

  // Input sizes
  sm: {
    padding: `${SpacingTokens.xs} ${SpacingTokens.sm}`,
    fontSize: TypographyTokens.fontSizeSm,
    minHeight: '32px',
  },

  md: {
    padding: SpacingTokens.sm,
    fontSize: TypographyTokens.fontSizeMd,
    minHeight: '40px',
  },

  lg: {
    padding: `${SpacingTokens.sm} ${SpacingTokens.md}`,
    fontSize: TypographyTokens.fontSizeLg,
    minHeight: '48px',
  },

  // Input states
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
    backgroundColor: ColorTokens.surface,
    color: ColorTokens.textMuted,
  },

  error: {
    borderColor: ColorTokens.danger,
    '&:hover': {
      borderColor: ColorTokens.dangerHover,
    },
    '&:focus': {
      borderColor: ColorTokens.danger,
      boxShadow: `0 0 0 2px ${ColorTokens.danger}20`,
    },
  },

  focused: {
    borderColor: ColorTokens.primary,
    boxShadow: `0 0 0 2px ${ColorTokens.primary}20`,
  },

  // Multiline input (textarea)
  multiline: {
    minHeight: '80px',
    resize: 'vertical',
  },

  // Character count styling
  characterCount: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    marginTop: SpacingTokens.xs,
    textAlign: 'right',
  },

  // Helper text styling
  helperText: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    marginTop: SpacingTokens.xs,
  },

  // Error text styling
  errorText: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.danger,
    marginTop: SpacingTokens.xs,
  },

  // Label styling
  label: {
    display: 'block',
    fontSize: TypographyTokens.fontSizeSm,
    fontWeight: TypographyTokens.fontWeightMedium,
    color: ColorTokens.textPrimary,
    marginBottom: SpacingTokens.xs,
  },

  // Required indicator
  required: {
    color: ColorTokens.danger,
  },

  // Adornment container
  adornmentContainer: {
    display: 'flex',
    alignItems: 'center',
  },

  // Start adornment
  startAdornment: {
    marginRight: SpacingTokens.sm,
  },

  // End adornment
  endAdornment: {
    marginLeft: SpacingTokens.sm,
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
