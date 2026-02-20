/**
 * CenterContainer Component Styles
 * 
 * Enterprise-grade centering container styles using Emotion CSS with
 * theme integration, responsive design, and comprehensive layout options.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * CenterContainer component variants
 */
type CenterVariant = 'default' | 'fullscreen' | 'inline';

/**
 * Creates base center container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCenterContainerBaseStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Creates responsive styles for center containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCenterContainerResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Creates variant styles for center containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {CenterVariant} variant - Style variant for the container
 * @returns {string} CSS string for styling
 */
export const createCenterContainerVariantStyles = (
  theme: ThemeTokens,
  variant: CenterVariant = 'default'
): string => css`
  ${(() => {
    switch (variant) {
      case 'fullscreen':
        return css`
          width: 100vw;
          height: 100vh;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 1000;
        `;
      case 'inline':
        return css`
          display: inline-flex;
        `;
      default:
        return css``;
    }
  })()};
`;

/**
 * Creates spacing styles for center containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} padding - Padding value (spacing token or custom value)
 * @param {string | number} margin - Margin value (spacing token or custom value)
 * @returns {string} CSS string for styling
 */
export const createCenterContainerSpacingStyles = (
  theme: ThemeTokens,
  padding?: string | number,
  margin?: string | number
): string => {
  const styles: string[] = [];

  if (padding) {
    if (typeof padding === 'string') {
      styles.push(`padding: ${padding};`);
    } else {
      const spacingMap: { [key: string]: string } = {
        '1': theme.spacing.xs,
        '2': theme.spacing.sm,
        '3': theme.spacing.md,
        '4': theme.spacing.lg,
        '5': theme.spacing.xl,
      };
      styles.push(`padding: ${spacingMap[padding.toString()] || theme.spacing.md};`);
    }
  }

  if (margin) {
    if (typeof margin === 'string') {
      styles.push(`margin: ${margin};`);
    } else {
      const spacingMap: { [key: string]: string } = {
        '1': theme.spacing.xs,
        '2': theme.spacing.sm,
        '3': theme.spacing.md,
        '4': theme.spacing.lg,
        '5': theme.spacing.xl,
      };
      styles.push(`margin: ${spacingMap[margin.toString()] || theme.spacing.md};`);
    }
  }

  return css`${styles.join(' ')}`;
};

/**
 * Creates dimension styles for center containers using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} width - Width value
 * @param {string | number} height - Height value
 * @param {string | number} maxWidth - Maximum width value
 * @param {string | number} maxHeight - Maximum height value
 * @returns {string} CSS string for styling
 */
export const createCenterContainerDimensionStyles = (
  theme: ThemeTokens,
  width?: string | number,
  height?: string | number,
  maxWidth?: string | number,
  maxHeight?: string | number
): string => {
  const styles: string[] = [];

  if (width) {
    const widthValue = typeof width === 'number' ? width + 'px' : width;
    styles.push(`width: ${widthValue};`);
  }

  if (height) {
    const heightValue = typeof height === 'number' ? height + 'px' : height;
    styles.push(`height: ${heightValue};`);
  }

  if (maxWidth) {
    const maxWidthValue = typeof maxWidth === 'number' ? maxWidth + 'px' : maxWidth;
    styles.push(`max-width: ${maxWidthValue};`);
  }

  if (maxHeight) {
    const maxHeightValue = typeof maxHeight === 'number' ? maxHeight + 'px' : maxHeight;
    styles.push(`max-height: ${maxHeightValue};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * Creates comprehensive center container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} props - Center container properties
 * @returns {string} CSS string for styling
 */
export const createCenterContainerStyles = (
  theme: ThemeTokens,
  props: {
    variant?: CenterVariant;
    padding?: string | number;
    margin?: string | number;
    width?: string | number;
    height?: string | number;
    maxWidth?: string | number;
    maxHeight?: string | number;
    responsive?: boolean;
  } = {}
): string => {
  const baseStyles = createCenterContainerBaseStyles(theme);
  const variantStyles = props.variant ? createCenterContainerVariantStyles(theme, props.variant) : '';
  const spacingStyles = createCenterContainerSpacingStyles(theme, props.padding, props.margin);
  const dimensionStyles = createCenterContainerDimensionStyles(theme, props.width, props.height, props.maxWidth, props.maxHeight);
  const responsiveStyles = props.responsive ? createCenterContainerResponsiveStyles(theme) : '';

  const allStyles = baseStyles + variantStyles + spacingStyles + dimensionStyles + responsiveStyles;
  return css(allStyles);
};

// Legacy exports for backward compatibility
/**
 * @deprecated Use createCenterContainerBaseStyles instead
 */
export const centerContainerBaseStyles = createCenterContainerBaseStyles;

/**
 * @deprecated Use createCenterContainerResponsiveStyles instead
 */
export const centerContainerResponsiveStyles = createCenterContainerResponsiveStyles;

/**
 * @deprecated Use createCenterContainerVariantStyles instead
 */
export const centerContainerVariantStyles = (variant?: string, theme?: ThemeTokens) => {
  const variants = {
    default: css(''),
    fullscreen: css('width: 100vw; height: 100vh; position: fixed; top: 0; left: 0;'),
    inline: css('display: inline-flex;'),
  };

  return variants[variant as keyof typeof variants] || variants.default;
};
