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
import {
  ColorTokens,
  TypographyTokens,
  SpacingTokens,
  RadiusTokens
} from '../../shared/themes/tokens';

/**
 * Create RSD styles for Text component
 */
export function createRsdStyles() {
  return css.create({
    // Base text styles
    base: {
      display: 'block',
      margin: 0,
      boxSizing: 'border-box',
      color: ColorTokens.textPrimary,
      fontFamily: TypographyTokens.fontFamilySans,
      lineHeight: TypographyTokens.lineHeightNormal,
      transition: 'color 0.2s ease, opacity 0.2s ease',
    },

    // Typography variants
    h1: {
      fontSize: TypographyTokens.fontSize2xl,
      fontWeight: TypographyTokens.fontWeightBold,
      lineHeight: TypographyTokens.lineHeightTight,
      letterSpacing: '-0.025em',
    },

    h2: {
      fontSize: TypographyTokens.fontSizeXl,
      fontWeight: TypographyTokens.fontWeightSemibold,
      lineHeight: TypographyTokens.lineHeightTight,
      letterSpacing: '-0.025em',
    },

    h3: {
      fontSize: TypographyTokens.fontSizeLg,
      fontWeight: TypographyTokens.fontWeightSemibold,
      lineHeight: TypographyTokens.lineHeightNormal,
      letterSpacing: '-0.025em',
    },

    h4: {
      fontSize: TypographyTokens.fontSizeBase,
      fontWeight: TypographyTokens.fontWeightMedium,
      lineHeight: TypographyTokens.lineHeightNormal,
    },

    h5: {
      fontSize: TypographyTokens.fontSizeSm,
      fontWeight: TypographyTokens.fontWeightMedium,
      lineHeight: TypographyTokens.lineHeightNormal,
    },

    h6: {
      fontSize: TypographyTokens.fontSizeSm,
      fontWeight: TypographyTokens.fontWeightBold,
      lineHeight: TypographyTokens.lineHeightNormal,
    },

    body1: {
      fontSize: TypographyTokens.fontSizeBase,
      fontWeight: TypographyTokens.fontWeightNormal,
      lineHeight: TypographyTokens.lineHeightNormal,
    },

    body2: {
      fontSize: TypographyTokens.fontSizeSm,
      fontWeight: TypographyTokens.fontWeightNormal,
      lineHeight: TypographyTokens.lineHeightRelaxed,
    },

    caption: {
      fontSize: TypographyTokens.fontSizeXs,
      fontWeight: TypographyTokens.fontWeightNormal,
      lineHeight: TypographyTokens.lineHeightNormal,
      color: ColorTokens.textSecondary,
    },

    overline: {
      fontSize: TypographyTokens.fontSizeXs,
      fontWeight: TypographyTokens.fontWeightMedium,
      lineHeight: TypographyTokens.lineHeightNormal,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: ColorTokens.textSecondary,
    },

    // Font weights
    thin: { fontWeight: TypographyTokens.fontWeightThin },
    light: { fontWeight: TypographyTokens.fontWeightLight },
    normal: { fontWeight: TypographyTokens.fontWeightNormal },
    medium: { fontWeight: TypographyTokens.fontWeightMedium },
    semibold: { fontWeight: TypographyTokens.fontWeightSemibold },
    bold: { fontWeight: TypographyTokens.fontWeightBold },
    extrabold: { fontWeight: TypographyTokens.fontWeightExtraBold },
    black: { fontWeight: TypographyTokens.fontWeightBlack },

    // Text alignment
    left: { textAlign: 'left' },
    center: { textAlign: 'center' },
    right: { textAlign: 'right' },
    justify: { textAlign: 'justify' },

    // Text transformation
    none: { textTransform: 'none' },
    capitalize: { textTransform: 'capitalize' },
    uppercase: { textTransform: 'uppercase' },
    lowercase: { textTransform: 'lowercase' },

    // Text decoration
    underline: { textDecoration: 'underline' },
    overline: { textDecoration: 'overline' },
    lineThrough: { textDecoration: 'line-through' },

    // Text colors
    primary: { color: ColorTokens.textPrimary },
    secondary: { color: ColorTokens.textSecondary },
    tertiary: { color: ColorTokens.textTertiary },
    inverse: { color: ColorTokens.textInverse },
    success: { color: ColorTokens.textSuccess },
    warning: { color: ColorTokens.textWarning },
    error: { color: ColorTokens.textError },
    info: { color: ColorTokens.textInfo },

    // Brand colors for text
    brand50: { color: ColorTokens.brand50 },
    brand100: { color: ColorTokens.brand100 },
    brand200: { color: ColorTokens.brand200 },
    brand300: { color: ColorTokens.brand300 },
    brand400: { color: ColorTokens.brand400 },
    brand500: { color: ColorTokens.brand500 },
    brand600: { color: ColorTokens.brand600 },
    brand700: { color: ColorTokens.brand700 },
    brand800: { color: ColorTokens.brand800 },
    brand900: { color: ColorTokens.brand900 },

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
      outline: `2px solid ${ColorTokens.brand500}`,
      outlineOffset: '2px',
      borderRadius: RadiusTokens.sm,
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
      color: ColorTokens.textSecondary,
      fontStyle: 'italic',
    },

    highlight: {
      backgroundColor: ColorTokens.brand100,
      padding: `${SpacingTokens.xs} ${SpacingTokens.sm}`,
      borderRadius: RadiusTokens.sm,
    },

    code: {
      fontFamily: TypographyTokens.fontFamilyMono,
      backgroundColor: ColorTokens.gray100,
      padding: `${SpacingTokens.xs} ${SpacingTokens.sm}`,
      borderRadius: RadiusTokens.sm,
      fontSize: TypographyTokens.fontSizeSm,
    },

    quote: {
      fontStyle: 'italic',
      borderLeft: `4px solid ${ColorTokens.brand300}`,
      paddingLeft: SpacingTokens.md,
      marginLeft: 0,
      color: ColorTokens.textSecondary,
    },

    // Size variants
    xs: { fontSize: TypographyTokens.fontSizeXs },
    sm: { fontSize: TypographyTokens.fontSizeSm },
    base: { fontSize: TypographyTokens.fontSizeBase },
    lg: { fontSize: TypographyTokens.fontSizeLg },
    xl: { fontSize: TypographyTokens.fontSizeXl },
    '2xl': { fontSize: TypographyTokens.fontSize2xl },
    '3xl': { fontSize: '2.25rem' },
    '4xl': { fontSize: '3rem' },
    '5xl': { fontSize: '4rem' },
    '6xl': { fontSize: '5rem' },

    // Letter spacing
    tight: { letterSpacing: '-0.05em' },
    normal: { letterSpacing: '0' },
    wide: { letterSpacing: '0.05em' },
    wider: { letterSpacing: '0.1em' },
    widest: { letterSpacing: '0.15em' },

    // Line height
    none: { lineHeight: '1' },
    tight: { lineHeight: TypographyTokens.lineHeightTight },
    snug: { lineHeight: '1.375' },
    normal: { lineHeight: TypographyTokens.lineHeightNormal },
    relaxed: { lineHeight: TypographyTokens.lineHeightRelaxed },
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
