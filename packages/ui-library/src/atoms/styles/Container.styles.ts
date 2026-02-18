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
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Container base styles
 */
export const containerBaseStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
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
 * Container size styles
 */
export const containerSizeStyles = (theme: ThemeTokens, size?: string) => {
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
 * Container spacing styles
 */
export const containerSpacingStyles = (theme: ThemeTokens, spacing?: string | number) => {
  if (!spacing) return '';

  if (typeof spacing === 'string') {
    return css`padding: ${spacing};`;
  }

  // Simple mapping for numeric spacing
  const spacingMap: Record<number, string> = {
    0: theme.spacing.xs,
    1: theme.spacing.xs,
    2: theme.spacing.sm,
    3: theme.spacing.md,
    4: theme.spacing.lg,
    5: theme.spacing.xl,
    6: theme.spacing['3xl'],
  };

  return css`padding: ${spacingMap[spacing]};`;
};

/**
 * Container margin styles
 */
export const containerMarginStyles = (theme: ThemeTokens, margin?: string | number) => {
  if (!margin) return '';

  if (typeof margin === 'string') {
    return css`margin: ${margin};`;
  }

  // Simple mapping for numeric margin
  const marginMap: Record<number, string> = {
    0: theme.spacing.xs,
    1: theme.spacing.xs,
    2: theme.spacing.sm,
    3: theme.spacing.md,
    4: theme.spacing.lg,
    5: theme.spacing.xl,
    6: theme.spacing['3xl'],
  };

  return css`margin: ${marginMap[margin]};`;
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
export const containerResponsiveStyles = (theme: ThemeTokens, variant?: string) => {
  if (variant !== 'constrained') return '';

  return css`
    @media (max-width: ${theme.breakpoints.sm}) {
      padding-left: ${theme.spacing.md};
      padding-right: ${theme.spacing.md};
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
export const containerAppearanceStyles = (theme: ThemeTokens, backgroundColor?: string, borderRadius?: string, boxShadow?: string) => {
  const styles = [];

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
 * Container overflow styles
 */
export const containerOverflowStyles = (overflow?: string) => {
  if (!overflow) return '';

  return css`overflow: ${overflow};`;
};
