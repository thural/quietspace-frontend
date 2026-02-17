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
import { 
  getSpacing, 
  getColor, 
  getRadius, 
  getBorderWidth, 
  getShadow, 
  getTransition,
  getBreakpoint
} from '../../utils';

/**
 * Container base styles
 */
export const containerBaseStyles = (theme?: any) => css`
  box-sizing: border-box;
  font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || 'system-ui, sans-serif'};
`;

/**
 * Container variant styles
 */
export const containerVariantStyles = (theme?: any, variant?: string) => {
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
      max-width: ${theme?.breakpoints?.xl || getBreakpoint(theme, 'lg')};
      margin: 0 auto;
      padding-left: ${getSpacing(theme, 'lg')};
      padding-right: ${getSpacing(theme, 'lg')};
    `,
    default: css``
  };

  return variants[variant as keyof typeof variants] || variants.default;
};

/**
 * Container size styles
 */
export const containerSizeStyles = (theme?: any, size?: string) => {
  const sizes = {
    xs: css`max-width: ${theme?.breakpoints?.xs || '320px'};`,
    sm: css`max-width: ${theme?.breakpoints?.sm || '640px'};`,
    md: css`max-width: ${theme?.breakpoints?.md || '768px'};`,
    lg: css`max-width: ${theme?.breakpoints?.lg || '1024px'};`,
    xl: css`max-width: ${theme?.breakpoints?.xl || '1280px'};`
  };

  return sizes[size as keyof typeof sizes] || css``;
};

/**
 * Container spacing styles
 */
export const containerSpacingStyles = (theme?: any, padding?: string | any) => {
  if (!padding) return css``;
  
  if (typeof padding === 'string') {
    return css`padding: ${padding};`;
  }

  return css`padding: ${getSpacing(theme, padding)};`;
};

/**
 * Container margin styles
 */
export const containerMarginStyles = (theme?: any, margin?: string | any) => {
  if (!margin) return css``;
  
  if (typeof margin === 'string') {
    return css`margin: ${margin};`;
  }

  return css`margin: ${getSpacing(theme, margin)};`;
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
export const containerResponsiveStyles = (theme?: any, variant?: string) => {
  if (variant === 'constrained') {
    return css`
      @media (max-width: ${theme?.breakpoints?.md || '768px'}) {
        padding-left: ${getSpacing(theme, 'md')};
        padding-right: ${getSpacing(theme, 'md')};
      }
      @media (max-width: ${theme?.breakpoints?.sm || '640px'}) {
        padding-left: ${getSpacing(theme, 'sm')};
        padding-right: ${getSpacing(theme, 'sm')};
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
