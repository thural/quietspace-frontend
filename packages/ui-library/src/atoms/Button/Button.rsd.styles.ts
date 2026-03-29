/**
 * Button RSD Styles
 *
 * RSD styling using css.create() from react-strict-dom.
 * Uses library-agnostic token system for consistent theming.
 * Follows styling boundary rule: only css.create() in .rsd.tsx files.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } import type { ThemeTokens } from '@quiet-space/core-theming'
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * RSD button styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base button styles
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.sm,
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    textDecoration: 'none',
    transition: 'all 0.15s ease',
    outline: 'none',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none',
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: '1.2',
    boxSizing: 'border-box',
    position: 'relative',
    overflow: 'hidden',
    verticalAlign: 'middle',
    whiteSpace: 'nowrap',
  },

  // Variant styles using ColorTokens
  primary: {
    backgroundColor: {
      default: theme.colors.primary,
      ':hover': theme.colors.primaryHover,
      ':active': theme.colors.primaryHover,
      ':focus': theme.colors.primaryHover,
      '@media (prefers-color-scheme: dark)': theme.colors.primaryDark,
    },
    color: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
  },

  secondary: {
    backgroundColor: {
      default: theme.colors.secondary,
      ':hover': theme.colors.secondaryHover,
      ':active': theme.colors.secondaryHover,
      ':focus': theme.colors.secondaryHover,
    },
    color: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
  },

  outline: {
    backgroundColor: {
      default: 'transparent',
      ':hover': theme.colors.primary,
      ':active': theme.colors.primaryHover,
      ':focus': theme.colors.primary,
    },
    color: {
      default: theme.colors.primary,
      ':hover': '#ffffff',
      ':active': '#ffffff',
      ':focus': '#ffffff',
    },
    border: `1px solid ${theme.colors.primary}`,
    boxShadow: 'none',
  },

  ghost: {
    backgroundColor: {
      default: 'transparent',
      ':hover': theme.colors.surface,
      ':active': theme.colors.border,
      ':focus': theme.colors.surface,
    },
    color: theme.colors.textSecondary,
    border: '1px solid transparent',
    boxShadow: 'none',
  },

  // Size styles using SpacingTokens and TypographyTokens
  sm: {
    paddingBlock: theme.spacing.xs + "px",
    paddingInline: theme.spacing.sm + "px",
    fontSize: theme.typography.fontSizeSm,
    lineHeight: theme.typography.lineHeightTight,
    minHeight: '28px',
  },

  md: {
    paddingBlock: theme.spacing.sm + "px",
    paddingInline: theme.spacing.md + "px",
    fontSize: theme.typography.fontSizeMd,
    lineHeight: theme.typography.lineHeightNormal,
    minHeight: '36px',
  },

  lg: {
    paddingBlock: theme.spacing.md + "px",
    paddingInline: theme.spacing.lg + "px",
    fontSize: theme.typography.fontSizeLg,
    lineHeight: theme.typography.lineHeightRelaxed,
    minHeight: '44px',
  },

  // State styles
  disabled: {
    opacity: '0.5',
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  active: {
    opacity: '0.8',
    transform: 'scale(0.98)',
  },

  hover: {
    opacity: '0.9',
  },

  focused: {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: theme.colors.primary,
    outlineOffset: theme.spacing.xs + "px",
  },

  fullWidth: {
    width: '100%',
  },

  // Text styles
  text: {
    fontSize: 'inherit',
    fontWeight: 'inherit',
    textAlign: 'center',
    color: 'inherit',
  },

  primaryText: {
    color: '#ffffff',
  },

  secondaryText: {
    color: '#ffffff',
  },

  outlineText: {
    color: theme.colors.primary,
  },

  ghostText: {
    color: theme.colors.textSecondary,
  },
});

/**
 * Dynamic styles for runtime customization
 * Still uses css.create() - no other css.* methods
 */
export const createRsdDynamicStyles = () => css.create({
  withOpacity: (value: number) => ({ opacity: value }),
  withBackground: (color: string) => ({ backgroundColor: color }),
  withTextColor: (color: string) => ({ color: color }),
  withPadding: (padding: string) => ({ padding: padding }),
  withBorderRadius: (radius: string) => ({ borderRadius: radius }),
  withTransform: (transform: string) => ({ transform: transform }),
  withCustomBorder: (border: string) => ({ border: border }),
});
