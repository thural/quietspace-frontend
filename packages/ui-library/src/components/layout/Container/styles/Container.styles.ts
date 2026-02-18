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
  getTypography
} from '@quiet-space/core-theming';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Helper functions for missing utilities
const getRadius = (theme?: ThemeTokens, size?: string): string => {
  if (!theme || !size) return theme?.radius?.md || '8px';
  return theme.radius?.[size as keyof typeof theme.radius] || size;
};

const getBorderWidth = (theme?: ThemeTokens, width?: string): string => {
  if (!width) return '1px';
  if (width === '0') return '0';
  if (width === 'thin') return '1px';
  if (width === 'medium') return '2px';
  if (width === 'thick') return '3px';
  return width;
};

const getShadow = (theme?: ThemeTokens, type?: string): string => {
  if (!theme || !type) return theme?.shadows?.md || '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
  return theme.shadows?.[type as keyof typeof theme.shadows] || theme.shadows?.md;
};

const getTransition = (
  theme?: ThemeTokens,
  properties: string = 'all',
  duration?: string,
  easing?: string
): string => {
  const durationValue = duration || '300ms';
  const easingValue = easing || 'cubic-bezier(0.4, 0, 0.2, 1)';
  return `${properties} ${durationValue} ${easingValue}`;
};

const getBreakpoint = (theme?: ThemeTokens, size?: string): string => {
  if (!theme || !size) return theme?.breakpoints?.md || '1024px';
  return theme.breakpoints?.[size as keyof typeof theme.breakpoints] || size;
};

/**
 * Container base styles
 */
export const containerBaseStyles = (theme?: ThemeTokens) => css`
  box-sizing: border-box;
  font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || 'system-ui, sans-serif'};
`;

/**
 * Container variant styles
 */
export const containerVariantStyles = (theme: ThemeTokens, variant?: string) => {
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
    default: css`
      position: relative;
    `,
  };

  return variants[variant as keyof typeof variants] || variants.default;
};

/**
 * Container size styles
 */
export const containerSizeStyles = (theme?: any, size?: string) => {
  if (!size) return '';

  const sizeMap = {
    xs: css`
      padding: ${getSpacing(theme, 'xs')};
    `,
    sm: css`
      padding: ${getSpacing(theme, 'sm')};
    `,
    md: css`
      padding: ${getSpacing(theme, 'md')};
    `,
    lg: css`
      padding: ${getSpacing(theme, 'lg')};
    `,
    xl: css`
      padding: ${getSpacing(theme, 'xl')};
    `,
  };

  return sizeMap[size as keyof typeof sizeMap] || '';
};

/**
 * Container spacing styles
 */
export const containerSpacingStyles = (theme?: any, spacing?: string | number) => {
  if (!spacing) return '';

  if (typeof spacing === 'string') {
    return css`padding: ${spacing};`;
  }

  return css`padding: ${getSpacing(theme, spacing.toString())};`;
};

/**
 * Container margin styles
 */
export const containerMarginStyles = (theme?: any, margin?: string | number) => {
  if (!margin) return '';

  if (typeof margin === 'string') {
    return css`margin: ${margin};`;
  }

  return css`margin: ${getSpacing(theme, margin.toString())};`;
};

/**
 * Container alignment styles
 */
export const containerAlignmentStyles = (verticalAlign?: string, horizontalAlign?: string) => {
  const styles = [];

  if (verticalAlign) {
    const alignmentMap = {
      top: css`align-items: flex-start;`,
      center: css`align-items: center;`,
      bottom: css`align-items: flex-end;`,
      stretch: css`align-items: stretch;`,
    };
    styles.push(alignmentMap[verticalAlign as keyof typeof alignmentMap]);
  }

  if (horizontalAlign) {
    const alignmentMap = {
      left: css`justify-content: flex-start;`,
      center: css`justify-content: center;`,
      right: css`justify-content: flex-end;`,
      stretch: css`justify-content: stretch;`,
    };
    styles.push(alignmentMap[horizontalAlign as keyof typeof alignmentMap]);
  }

  return css`${styles.join(' ')}`;
};

/**
 * Container responsive styles
 */
export const containerResponsiveStyles = (theme?: any, variant?: string) => {
  if (variant !== 'constrained') return '';

  return css`
    @media (max-width: ${getBreakpoint(theme, 'sm')}) {
      padding-left: ${getSpacing(theme, 'md')};
      padding-right: ${getSpacing(theme, 'md')};
    }
  `;
};

/**
 * Container dimension styles
 */
export const containerDimensionStyles = (fullHeight?: boolean, maxWidth?: string, minWidth?: string) => {
  const styles = [];

  if (fullHeight) {
    styles.push(css`height: 100vh;`);
  }

  if (maxWidth) {
    styles.push(css`max-width: ${maxWidth};`);
  }

  if (minWidth) {
    styles.push(css`min-width: ${minWidth};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * Container appearance styles
 */
export const containerAppearanceStyles = (theme?: any, backgroundColor?: string, borderRadius?: string, boxShadow?: string) => {
  const styles = [];

  if (backgroundColor) {
    styles.push(css`background-color: ${backgroundColor};`);
  } else {
    styles.push(css`background-color: ${getColor(theme, 'background.primary')};`);
  }

  if (borderRadius) {
    styles.push(css`border-radius: ${borderRadius};`);
  } else {
    styles.push(css`border-radius: ${getRadius(theme, 'md')};`);
  }

  if (boxShadow) {
    styles.push(css`box-shadow: ${boxShadow};`);
  } else {
    styles.push(css`box-shadow: ${getShadow(theme, 'sm')};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * Container overflow styles
 */
export const containerOverflowStyles = (overflow?: string) => {
  if (!overflow) return '';

  return css`overflow: ${overflow};`;
};
