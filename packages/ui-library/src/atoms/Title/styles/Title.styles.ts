/**
 * Title Component Styles
 * 
 * Basic styles for the Title component using @emotion/css
 */

import { css } from '@emotion/css';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base styles for title component
 */
export const createTitleStyles = (theme: ThemeTokens) => css`
  margin: 0;
  box-sizing: border-box;
  font-weight: bold;
  color: ${theme.colors.text.primary};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 0.9em;
  }
  
  /* Accessibility improvements */
  &:focus {
    outline: 2px solid ${theme.colors.brand?.[500] || theme.colors.text.primary};
    outline-offset: 2px;
  }
`;

/**
 * Creates variant-specific styles for title
 */
export const createVariantStyles = (theme: ThemeTokens, variant?: string) => {
  const variants = {
    h1: css`
      font-size: ${theme.typography.fontSize['2xl']};
      line-height: ${theme.typography.lineHeight.tight};
    `,
    h2: css`
      font-size: ${theme.typography.fontSize.xl};
      line-height: ${theme.typography.lineHeight.tight};
    `,
    h3: css`
      font-size: ${theme.typography.fontSize.lg};
      line-height: ${theme.typography.lineHeight.normal};
    `,
    h4: css`
      font-size: ${theme.typography.fontSize.base};
      line-height: ${theme.typography.lineHeight.normal};
    `,
    h5: css`
      font-size: ${theme.typography.fontSize.sm};
      line-height: ${theme.typography.lineHeight.normal};
    `,
    h6: css`
      font-size: ${theme.typography.fontSize.sm};
      line-height: ${theme.typography.lineHeight.normal};
      font-weight: ${theme.typography.fontWeight.medium};
    `
  };

  return variants[variant as keyof typeof variants] || variants.h1;
};

/**
 * Creates size-specific styles
 */
export const createSizeStyles = (size?: string) => {
  if (!size) return '';

  return css`
    font-size: ${size};
  `;
};

/**
 * Creates weight-specific styles
 */
export const createWeightStyles = (weight?: string) => {
  if (!weight) return '';

  return css`
    font-weight: ${weight};
  `;
};

/**
 * Creates color-specific styles
 */
export const createColorStyles = (theme: ThemeTokens, color?: string) => {
  if (!color) return '';

  // Handle color tokens like "text.primary", "primary", etc.
  if (color.includes('.')) {
    const [category, shade] = color.split('.');
    const colorValue = (theme.colors as any)[category]?.[shade];
    if (colorValue) {
      return css`color: ${colorValue};`;
    }
  }

  // Handle direct color tokens
  if ((theme.colors as any)[color]) {
    return css`color: ${(theme.colors as any)[color]};`;
  }

  // Handle direct color values
  return css`color: ${color};`;
};

/**
 * Creates alignment styles
 */
export const createAlignStyles = (align?: string) => {
  if (!align) return '';

  return css`
    text-align: ${align};
  `;
};

/**
 * Creates transform styles
 */
export const createTransformStyles = (transform?: string) => {
  if (!transform) return '';

  return css`
    text-transform: ${transform};
  `;
};

/**
 * Creates decoration styles
 */
export const createDecorationStyles = (decoration?: string) => {
  if (!decoration) return '';

  return css`
    text-decoration: ${decoration};
  `;
};

/**
 * Creates truncate styles
 */
export const createTruncateStyles = (truncate?: boolean) => {
  if (!truncate) return '';

  return css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `;
};

/**
 * Creates line clamp styles
 */
export const createLineClampStyles = (lineClamp?: number) => {
  if (!lineClamp) return '';

  return css`
    display: -webkit-box;
    -webkit-line-clamp: ${lineClamp};
    -webkit-box-orient: vertical;
    overflow: hidden;
  `;
};

/**
 * Creates spacing styles
 */
export const createSpacingStyles = (lineHeight?: string, letterSpacing?: string) => {
  let styles = '';

  if (lineHeight) {
    styles += `line-height: ${lineHeight};`;
  }

  if (letterSpacing) {
    styles += `letter-spacing: ${letterSpacing};`;
  }

  return css`${styles}`;
};

/**
 * Creates font family styles
 */
export const createFontFamilyStyles = (fontFamily?: string) => {
  if (!fontFamily) return '';

  return css`
    font-family: ${fontFamily};
  `;
};

// Legacy export for backward compatibility
export const titleStyles = createTitleStyles;
