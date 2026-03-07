/**
 * Container Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for Container component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Container variant type
 */
type ContainerVariant = 'centered' | 'fluid' | 'constrained' | 'default';

/**
 * Container size type
 */
type ContainerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Container overflow type
 */
type ContainerOverflow = 'visible' | 'hidden' | 'scroll' | 'auto';

/**
 * Creates container base styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for base styling
 */
export const createContainerBaseStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * Creates container variant styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ContainerVariant} variant - Container variant
 * @returns {string} CSS string for variant styling
 */
export const createContainerVariantStyles = (theme: ThemeTokens, variant: ContainerVariant = 'default'): string => {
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
      max-width: ${theme.breakpoints.xl};
      margin: 0 auto;
      padding-left: ${theme.spacing.lg};
      padding-right: ${theme.spacing.lg};
    `,
    default: css``
  };

  return variants[variant] || variants.default;
};

/**
 * Creates container size styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ContainerSize} size - Container size
 * @returns {string} CSS string for size styling
 */
export const createContainerSizeStyles = (theme: ThemeTokens, size: ContainerSize): string => {
  const sizes = {
    xs: css`max-width: ${theme.breakpoints.xs};`,
    sm: css`max-width: ${theme.breakpoints.sm};`,
    md: css`max-width: ${theme.breakpoints.md};`,
    lg: css`max-width: ${theme.breakpoints.lg};`,
    xl: css`max-width: ${theme.breakpoints.xl};`
  };

  return sizes[size] || css``;
};

/**
 * Creates container spacing styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | ContainerSize} padding - Padding value
 * @returns {string} CSS string for spacing styling
 */
export const createContainerSpacingStyles = (theme: ThemeTokens, padding?: string | ContainerSize): string => {
  if (!padding) return css``;

  if (typeof padding === 'string') {
    return css`padding: ${padding};`;
  }

  return css`padding: ${theme.spacing[padding]};`;
};

/**
 * Creates container margin styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | ContainerSize} margin - Margin value
 * @returns {string} CSS string for margin styling
 */
export const createContainerMarginStyles = (theme: ThemeTokens, margin?: string | ContainerSize): string => {
  if (!margin) return css``;

  if (typeof margin === 'string') {
    return css`margin: ${margin};`;
  }

  return css`margin: ${theme.spacing[margin]};`;
};

/**
 * Creates container alignment styles
 * @param {string} verticalAlign - Vertical alignment
 * @param {string} horizontalAlign - Horizontal alignment
 * @returns {string} CSS string for alignment styling
 */
export const createContainerAlignmentStyles = (verticalAlign?: string, horizontalAlign?: string): string => css`
  ${verticalAlign ? `align-items: ${verticalAlign};` : ''}
  ${horizontalAlign ? `justify-content: ${horizontalAlign};` : ''}
`;

/**
 * Creates container responsive styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ContainerVariant} variant - Container variant
 * @returns {string} CSS string for responsive styling
 */
export const createContainerResponsiveStyles = (theme: ThemeTokens, variant: ContainerVariant): string => {
  if (variant === 'constrained') {
    return css`
      @media (max-width: ${theme.breakpoints.md}) {
        padding-left: ${theme.spacing.md};
        padding-right: ${theme.spacing.md};
      }
      @media (max-width: ${theme.breakpoints.sm}) {
        padding-left: ${theme.spacing.sm};
        padding-right: ${theme.spacing.sm};
      }
    `;
  }
  return css``;
};

/**
 * Creates container dimension styles
 * @param {boolean} fullHeight - Whether container should be full height
 * @param {string} maxWidth - Maximum width
 * @param {string} minWidth - Minimum width
 * @returns {string} CSS string for dimension styling
 */
export const createContainerDimensionStyles = (fullHeight?: boolean, maxWidth?: string, minWidth?: string): string => css`
  ${fullHeight ? 'height: 100%;' : ''}
  ${maxWidth ? `max-width: ${maxWidth};` : ''}
  ${minWidth ? `min-width: ${minWidth};` : ''}
`;

/**
 * Creates container appearance styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} backgroundColor - Background color
 * @param {string} borderRadius - Border radius
 * @param {string} boxShadow - Box shadow
 * @returns {string} CSS string for appearance styling
 */
export const createContainerAppearanceStyles = (theme: ThemeTokens, backgroundColor?: string, borderRadius?: string, boxShadow?: string): string => css`
  ${backgroundColor ? `background-color: ${backgroundColor};` : ''}
  ${borderRadius ? `border-radius: ${borderRadius};` : ''}
  ${boxShadow ? `box-shadow: ${boxShadow};` : ''}
`;

/**
 * Creates container overflow styles
 * @param {ContainerOverflow} overflow - Overflow behavior
 * @returns {string} CSS string for overflow styling
 */
export const createContainerOverflowStyles = (overflow: ContainerOverflow): string => {
  const overflowStyles = {
    visible: css`overflow: visible;`,
    hidden: css`overflow: hidden;`,
    scroll: css`overflow: scroll;`,
    auto: css`overflow: auto;`
  };

  return overflowStyles[overflow] || css``;
};

// Legacy exports for backward compatibility
/** @deprecated Use createContainerBaseStyles instead */
export const containerBaseStyles = (theme?: ThemeTokens) => css`
  box-sizing: border-box;
  font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || 'system-ui, -apple-system, sans-serif'};
