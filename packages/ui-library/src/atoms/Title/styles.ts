/** @jsxImportSource @emotion/css */

/**
 * Title Component Styles
 * 
 * Enterprise-grade title styles using Emotion CSS with
 * theme integration. Includes heading variants and text utilities.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Title base styles
 */
export const titleBaseStyles = (theme: ThemeTokens) => css`
  margin: 0;
  box-sizing: border-box;
  font-weight: bold;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * Title variant styles
 */
export const titleVariantStyles = (theme: ThemeTokens, variant?: string) => {
  const variants = {
    h1: css`
      font-size: ${theme.typography.fontSize['3xl']};
      font-weight: ${theme.typography.fontWeight.bold};
      line-height: ${theme.typography.lineHeight.tight};
    `,
    h2: css`
      font-size: ${theme.typography.fontSize['2xl']};
      font-weight: ${theme.typography.fontWeight.semibold};
      line-height: ${theme.typography.lineHeight.snug};
    `,
    h3: css`
      font-size: ${theme.typography.fontSize.xl};
      font-weight: ${theme.typography.fontWeight.semibold};
      line-height: ${theme.typography.lineHeight.normal};
    `,
    h4: css`
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      line-height: ${theme.typography.lineHeight.normal};
    `,
    h5: css`
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.semibold};
      line-height: ${theme.typography.lineHeight.relaxed};
    `,
    h6: css`
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.semibold};
      line-height: ${theme.typography.lineHeight.relaxed};
    `,
    default: css``
  };

  return variants[variant as keyof typeof variants] || variants.default;
};

/**
 * Title size styles
 */
export const titleSizeStyles = (size?: string | number) => {
  if (!size) return css``;

  if (typeof size === 'number') {
    return css`font-size: ${size}px;`;
  }

  return css`font-size: ${size};`;
};

/**
 * Title weight styles
 */
export const titleWeightStyles = (weight?: string) => {
  if (!weight) return css``;

  const weights = {
    thin: '100',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900'
  };

  return css`font-weight: ${weights[weight as keyof typeof weights] || weight};`;
};

/**
 * Title color styles
 */
export const titleColorStyles = (theme: ThemeTokens, color?: string) => {
  if (!color) return css``;

  return css`color: ${theme.colors[color as keyof typeof theme.colors] as any};`;
};

/**
 * Title alignment styles
 */
export const titleAlignStyles = (align?: string) => {
  if (!align) return css``;

  return css`text-align: ${align};`;
};

/**
 * Title transformation styles
 */
export const titleTransformStyles = (transform?: string) => {
  if (!transform) return css``;

  return css`text-transform: ${transform};`;
};

/**
 * Title decoration styles
 */
export const titleDecorationStyles = (decoration?: string) => {
  if (!decoration) return css``;

  return css`text-decoration: ${decoration};`;
};

/**
 * Title truncation styles
 */
export const titleTruncateStyles = (truncate?: 'end' | 'start' | boolean) => {
  if (!truncate) return css``;

  const direction = truncate === true ? 'end' : truncate;

  return css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    ${direction === 'start' ? 'direction: rtl; text-align: left;' : ''}
  `;
};

/**
 * Title line clamp styles
 */
export const titleLineClampStyles = (lineClamp?: number) => {
  if (!lineClamp) return css``;

  return css`
    display: -webkit-box;
    -webkit-line-clamp: ${lineClamp};
    -webkit-box-orient: vertical;
    overflow: hidden;
  `;
};

/**
 * Title spacing styles
 */
export const titleSpacingStyles = (lineHeight?: string | number, letterSpacing?: string | number) => {
  const styles: string[] = [];

  if (lineHeight) {
    styles.push(`line-height: ${typeof lineHeight === 'number' ? `${lineHeight}px` : lineHeight};`);
  }

  if (letterSpacing) {
    styles.push(`letter-spacing: ${typeof letterSpacing === 'number' ? `${letterSpacing}px` : letterSpacing};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * Title font family styles
 */
export const titleFontFamilyStyles = (fontFamily?: string) => {
  if (!fontFamily) return css``;

  return css`font-family: ${fontFamily};`;
};
