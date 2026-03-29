/**
 * Text Consolidated RSD Styles
 *
 * Consolidated React Strict DOM styles using css.create with library-agnostic tokens.
 * Merges universal styles from both native and RSD implementations.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ColorTokens, TypographyTokens, SpacingTokens, RadiusTokens from core theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create consolidated RSD styles for Text component
 * Merges universal patterns from native and RSD implementations
 */
export function createRsdStyles(theme: ThemeTokens = THEME_DEFAULTS) {
  return css.create({
    // Base text styles (consolidated from native + RSD)
    base: {
      display: 'block',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
      color: theme.colors.textPrimary,
      fontFamily: theme.typography.fontFamilyPrimary,
      fontSize: theme.typography.fontSizeMd,
      fontWeight: '400',
      lineHeight: theme.typography.lineHeightMd,
      letterSpacing: 0,
      transition: 'color 0.2s ease, opacity 0.2s ease',
    },

    // Typography variants (consolidated from native + RSD)
    h1: {
      fontSize: theme.typography.fontSize3xl,
      fontWeight: '700',
      lineHeight: theme.typography.lineHeightTight,
      letterSpacing: '-0.5px',
    },

    h2: {
      fontSize: theme.typography.fontSize2xl,
      fontWeight: '600',
      lineHeight: theme.typography.lineHeightTight,
      letterSpacing: '-0.25px',
    },

    h3: {
      fontSize: theme.typography.fontSizeXl,
      fontWeight: '600',
      lineHeight: theme.typography.lineHeightMd,
      letterSpacing: '-0.25px',
    },

    h4: {
      fontSize: theme.typography.fontSizeLg,
      fontWeight: '500',
      lineHeight: theme.typography.lineHeightMd,
      letterSpacing: 0,
    },

    h5: {
      fontSize: theme.typography.fontSizeMd,
      fontWeight: '500',
      lineHeight: theme.typography.lineHeightMd,
      letterSpacing: 0,
    },

    h6: {
      fontSize: theme.typography.fontSizeMd,
      fontWeight: '700',
      lineHeight: theme.typography.lineHeightMd,
      letterSpacing: 0,
    },

    // Body text variants (from native)
    body1: {
      fontSize: theme.typography.fontSizeMd,
      fontWeight: '400',
      lineHeight: theme.typography.lineHeightMd,
      letterSpacing: 0,
    },

    body2: {
      fontSize: theme.typography.fontSizeSm,
      fontWeight: '400',
      lineHeight: theme.typography.lineHeightRelaxed,
      letterSpacing: 0,
    },

    // Small text variants (from native)
    caption: {
      fontSize: theme.typography.fontSizeXs,
      fontWeight: '400',
      lineHeight: theme.typography.lineHeightMd,
      letterSpacing: '0.25px',
      color: theme.colors.textSecondary,
    },

    overlineVariant: {
      fontSize: theme.typography.fontSizeXs,
      fontWeight: '500',
      lineHeight: theme.typography.lineHeightMd,
      letterSpacing: '0.1px',
      textTransform: 'uppercase',
      color: theme.colors.textSecondary,
    },

    // Font weight variants (from native)
    thin: { fontWeight: '100' },
    light: { fontWeight: '300' },
    normalWeight: { fontWeight: '400' },
    medium: { fontWeight: '500' },
    semibold: { fontWeight: '600' },
    bold: { fontWeight: '700' },
    extrabold: { fontWeight: '800' },
    black: { fontWeight: '900' },

    // Text alignment (from native)
    left: { textAlign: 'left' },
    center: { textAlign: 'center' },
    right: { textAlign: 'right' },
    justify: { textAlign: 'justify' },

    // Text transformation (from native)
    noneTransform: { textTransform: 'none' },
    capitalize: { textTransform: 'capitalize' },
    uppercase: { textTransform: 'uppercase' },
    lowercase: { textTransform: 'lowercase' },

    // Text decoration (from native)
    underline: { textDecoration: 'underline' },
    overlineDecoration: { textDecoration: 'overline' },
    lineThrough: { textDecoration: 'line-through' },

    // Text colors (consolidated from both)
    primary: { color: theme.colors.textPrimary },
    secondary: { color: theme.colors.textSecondary },
    tertiary: { color: theme.colors.textSecondary },
    inverse: { color: theme.colors.white },
    success: { color: theme.colors.success },
    warning: { color: theme.colors.warning },
    error: { color: theme.colors.error },
    info: { color: theme.colors.info },
    muted: { color: theme.colors.textMuted },

    // Size variants (from RSD)
    xs: { fontSize: theme.typography.fontSizeXs },
    sm: { fontSize: theme.typography.fontSizeSm },
    md: { fontSize: theme.typography.fontSizeMd },
    lg: { fontSize: theme.typography.fontSizeLg },
    xl: { fontSize: theme.typography.fontSizeXl },
    '2xl': { fontSize: theme.typography.fontSize2xl },

    // State variants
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
    mutedStyle: {
      color: theme.colors.textSecondary,
      fontStyle: 'italic',
      opacity: 0.7,
    },

    // Code styles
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
