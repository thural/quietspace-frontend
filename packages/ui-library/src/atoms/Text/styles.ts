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
import { 
  getTypography, 
  getColor, 
  getSpacing 
} from '../../utils';

/**
 * Text base styles
 */
export const textBaseStyles = (theme?: any) => css`
  margin: 0;
  box-sizing: border-box;
  font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || 'system-ui, sans-serif'};
`;

/**
 * Text variant styles
 */
export const textVariantStyles = (theme?: any, variant?: string) => {
  const variants = {
    h1: css`
      font-size: ${getTypography(theme, 'h1.fontSize') || '2.5rem'};
      font-weight: ${getTypography(theme, 'h1.fontWeight') || '700'};
      line-height: ${getTypography(theme, 'h1.lineHeight') || '1.2'};
    `,
    h2: css`
      font-size: ${getTypography(theme, 'h2.fontSize') || '2rem'};
      font-weight: ${getTypography(theme, 'h2.fontWeight') || '600'};
      line-height: ${getTypography(theme, 'h2.lineHeight') || '1.3'};
    `,
    h3: css`
      font-size: ${getTypography(theme, 'h3.fontSize') || '1.75rem'};
      font-weight: ${getTypography(theme, 'h3.fontWeight') || '600'};
      line-height: ${getTypography(theme, 'h3.lineHeight') || '1.4'};
    `,
    h4: css`
      font-size: ${getTypography(theme, 'h4.fontSize') || '1.5rem'};
      font-weight: ${getTypography(theme, 'h4.fontWeight') || '600'};
      line-height: ${getTypography(theme, 'h4.lineHeight') || '1.4'};
    `,
    h5: css`
      font-size: ${getTypography(theme, 'h5.fontSize') || '1.25rem'};
      font-weight: ${getTypography(theme, 'h5.fontWeight') || '600'};
      line-height: ${getTypography(theme, 'h5.lineHeight') || '1.5'};
    `,
    h6: css`
      font-size: ${getTypography(theme, 'h6.fontSize') || '1.125rem'};
      font-weight: ${getTypography(theme, 'h6.fontWeight') || '600'};
      line-height: ${getTypography(theme, 'h6.lineHeight') || '1.5'};
    `,
    body1: css`
      font-size: ${getTypography(theme, 'body1.fontSize') || '1rem'};
      font-weight: ${getTypography(theme, 'body1.fontWeight') || '400'};
      line-height: ${getTypography(theme, 'body1.lineHeight') || '1.5'};
    `,
    body2: css`
      font-size: ${getTypography(theme, 'body2.fontSize') || '0.875rem'};
      font-weight: ${getTypography(theme, 'body2.fontWeight') || '400'};
      line-height: ${getTypography(theme, 'body2.lineHeight') || '1.5'};
    `,
    caption: css`
      font-size: ${getTypography(theme, 'caption.fontSize') || '0.75rem'};
      font-weight: ${getTypography(theme, 'caption.fontWeight') || '400'};
      line-height: ${getTypography(theme, 'caption.lineHeight') || '1.4'};
    `,
    overline: css`
      font-size: ${getTypography(theme, 'overline.fontSize') || '0.75rem'};
      font-weight: ${getTypography(theme, 'overline.fontWeight') || '600'};
      line-height: ${getTypography(theme, 'overline.lineHeight') || '1.4'};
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
export const textColorStyles = (theme?: any, color?: string) => {
  if (!color) return css``;
  
  return css`color: ${getColor(theme, color) || color};`;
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
