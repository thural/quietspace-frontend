/**
 * Text Component Styles
 * 
 * Enterprise-grade text styles using Emotion CSS with
 * theme integration. Includes typography variants and text utilities.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Text base styles
 */
export const textBaseStyles = (theme: ThemeTokens) => css`
  margin: 0;
  box-sizing: border-box;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * Text variant styles
 */
export const textVariantStyles = (theme: ThemeTokens, variant?: string) => {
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
    body1: css`
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.normal};
      line-height: ${theme.typography.lineHeight.relaxed};
    `,
    body2: css`
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.normal};
      line-height: ${theme.typography.lineHeight.relaxed};
    `,
    caption: css`
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.normal};
      line-height: ${theme.typography.lineHeight.normal};
    `,
    overline: css`
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.semibold};
      line-height: ${theme.typography.lineHeight.normal};
      text-transform: uppercase;
      letter-spacing: 0.08em;
    `,
    default: css``
  };

  return variants[variant as keyof typeof variants] || variants.default;
};

/**
 * Text size styles
 */
export const textSizeStyles = (size?: string | number) => {
  if (!size) return css``;

  if (typeof size === 'number') {
    return css`font-size: ${size}px;`;
  }

  return css`font-size: ${size};`;
};

/**
 * Text weight styles
 */
export const textWeightStyles = (weight?: string) => {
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
 * Text color styles
 */
export const textColorStyles = (theme: ThemeTokens, color?: string) => {
  if (!color) return css``;

  return css`color: ${theme.colors[color as keyof typeof theme.colors] as any};`;
};

/**
 * Text alignment styles
 */
export const textAlignStyles = (align?: string) => {
  if (!align) return css``;

  return css`text-align: ${align};`;
};

/**
 * Text transformation styles
 */
export const textTransformStyles = (transform?: string) => {
  if (!transform) return css``;

  return css`text-transform: ${transform};`;
};

/**
 * Text decoration styles
 */
export const textDecorationStyles = (decoration?: string) => {
  if (!decoration) return css``;

  return css`text-decoration: ${decoration};`;
};

/**
 * Text truncation styles
 */
export const textTruncateStyles = (truncate?: 'end' | 'start' | boolean) => {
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
 * Text line clamp styles
 */
export const textLineClampStyles = (lineClamp?: number) => {
  if (!lineClamp) return css``;

  return css`
    display: -webkit-box;
    -webkit-line-clamp: ${lineClamp};
    -webkit-box-orient: vertical;
    overflow: hidden;
  `;
};

/**
 * Text spacing styles
 */
export const textSpacingStyles = (lineHeight?: string | number, letterSpacing?: string | number) => {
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
 * Text font family styles
 */
export const textFontFamilyStyles = (fontFamily?: string) => {
  if (!fontFamily) return css``;

  return css`font-family: ${fontFamily};`;
};
