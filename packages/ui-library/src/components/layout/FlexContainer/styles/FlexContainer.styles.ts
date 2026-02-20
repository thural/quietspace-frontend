/**
 * FlexContainer Component Styles
 * 
 * Enterprise-grade flexbox container styles using Emotion CSS with
 * theme integration, responsive design, and comprehensive layout options.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * FlexContainer component types
 */
type FlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';
type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';
type FlexJustify = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
type FlexAlign = 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
type FlexAlignSelf = 'auto' | 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';

/**
 * Creates base flex container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFlexContainerBaseStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: flex;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * Creates flex direction styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FlexDirection} direction - Flex direction value
 * @returns {string} CSS string for styling
 */
export const createFlexDirectionStyles = (
  theme: ThemeTokens,
  direction: FlexDirection = 'row'
): string => css`
  flex-direction: ${direction};
`;

/**
 * Creates flex wrap styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FlexWrap} wrap - Flex wrap value
 * @returns {string} CSS string for styling
 */
export const createFlexWrapStyles = (
  theme: ThemeTokens,
  wrap: FlexWrap = 'nowrap'
): string => css`
  flex-wrap: ${wrap};
`;

/**
 * Creates flex justify content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FlexJustify} justify - Justify content value
 * @returns {string} CSS string for styling
 */
export const createFlexJustifyStyles = (
  theme: ThemeTokens,
  justify: FlexJustify = 'flex-start'
): string => css`
  justify-content: ${justify};
`;

/**
 * Creates flex align items styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FlexAlign} align - Align items value
 * @returns {string} CSS string for styling
 */
export const createFlexAlignStyles = (
  theme: ThemeTokens,
  align: FlexAlign = 'stretch'
): string => css`
  align-items: ${align};
`;

/**
 * Creates flex gap styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} gap - Gap value (spacing token or custom value)
 * @returns {string} CSS string for styling
 */
export const createFlexGapStyles = (
  theme: ThemeTokens,
  gap?: string | number
): string => {
  if (!gap) return '';

  if (typeof gap === 'string') {
    return css`gap: ${gap};`;
  }

  const spacingMap: { [key: string]: string } = {
    '1': theme.spacing.xs,
    '2': theme.spacing.sm,
    '3': theme.spacing.md,
    '4': theme.spacing.lg,
    '5': theme.spacing.xl,
  };

  return css`gap: ${spacingMap[gap.toString()] || theme.spacing.md};`;
};

/**
 * Creates flex padding styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} spacing - Padding value (spacing token or custom value)
 * @returns {string} CSS string for styling
 */
export const createFlexSpacingStyles = (
  theme: ThemeTokens,
  spacing?: string | number
): string => {
  if (!spacing) return '';

  if (typeof spacing === 'string') {
    return css`padding: ${spacing};`;
  }

  const spacingMap: { [key: string]: string } = {
    '1': theme.spacing.xs,
    '2': theme.spacing.sm,
    '3': theme.spacing.md,
    '4': theme.spacing.lg,
    '5': theme.spacing.xl,
  };

  return css`padding: ${spacingMap[spacing.toString()] || theme.spacing.md};`;
};

/**
 * Creates flex margin styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} margin - Margin value (spacing token or custom value)
 * @returns {string} CSS string for styling
 */
export const createFlexMarginStyles = (
  theme: ThemeTokens,
  margin?: string | number
): string => {
  if (!margin) return '';

  if (typeof margin === 'string') {
    return css`margin: ${margin};`;
  }

  const spacingMap: { [key: string]: string } = {
    '1': theme.spacing.xs,
    '2': theme.spacing.sm,
    '3': theme.spacing.md,
    '4': theme.spacing.lg,
    '5': theme.spacing.xl,
  };

  return css`margin: ${spacingMap[margin.toString()] || theme.spacing.md};`;
};

/**
 * Creates responsive flex styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FlexDirection} direction - Original flex direction for responsive behavior
 * @returns {string} CSS string for styling
 */
export const createFlexResponsiveStyles = (
  theme: ThemeTokens,
  direction: FlexDirection = 'row'
): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: ${(direction === 'row' || direction === 'row-reverse') ? 'column' : direction};
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Creates flex dimension styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} minHeight - Minimum height value
 * @param {string | number} maxHeight - Maximum height value
 * @returns {string} CSS string for styling
 */
