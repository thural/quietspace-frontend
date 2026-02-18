/**
 * Container Component Styles
 * 
 * Enterprise-grade container styles using Emotion CSS with
 * theme integration. Includes variants, spacing, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

/**
 * Container base styles
 */
export const containerBaseStyles = (theme?: OptionalTheme) => css`
  box-sizing: border-box;
  font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || THEME_DEFAULTS.typography.fontFamily.sans.join(', ')};
`;

/**
 * Container variant styles
 */
export const containerVariantStyles = (theme?: OptionalTheme, variant?: string) => {
  const variants = {
    centered: css`
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
    `,
    fluid: css`
      width: 100%;
      max-width: none;
    `,
    constrained: css`
      width: 100%;
      max-width: ${theme?.breakpoints?.xl || THEME_DEFAULTS.breakpoints.xl};
      margin: 0 auto;
      padding-left: ${theme?.spacing?.lg || THEME_DEFAULTS.spacing.lg};
      padding-right: ${theme?.spacing?.lg || THEME_DEFAULTS.spacing.lg};
    `,
    default: css``
  };

  return variants[variant as keyof typeof variants] || variants.default;
};

/**
 * Container size styles
 */
export const containerSizeStyles = (theme?: OptionalTheme, size?: string) => {
  const sizes = {
    xs: css`max-width: ${theme?.breakpoints?.xs || THEME_DEFAULTS.breakpoints.xs};`,
    sm: css`max-width: ${theme?.breakpoints?.sm || THEME_DEFAULTS.breakpoints.sm};`,
    md: css`max-width: ${theme?.breakpoints?.md || THEME_DEFAULTS.breakpoints.md};`,
    lg: css`max-width: ${theme?.breakpoints?.lg || THEME_DEFAULTS.breakpoints.lg};`,
    xl: css`max-width: ${theme?.breakpoints?.xl || THEME_DEFAULTS.breakpoints.xl};`
  };

  return sizes[size as keyof typeof sizes] || css``;
};

/**
 * Container spacing styles
 */
export const containerSpacingStyles = (theme?: OptionalTheme, padding?: string | any) => {
  if (!padding) return css``;

  if (typeof padding === 'string') {
    return css`padding: ${padding};`;
  }

  return css`padding: ${theme?.spacing?.[padding as keyof typeof THEME_DEFAULTS.spacing] || THEME_DEFAULTS.spacing.md};`;
};

/**
 * Container margin styles
 */
export const containerMarginStyles = (theme?: OptionalTheme, margin?: string | any) => {
  if (!margin) return css``;

  if (typeof margin === 'string') {
    return css`margin: ${margin};`;
  }

  return css`margin: ${theme?.spacing?.[margin as keyof typeof THEME_DEFAULTS.spacing] || THEME_DEFAULTS.spacing.md};`;
};

/**
 * Container alignment styles
 */
export const containerAlignmentStyles = (verticalAlign?: string, horizontalAlign?: string) => css`
  ${verticalAlign ? `align-items: ${verticalAlign};` : ''}
  ${horizontalAlign ? `justify-content: ${horizontalAlign};` : ''}
`;

/**
 * Container responsive styles
 */
export const containerResponsiveStyles = (theme?: OptionalTheme, variant?: string) => {
  if (variant === 'constrained') {
    return css`
      @media (max-width: ${theme?.breakpoints?.md || THEME_DEFAULTS.breakpoints.md}) {
        padding-left: ${theme?.spacing?.md || THEME_DEFAULTS.spacing.md};
        padding-right: ${theme?.spacing?.md || THEME_DEFAULTS.spacing.md};
      }
      @media (max-width: ${theme?.breakpoints?.sm || THEME_DEFAULTS.breakpoints.sm}) {
        padding-left: ${theme?.spacing?.sm || THEME_DEFAULTS.spacing.sm};
        padding-right: ${theme?.spacing?.sm || THEME_DEFAULTS.spacing.sm};
      }
    `;
  }
  return css``;
};

/**
 * Container dimension styles
 */
export const containerDimensionStyles = (fullHeight?: boolean, maxWidth?: string, minWidth?: string) => css`
  ${fullHeight ? 'height: 100%;' : ''}
  ${maxWidth ? `max-width: ${maxWidth};` : ''}
  ${minWidth ? `min-width: ${minWidth};` : ''}
`;

/**
 * Container appearance styles
 */
export const containerAppearanceStyles = (theme?: any, backgroundColor?: string, borderRadius?: string, boxShadow?: string) => css`
  ${backgroundColor ? `background-color: ${backgroundColor};` : ''}
  ${borderRadius ? `border-radius: ${borderRadius};` : ''}
  ${boxShadow ? `box-shadow: ${boxShadow};` : ''}
`;

/**
 * Container overflow styles
 */
export const containerOverflowStyles = (overflow?: string) => {
  if (!overflow) return css``;

  const overflowStyles = {
    visible: css`overflow: visible;`,
    hidden: css`overflow: hidden;`,
    scroll: css`overflow: scroll;`,
    auto: css`overflow: auto;`
  };

  return overflowStyles[overflow as keyof typeof overflowStyles] || css``;
};
