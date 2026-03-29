/**
 * Button Consolidated RSD Styles
 *
 * Consolidated React Strict DOM styles using css.create with library-agnostic tokens.
 * Merges universal styles from both native and web implementations.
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
 * Create consolidated RSD styles for Button component
 * Merges universal patterns from native and web implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base button styles (consolidated from native + web)
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.sm,
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: '1.2',
    textDecoration: 'none',
    transition: 'all 0.15s ease',
    outline: 'none',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none',
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
    minHeight: '36px',
  },

  // Variant styles (consolidated from native + web)
  primary: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
    '&:hover': {
      backgroundColor: theme.colors.primary + 'dd',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.16), 0 2px 4px rgba(0, 0, 0, 0.32)',
    },
    '&:active': {
      backgroundColor: theme.colors.primary + 'bb',
    },
    '&:focus': {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: '2px',
    },
  },

  secondary: {
    backgroundColor: theme.colors.secondary,
    color: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
    '&:hover': {
      backgroundColor: theme.colors.secondary + 'dd',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.16), 0 2px 4px rgba(0, 0, 0, 0.32)',
    },
    '&:active': {
      backgroundColor: theme.colors.secondary + 'bb',
    },
    '&:focus': {
      outline: `2px solid ${theme.colors.secondary}`,
      outlineOffset: '2px',
    },
  },

  outline: {
    backgroundColor: 'transparent',
    color: theme.colors.primary,
    border: `1px solid ${theme.colors.primary}`,
    boxShadow: 'none',
    '&:hover': {
      backgroundColor: theme.colors.primary,
      color: '#ffffff',
      boxShadow: '0 1px 3px rgba(0, 123, 255, 0.3)',
    },
    '&:active': {
      backgroundColor: theme.colors.primary + 'dd',
    },
    '&:focus': {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: '2px',
    },
  },

  ghost: {
    backgroundColor: 'transparent',
    color: theme.colors.textSecondary,
    border: '1px solid transparent',
    boxShadow: 'none',
    '&:hover': {
      backgroundColor: theme.colors.surface,
    },
    '&:active': {
      backgroundColor: theme.colors.border,
    },
    '&:focus': {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: '2px',
    },
  },

  // Size variants (consolidated from native + web)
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

  // State styles (consolidated from native + web)
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  pressed: {
    opacity: 0.8,
    transform: 'scale(0.98)',
  },

  focused: {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: theme.colors.primary,
    outlineOffset: theme.spacing.xs + "px",
  },

  // Layout styles (from native + web)
  fullWidth: {
    width: '100%',
  },

  autoWidth: {
    width: 'auto',
  },

  // Text styles (from native)
  text: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    textAlign: 'center',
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

  // Accessibility styles (from native + web)
  highContrast: {
    borderWidth: '2px',
    borderColor: theme.colors.textPrimary,
  },

  // Loading and interaction states (from web)
  loading: {
    opacity: 0.7,
    pointerEvents: 'none',
  },

  // Responsive styles (from web)
  responsive: {
    '@media (max-width: 640px)': {
      fontSize: theme.typography.fontSizeSm,
      minHeight: '32px',
    },
  },

  // Animation styles (from web)
  withTransition: {
    transition: 'all 0.15s ease',
  },

  withScale: {
    '&:hover': {
      transform: 'scale(1.02)',
    },
    '&:active': {
      transform: 'scale(0.98)',
    },
  },

  // Group styles (from native)
  buttonGroup: {
    display: 'flex',
    flexDirection: 'row',
    gap: theme.spacing.xs + "px",
  },

  buttonGroupItem: {
    flex: 1,
  },

  buttonGroupSeparator: {
    width: '1px',
    backgroundColor: theme.colors.border,
    margin: `0 ${theme.spacing.xs + "px"}`,
  },

  // Icon styles (from native + web)
  withIcon: {
    gap: theme.spacing.xs + "px",
  },

  iconOnly: {
    padding: theme.spacing.sm + "px",
    minWidth: 'auto',
  },

  // Specialized button types (from web)
  iconButton: {
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.full,
    minWidth: 'auto',
  },

  fabButton: {
    borderRadius: theme.radius.full,
    width: '56px',
    height: '56px',
    padding: '0',
  },

  // Dark mode support (from web)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      color: theme.colors.textPrimary,
    },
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

// Export compatibility aliases for existing Button component
export const createThemeStyles = createRsdStyles;
export const createDynamicStyles = createRsdDynamicStyles;
export const styles = createRsdStyles();
export const dynamicStyles = createRsdDynamicStyles();