export const createFlexDimensionStyles = (
  theme: ThemeTokens,
  minHeight?: string | number,
  maxHeight?: string | number
): string => {
  const styles = [];

  if (minHeight) {
    styles.push(`min-height: ${typeof minHeight === 'number' ? `${minHeight}px` : minHeight};`);
  }

  if (maxHeight) {
    styles.push(`max-height: ${typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * Creates flex item styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} flexGrow - Flex grow value
 * @param {number} flexShrink - Flex shrink value
 * @param {string | number} flexBasis - Flex basis value
 * @param {FlexAlignSelf} alignSelf - Align self value
 * @param {number} order - Order value
 * @returns {string} CSS string for styling
 */
export const createFlexItemStyles = (
  theme: ThemeTokens,
  flexGrow?: number,
  flexShrink?: number,
  flexBasis?: string | number,
  alignSelf?: FlexAlignSelf,
  order?: number
): string => {
  const styles = [];

  if (flexGrow !== undefined) {
    styles.push(`flex-grow: ${flexGrow};`);
  }

  if (flexShrink !== undefined) {
    styles.push(`flex-shrink: ${flexShrink};`);
  }

  if (flexBasis !== undefined) {
    styles.push(`flex-basis: ${typeof flexBasis === 'number' ? `${flexBasis}px` : flexBasis};`);
  }

  if (alignSelf) {
    styles.push(`align-self: ${alignSelf};`);
  }

  if (order !== undefined) {
    styles.push(`order: ${order};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * Creates inline flex styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} inline - Whether to use inline-flex
 * @returns {string} CSS string for styling
 */
export const createFlexInlineStyles = (
  theme: ThemeTokens,
  inline: boolean = false
): string => css`
  display: ${inline ? 'inline-flex' : 'flex'};
`;

/**
 * Creates comprehensive flex container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} props - Flex container properties
 * @returns {string} CSS string for styling
 */
export const createFlexContainerStyles = (
  theme: ThemeTokens,
  props: {
    direction?: FlexDirection;
    wrap?: FlexWrap;
    justify?: FlexJustify;
    align?: FlexAlign;
    gap?: string | number;
    spacing?: string | number;
    margin?: string | number;
    inline?: boolean;
    responsive?: boolean;
    minHeight?: string | number;
    maxHeight?: string | number;
  } = {}
): string => css`
  ${createFlexContainerBaseStyles(theme)}
  ${props.direction ? createFlexDirectionStyles(theme, props.direction) : ''}
  ${props.wrap ? createFlexWrapStyles(theme, props.wrap) : ''}
  ${props.justify ? createFlexJustifyStyles(theme, props.justify) : ''}
  ${props.align ? createFlexAlignStyles(theme, props.align) : ''}
  ${createFlexGapStyles(theme, props.gap)}
  ${createFlexSpacingStyles(theme, props.spacing)}
  ${createFlexMarginStyles(theme, props.margin)}
  ${props.inline ? createFlexInlineStyles(theme, props.inline) : ''}
  ${props.responsive ? createFlexResponsiveStyles(theme, props.direction) : ''}
  ${createFlexDimensionStyles(theme, props.minHeight, props.maxHeight)}
`;

// Legacy exports for backward compatibility
/**
 * @deprecated Use createFlexContainerBaseStyles instead
 */
export const flexContainerBaseStyles = createFlexContainerBaseStyles;

/**
 * @deprecated Use createFlexDirectionStyles instead
 */
export const flexDirectionStyles = (direction?: string) => {
  const directions = {
    row: css`flex-direction: row;`,
    'row-reverse': css`flex-direction: row-reverse;`,
    column: css`flex-direction: column;`,
    'column-reverse': css`flex-direction: column-reverse;`,
  };

  return directions[direction as keyof typeof directions] || directions.row;
};

/**
 * @deprecated Use createFlexWrapStyles instead
 */
export const flexWrapStyles = (wrap?: string) => {
  const wraps = {
    nowrap: css`flex-wrap: nowrap;`,
    wrap: css`flex-wrap: wrap;`,
    'wrap-reverse': css`flex-wrap: wrap-reverse;`,
  };

  return wraps[wrap as keyof typeof wraps] || wraps.nowrap;
};

/**
 * @deprecated Use createFlexJustifyStyles instead
 */
export const flexJustifyStyles = (justify?: string) => {
  const justifies = {
    'flex-start': css`justify-content: flex-start;`,
    'flex-end': css`justify-content: flex-end;`,
    center: css`justify-content: center;`,
    'space-between': css`justify-content: space-between;`,
    'space-around': css`justify-content: space-around;`,
    'space-evenly': css`justify-content: space-evenly;`,
  };

  return justifies[justify as keyof typeof justifies] || justifies['flex-start'];
};

/**
 * @deprecated Use createFlexAlignStyles instead
 */
export const flexAlignStyles = (align?: string) => {
  const aligns = {
    'flex-start': css`align-items: flex-start;`,
    'flex-end': css`align-items: flex-end;`,
    center: css`align-items: center;`,
    stretch: css`align-items: stretch;`,
    baseline: css`align-items: baseline;`,
  };

  return aligns[align as keyof typeof aligns] || aligns.stretch;
};

/**
 * @deprecated Use createFlexGapStyles instead
 */
export const flexGapStyles = createFlexGapStyles;

/**
 * @deprecated Use createFlexSpacingStyles instead
 */
export const flexSpacingStyles = createFlexSpacingStyles;

/**
 * @deprecated Use createFlexMarginStyles instead
 */
export const flexMarginStyles = createFlexMarginStyles;

/**
 * @deprecated Use createFlexResponsiveStyles instead
 */
export const flexResponsiveStyles = createFlexResponsiveStyles;

/**
 * @deprecated Use createFlexDimensionStyles instead
 */
export const flexDimensionStyles = createFlexDimensionStyles;

/**
 * @deprecated Use createFlexItemStyles instead
 */
export const flexItemStyles = createFlexItemStyles;

/**
 * @deprecated Use createFlexInlineStyles instead
 */
export const flexInlineStyles = createFlexInlineStyles;