`;

/** @deprecated Use createContainerVariantStyles instead */
export const containerVariantStyles = (theme?: ThemeTokens, variant?: ContainerVariant) => {
  // Legacy implementation with fallbacks
  const variants = {
    centered: css`display: flex; align-items: center; justify-content: center; margin: 0 auto;`,
    fluid: css`width: 100%; max-width: none;`,
    constrained: css`width: 100%; margin: 0 auto; padding-left: 1rem; padding-right: 1rem;`,
    default: css``
  };
  return variants[variant || 'default'];
};

/** @deprecated Use createContainerSizeStyles instead */
export const containerSizeStyles = (theme?: ThemeTokens, size?: ContainerSize) => {
  const sizes = {
    xs: css`max-width: 480px;`,
    sm: css`max-width: 640px;`,
    md: css`max-width: 768px;`,
    lg: css`max-width: 1024px;`,
    xl: css`max-width: 1280px;`
  };
  return sizes[size || 'md'];
};

/** @deprecated Use createContainerSpacingStyles instead */
export const containerSpacingStyles = (theme?: ThemeTokens, padding?: string | any) => {
  if (!padding) return css``;
  if (typeof padding === 'string') return css`padding: ${padding};`;
  return css`padding: ${theme?.spacing?.[padding] || '1rem'};`;
};

/** @deprecated Use createContainerMarginStyles instead */
export const containerMarginStyles = (theme?: ThemeTokens, margin?: string | any) => {
  if (!margin) return css``;
  if (typeof margin === 'string') return css`margin: ${margin};`;
  return css`margin: ${theme?.spacing?.[margin] || '1rem'};`;
};

/** @deprecated Use createContainerAlignmentStyles instead */
export const containerAlignmentStyles = (verticalAlign?: string, horizontalAlign?: string) => css`
  ${verticalAlign ? `align-items: ${verticalAlign};` : ''}
  ${horizontalAlign ? `justify-content: ${horizontalAlign};` : ''}
`;

/** @deprecated Use createContainerResponsiveStyles instead */
export const containerResponsiveStyles = (theme?: ThemeTokens, variant?: ContainerVariant) => {
  if (variant === 'constrained') {
    return css`
      @media (max-width: 768px) { padding-left: 1rem; padding-right: 1rem; }
      @media (max-width: 640px) { padding-left: 0.75rem; padding-right: 0.75rem; }
    `;
  }
  return css``;
};

/** @deprecated Use createContainerDimensionStyles instead */
export const containerDimensionStyles = (fullHeight?: boolean, maxWidth?: string, minWidth?: string) => css`
  ${fullHeight ? 'height: 100%;' : ''}
  ${maxWidth ? `max-width: ${maxWidth};` : ''}
  ${minWidth ? `min-width: ${minWidth};` : ''}
`;

/** @deprecated Use createContainerAppearanceStyles instead */
export const containerAppearanceStyles = (theme?: ThemeTokens, backgroundColor?: string, borderRadius?: string, boxShadow?: string) => css`
  ${backgroundColor ? `background-color: ${backgroundColor};` : ''}
  ${borderRadius ? `border-radius: ${borderRadius};` : ''}
  ${boxShadow ? `box-shadow: ${boxShadow};` : ''}
`;

/** @deprecated Use createContainerOverflowStyles instead */
export const containerOverflowStyles = (overflow: ContainerOverflow) => {
  const overflowStyles = {
    visible: css`overflow: visible;`,
    hidden: css`overflow: hidden;`,
    scroll: css`overflow: scroll;`,
    auto: css`overflow: auto;`
  };
  return overflowStyles[overflow] || css``;
};
