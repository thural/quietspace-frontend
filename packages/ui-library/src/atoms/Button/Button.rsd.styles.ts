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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../shared/themes/tokens';

/**
 * RSD button styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = () => css.create({
  // Base button styles
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RadiusTokens.sm,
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
    fontSize: TypographyTokens.fontSizeMd,
    fontWeight: TypographyTokens.fontWeightMedium,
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
      default: ColorTokens.primary,
      ':hover': ColorTokens.primaryHover,
      ':active': ColorTokens.primaryHover,
      ':focus': ColorTokens.primaryHover,
      '@media (prefers-color-scheme: dark)': ColorTokens.primaryDark,
    },
    color: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
  },

  secondary: {
    backgroundColor: {
      default: ColorTokens.secondary,
      ':hover': ColorTokens.secondaryHover,
      ':active': ColorTokens.secondaryHover,
      ':focus': ColorTokens.secondaryHover,
    },
    color: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
  },

  outline: {
    backgroundColor: {
      default: 'transparent',
      ':hover': ColorTokens.primary,
      ':active': ColorTokens.primaryHover,
      ':focus': ColorTokens.primary,
    },
    color: {
      default: ColorTokens.primary,
      ':hover': '#ffffff',
      ':active': '#ffffff',
      ':focus': '#ffffff',
    },
    border: `1px solid ${ColorTokens.primary}`,
    boxShadow: 'none',
  },

  ghost: {
    backgroundColor: {
      default: 'transparent',
      ':hover': ColorTokens.surface,
      ':active': ColorTokens.border,
      ':focus': ColorTokens.surface,
    },
    color: ColorTokens.textSecondary,
    border: '1px solid transparent',
    boxShadow: 'none',
  },

  // Size styles using SpacingTokens and TypographyTokens
  sm: {
    paddingBlock: SpacingTokens.xs,
    paddingInline: SpacingTokens.sm,
    fontSize: TypographyTokens.fontSizeSm,
    lineHeight: TypographyTokens.lineHeightTight,
    minHeight: '28px',
  },

  md: {
    paddingBlock: SpacingTokens.sm,
    paddingInline: SpacingTokens.md,
    fontSize: TypographyTokens.fontSizeMd,
    lineHeight: TypographyTokens.lineHeightNormal,
    minHeight: '36px',
  },

  lg: {
    paddingBlock: SpacingTokens.md,
    paddingInline: SpacingTokens.lg,
    fontSize: TypographyTokens.fontSizeLg,
    lineHeight: TypographyTokens.lineHeightRelaxed,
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
    outlineColor: ColorTokens.primary,
    outlineOffset: SpacingTokens.xs,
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
    color: ColorTokens.primary,
  },

  ghostText: {
    color: ColorTokens.textSecondary,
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
