/**
 * Text Component Styles
 * 
 * Enterprise-grade text styles using Emotion CSS with
 * theme integration. Includes typography variants and text utilities.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Text style configuration interface
 */
export interface ITextStylesConfig {
  variant?: string;
  size?: string | number;
  weight?: string;
  color?: string;
  lineHeight?: string | number;
  letterSpacing?: string | number;
  textAlign?: string;
  textTransform?: string;
  textDecoration?: string;
  truncate?: boolean | string;
  lineClamp?: number;
}

/**
 * Creates comprehensive text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITextStylesConfig} config - Style configuration
 * @returns {string} CSS string for text styling
 */
export const createTextStyles = (theme: ThemeTokens, config: ITextStylesConfig): string => {
  const {
    variant = 'body1',
    size,
    weight,
    color,
    lineHeight,
    letterSpacing,
    textAlign,
    textTransform,
    textDecoration,
    truncate,
    lineClamp
  } = config;

  return css`
        margin: 0;
        box-sizing: border-box;
        color: ${theme.colors.text.primary};
        font-family: ${theme.typography.fontFamily.sans.join(', ')};
        ${textVariantStyles(theme, variant)}
        ${textSizeStyles(size)}
        ${textWeightStyles(weight)}
        ${textColorStyles(theme, color)}
        ${textAlignStyles(textAlign)}
        ${textTransformStyles(textTransform)}
        ${textDecorationStyles(textDecoration)}
        ${textTruncateStyles(truncate as any)}
        ${textLineClampStyles(lineClamp)}
        ${textSpacingStyles(lineHeight, letterSpacing)}
        
        @media (max-width: ${theme.breakpoints.sm}) {
            font-size: 0.9em;
        }
        
        &:focus {
            outline: 2px solid ${theme.colors.brand?.[500] || theme.colors.text.primary};
            outline-offset: 2px;
        }
    `;
};

/**
 * Creates text base styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const textBaseStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  box-sizing: border-box;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * Creates text variant styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Text variant
 * @returns {string} CSS string for styling
 */
export const textVariantStyles = (theme: ThemeTokens, variant?: string): string => {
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
 * Creates text size styles
 * @param {string | number} size - Text size
 * @returns {string} CSS string for styling
 */
export const textSizeStyles = (size?: string | number): string => {
  if (!size) return css``;

  if (typeof size === 'number') {
    return css`font-size: ${size}px;`;
  }

  return css`font-size: ${size};`;
};

/**
 * Creates text weight styles
 * @param {string} weight - Text weight
 * @returns {string} CSS string for styling
 */
export const textWeightStyles = (weight?: string): string => {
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
 * Creates text color styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} color - Text color
 * @returns {string} CSS string for styling
 */
export const textColorStyles = (theme: ThemeTokens, color?: string): string => {
  if (!color) return css``;

  return css`color: ${theme.colors[color as keyof typeof theme.colors] as any};`;
};

/**
 * Creates text alignment styles
 * @param {string} align - Text alignment
 * @returns {string} CSS string for styling
 */
export const textAlignStyles = (align?: string): string => {
  if (!align) return css``;

  return css`text-align: ${align};`;
};

/**
 * Creates text transformation styles
 * @param {string} transform - Text transformation
 * @returns {string} CSS string for styling
 */
export const textTransformStyles = (transform?: string): string => {
  if (!transform) return css``;

  return css`text-transform: ${transform};`;
};

/**
 * Creates text decoration styles
 * @param {string} decoration - Text decoration
 * @returns {string} CSS string for styling
 */
export const textDecorationStyles = (decoration?: string): string => {
  if (!decoration) return css``;

  return css`text-decoration: ${decoration};`;
};

/**
 * Creates text truncation styles
 * @param {'end' | 'start' | boolean} truncate - Truncate direction
 * @returns {string} CSS string for styling
 */
export const textTruncateStyles = (truncate?: 'end' | 'start' | boolean): string => {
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
 * Creates text line clamp styles
 * @param {number} lineClamp - Number of lines to clamp
 * @returns {string} CSS string for styling
 */
export const textLineClampStyles = (lineClamp?: number): string => {
  if (!lineClamp) return css``;

  return css`
    display: -webkit-box;
    -webkit-line-clamp: ${lineClamp};
    -webkit-box-orient: vertical;
    overflow: hidden;
  `;
};

/**
 * Creates text spacing styles
 * @param {string | number} lineHeight - Line height
 * @param {string | number} letterSpacing - Letter spacing
 * @returns {string} CSS string for styling
 */
export const textSpacingStyles = (lineHeight?: string | number, letterSpacing?: string | number): string => {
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
 * Creates text font family styles
 * @param {string} fontFamily - Font family
 * @returns {string} CSS string for styling
 */
export const textFontFamilyStyles = (fontFamily?: string): string => {
  if (!fontFamily) return css``;

  return css`font-family: ${fontFamily};`;
};
