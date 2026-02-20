/**
 * Container Component Styles
 * 
 * Enterprise-grade container styles using Emotion CSS with
 * theme integration. Includes variants, spacing, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates container base styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createContainerBaseStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * @deprecated Use createContainerBaseStyles instead
 */
export const containerBaseStyles = createContainerBaseStyles;

/**
 * Creates container variant styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Container variant (centered, fluid, constrained, default)
 * @returns {string} CSS string for styling
 */
export const createContainerVariantStyles = (theme: ThemeTokens, variant?: string): string => {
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
    default: css`
      position: relative;
    `,
  };

  return variants[variant as keyof typeof variants] || variants.default;
};

/**
 * @deprecated Use createContainerVariantStyles instead
 */
export const containerVariantStyles = createContainerVariantStyles;

/**
 * Creates container size styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} size - Container size (xs, sm, md, lg, xl)
 * @returns {string} CSS string for styling
 */
export const createContainerSizeStyles = (theme: ThemeTokens, size?: string): string => {
  if (!size) return '';

  const sizeMap = {
    xs: css`
      padding: ${theme.spacing.xs};
    `,
    sm: css`
      padding: ${theme.spacing.sm};
    `,
    md: css`
      padding: ${theme.spacing.md};
    `,
    lg: css`
      padding: ${theme.spacing.lg};
    `,
    xl: css`
      padding: ${theme.spacing.xl};
    `,
  };

  return sizeMap[size as keyof typeof sizeMap] || '';
};

/**
 * @deprecated Use createContainerSizeStyles instead
 */
export const containerSizeStyles = createContainerSizeStyles;

/**
 * Creates container spacing styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} spacing - Spacing value (spacing token or custom value)
 * @returns {string} CSS string for styling
 */
export const createContainerSpacingStyles = (theme: ThemeTokens, spacing?: string | number): string => {
  if (!spacing) return '';

  if (typeof spacing === 'string') {
    return css`padding: ${spacing};`;
  }

  return css`padding: ${theme.spacing.md};`;
};

/**
 * @deprecated Use createContainerSpacingStyles instead
 */
export const containerSpacingStyles = createContainerSpacingStyles;

/**
 * Creates container margin styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} margin - Margin value (spacing token or custom value)
 * @returns {string} CSS string for styling
 */
export const createContainerMarginStyles = (theme: ThemeTokens, margin?: string | number): string => {
  if (!margin) return '';

  if (typeof margin === 'string') {
    return css`margin: ${margin};`;
  }

  return css`margin: ${theme.spacing.md};`;
};

/**
 * @deprecated Use createContainerMarginStyles instead
 */
export const containerMarginStyles = createContainerMarginStyles;

/**
 * Creates container alignment styles
 * @param {string} verticalAlign - Vertical alignment (top, center, bottom, stretch)
 * @param {string} horizontalAlign - Horizontal alignment (left, center, right, stretch)
 * @returns {string} CSS string for styling
 */
export const createContainerAlignmentStyles = (verticalAlign?: string, horizontalAlign?: string): string => {
  const styles = []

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
 * @deprecated Use createContainerAlignmentStyles instead
 */
export const containerAlignmentStyles = createContainerAlignmentStyles;

/**
 * Creates container responsive styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Container variant for responsive behavior
 * @returns {string} CSS string for styling
 */
export const createContainerResponsiveStyles = (theme: ThemeTokens, variant?: string): string => {
  if (variant !== 'constrained') return '';

  return css`
    @media (max-width: ${theme.breakpoints.sm}) {
      padding-left: ${theme.spacing.md};
      padding-right: ${theme.spacing.md};
    }
  `;
};

/**
 * @deprecated Use createContainerResponsiveStyles instead
 */
export const containerResponsiveStyles = createContainerResponsiveStyles;

/**
 * Creates container dimension styles
 * @param {boolean} fullHeight - Whether to use full viewport height
 * @param {string} maxWidth - Maximum width value
 * @param {string} minWidth - Minimum width value
 * @returns {string} CSS string for styling
 */
export const createContainerDimensionStyles = (fullHeight?: boolean, maxWidth?: string, minWidth?: string): string => {
  const styles = []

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
 * @deprecated Use createContainerDimensionStyles instead
 */
export const containerDimensionStyles = createContainerDimensionStyles;

/**
 * Creates container appearance styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} backgroundColor - Background color value
 * @param {string} borderRadius - Border radius value
 * @param {string} boxShadow - Box shadow value
 * @returns {string} CSS string for styling
 */
export const createContainerAppearanceStyles = (theme: ThemeTokens, backgroundColor?: string, borderRadius?: string, boxShadow?: string): string => {
  const styles = []

  if (backgroundColor) {
    styles.push(css`background-color: ${backgroundColor};`);
  } else {
    styles.push(css`background-color: ${theme.colors.background.primary};`);
  }

  if (borderRadius) {
    styles.push(css`border-radius: ${borderRadius};`);
  } else {
    styles.push(css`border-radius: ${theme.radius.md};`);
  }

  if (boxShadow) {
    styles.push(css`box-shadow: ${boxShadow};`);
  } else {
    styles.push(css`box-shadow: ${theme.shadows.sm};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * @deprecated Use createContainerAppearanceStyles instead
 */
export const containerAppearanceStyles = createContainerAppearanceStyles;

/**
 * Creates container overflow styles
 * @param {string} overflow - Overflow value (visible, hidden, scroll, auto)
 * @returns {string} CSS string for styling
 */
export const createContainerOverflowStyles = (overflow?: string): string => {
  if (!overflow) return '';

  return css`overflow: ${overflow};`;
};

/**
 * @deprecated Use createContainerOverflowStyles instead
 */
export const containerOverflowStyles = createContainerOverflowStyles;
