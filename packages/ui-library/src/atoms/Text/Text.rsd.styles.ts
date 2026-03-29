/**
 * Text RSD Styles
 *
 * React Strict DOM styles using css.create with library-agnostic tokens.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ColorTokens, TypographyTokens, SpacingTokens, RadiusTokens from core theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create RSD styles for Text component
 */
export function createRsdStyles(theme: ThemeTokens = THEME_DEFAULTS) {
  return css.create({
    // Base text styles
    base: {
      display: 'block',
      margin: 0,
      boxSizing: 'border-box',
      color: theme.colors.textPrimary,
      fontFamily: theme.typography.fontFamilyPrimary,
      lineHeight: theme.typography.lineHeightNormal,
      transition: 'color 0.2s ease, opacity 0.2s ease',
    },

    // Typography variants
    h1: {
      fontSize: theme.typography.fontSize2xl,
      fontWeight: theme.typography.fontWeightBold,
      lineHeight: theme.typography.lineHeightTight,
      letterSpacing: '-0.025em',
    },

    h2: {
      fontSize: theme.typography.fontSizeXl,
      fontWeight: theme.typography.fontWeightSemibold,
      lineHeight: theme.typography.lineHeightTight,
      letterSpacing: '-0.025em',
    },

    h3: {
      fontSize: theme.typography.fontSizeLg,
      fontWeight: theme.typography.fontWeightSemibold,
      lineHeight: theme.typography.lineHeightNormal,
      letterSpacing: '-0.025em',
    },

    h4: {
      fontSize: theme.typography.fontSizeMd,
      fontWeight: theme.typography.fontWeightMedium,
      lineHeight: theme.typography.lineHeightNormal,
    },

    h5: {
      fontSize: theme.typography.fontSizeSm,
      fontWeight: theme.typography.fontWeightMedium,
      lineHeight: theme.typography.lineHeightNormal,
    },

    h6: {
      fontSize: theme.typography.fontSizeSm,
      fontWeight: theme.typography.fontWeightBold,
      lineHeight: theme.typography.lineHeightNormal,
    },

    body1: {
      fontSize: theme.typography.fontSizeMd,
      fontWeight: theme.typography.fontWeightNormal,
      lineHeight: theme.typography.lineHeightNormal,
    },

    body2: {
      fontSize: theme.typography.fontSizeSm,
      fontWeight: theme.typography.fontWeightNormal,
      lineHeight: theme.typography.lineHeightRelaxed,
    },

    caption: {
      fontSize: theme.typography.fontSizeXs,
      fontWeight: theme.typography.fontWeightNormal,
      lineHeight: theme.typography.lineHeightNormal,
      color: theme.colors.textSecondary,
    },

    overlineVariant: {
      fontSize: theme.typography.fontSizeXs,
      fontWeight: theme.typography.fontWeightMedium,
      lineHeight: theme.typography.lineHeightNormal,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: theme.colors.textSecondary,
    },

    // Font weights
    thin: { fontWeight: theme.typography.fontWeightLight },
    light: { fontWeight: theme.typography.fontWeightLight },
    normalWeight: { fontWeight: theme.typography.fontWeightNormal },
    medium: { fontWeight: theme.typography.fontWeightMedium },
    semibold: { fontWeight: theme.typography.fontWeightSemibold },
    bold: { fontWeight: theme.typography.fontWeightBold },
    extrabold: { fontWeight: theme.typography.fontWeightBold },
    black: { fontWeight: theme.typography.fontWeightBold },

    // Text alignment
    left: { textAlign: 'left' },
    center: { textAlign: 'center' },
    right: { textAlign: 'right' },
    justify: { textAlign: 'justify' },

    // Text transformation
    noneTransform: { textTransform: 'none' },
    capitalize: { textTransform: 'capitalize' },
    uppercase: { textTransform: 'uppercase' },
    lowercase: { textTransform: 'lowercase' },

    // Text decoration
    underline: { textDecoration: 'underline' },
    overlineDecoration: { textDecoration: 'overline' },
    lineThrough: { textDecoration: 'line-through' },

    // Text colors
    primary: { color: theme.colors.textPrimary },
    secondary: { color: theme.colors.textSecondary },
    tertiary: { color: theme.colors.textSecondary },
    inverse: { color: theme.colors.white },
    success: { color: theme.colors.success },
    warning: { color: theme.colors.warning },
    error: { color: theme.colors.error },
    info: { color: theme.colors.info },

    // Brand colors (using theme colors)
    brand50: { color: theme.colors.neutral },
    brand100: { color: theme.colors.neutral },
    brand200: { color: theme.colors.neutral },
    brand300: { color: theme.colors.neutral },
    brand400: { color: theme.colors.primary },
    brand500: { color: theme.colors.primary },
    brand600: { color: theme.colors.primary },
    brand700: { color: theme.colors.primary },
    brand800: { color: theme.colors.primary },
    brand900: { color: theme.colors.primary },

    // Truncation
    truncate: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },

    // Line clamping
    lineClamp: {
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
    },

    // Interactive states
    hover: {
      opacity: 0.8,
      cursor: 'pointer',
    },

    focus: {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: '2px',
      borderRadius: theme.radius.sm,
    },

    active: {
      opacity: 0.7,
    },

    disabled: {
      opacity: 0.5,
      cursor: 'not-allowed',
    },

    // Responsive styles
    responsive: {
      '@media (max-width: 640px)': {
        fontSize: '0.9em',
      },
    },

    // Semantic text styles
    muted: {
      color: theme.colors.textSecondary,
      fontStyle: 'italic',
    },

    code: {
      fontFamily: theme.typography.fontFamilyMono,
      backgroundColor: theme.colors.neutral,
      padding: `${theme.spacing.xs}px ${theme.spacing.sm}px`,
      borderRadius: theme.radius.sm,
    },

    pre: {
      fontFamily: theme.typography.fontFamilyMono,
      backgroundColor: theme.colors.neutral,
      padding: `${theme.spacing.xs}px ${theme.spacing.sm}px`,
      borderRadius: theme.radius.sm,
      fontSize: theme.typography.fontSizeSm,
    },

    blockquote: {
      borderLeft: `4px solid ${theme.colors.primary}`,
      paddingLeft: theme.spacing.md,
      fontStyle: 'italic',
      color: theme.colors.textSecondary,
    },

    // Size variants
    xs: { fontSize: theme.typography.fontSizeXs },
    sm: { fontSize: theme.typography.fontSizeSm },
    md: { fontSize: theme.typography.fontSizeMd },
    lg: { fontSize: theme.typography.fontSizeLg },
    xl: { fontSize: theme.typography.fontSizeXl },
    '2xl': { fontSize: theme.typography.fontSize2xl },

    // Line height variants
    tightLineHeight: { lineHeight: theme.typography.lineHeightTight },
    normalLineHeight: { lineHeight: theme.typography.lineHeightNormal },
    relaxedLineHeight: { lineHeight: theme.typography.lineHeightRelaxed },

    // Letter spacing
    tightSpacing: { letterSpacing: '-0.05em' },
    normalSpacing: { letterSpacing: '0' },
    wide: { letterSpacing: '0.05em' },
    wider: { letterSpacing: '0.1em' },
    widest: { letterSpacing: '0.15em' },

    // Explicit line heights
    noneLineHeight: { lineHeight: '1' },
    tightExplicit: { lineHeight: theme.typography.lineHeightTight },
    snug: { lineHeight: '1.375' },
    normalExplicit: { lineHeight: theme.typography.lineHeightNormal },
    relaxedExplicit: { lineHeight: theme.typography.lineHeightRelaxed },
    loose: { lineHeight: '2' },
  });
}

/**
 * Create dynamic styles for Text component
 */
export function createRsdDynamicStyles() {
  return css.create({
    // Dynamic styles based on props
    dynamic: {
      // Will be used for dynamic style calculations
    },
  });
}
