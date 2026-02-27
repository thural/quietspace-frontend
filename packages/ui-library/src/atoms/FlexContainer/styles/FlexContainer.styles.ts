

/**
 * FlexContainer Component Styles
 * 
 * Enterprise-grade flexbox container styles using Emotion CSS with
 * theme integration. Includes direction, alignment, spacing, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * FlexContainer style configuration interface
 */
export interface IFlexContainerStylesConfig {
  direction?: string;
  wrap?: string;
  justify?: string;
  align?: string;
  gap?: string | number;
  padding?: string | number;
  margin?: string | number;
  inline?: boolean;
  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: string | number;
  alignSelf?: string;
  order?: number;
  minHeight?: string | number;
  maxHeight?: string | number;
}

/**
 * Creates comprehensive flex container styles
 * @param {IFlexContainerStylesConfig} config - Style configuration
 * @returns {string} CSS string for flex container styling
 */
export const createFlexContainerStyles = (config: IFlexContainerStylesConfig): string => {
  const {
    direction = 'row',
    wrap = 'nowrap',
    justify = 'flex-start',
    align = 'stretch',
    gap,
    padding,
    margin,
    inline = false,
    flexGrow,
    flexShrink,
    flexBasis,
    alignSelf,
    order,
    minHeight,
    maxHeight
  } = config;

  return css`
        box-sizing: border-box;
        font-family: Arial, sans-serif;
        ${flexInlineStyles(inline)}
        ${flexDirectionStyles(direction)}
        ${flexWrapStyles(wrap)}
        ${flexJustifyStyles(justify)}
        ${flexAlignStyles(align)}
        ${gap ? css`gap: ${typeof gap === 'number' ? `${gap}px` : gap};` : ''}
        ${padding ? css`padding: ${typeof padding === 'number' ? `${padding}px` : padding};` : ''}
        ${margin ? css`margin: ${typeof margin === 'number' ? `${margin}px` : margin};` : ''}
        ${flexItemStyles(flexGrow, flexShrink, flexBasis, alignSelf, order)}
        ${flexDimensionStyles(minHeight, maxHeight)}
    `;
};

/**
 * FlexContainer base styles
 */
export const flexContainerBaseStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  display: flex;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * FlexContainer direction styles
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
 * FlexContainer wrap styles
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
 * FlexContainer justify styles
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
 * FlexContainer align styles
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
 * FlexContainer gap styles
 */
export const flexGapStyles = (theme: ThemeTokens, gap?: string | number) => {
  if (!gap) return '';

  if (typeof gap === 'string') {
    return css`gap: ${gap};`;
  }

  return css`gap: ${theme.spacing[gap as unknown as keyof typeof theme.spacing]};`;
};

/**
 * FlexContainer spacing styles
 */
export const flexSpacingStyles = (theme: ThemeTokens, spacing?: string | number) => {
  if (!spacing) return '';

  if (typeof spacing === 'string') {
    return css`padding: ${spacing};`;
  }

  return css`padding: ${theme.spacing[spacing as unknown as keyof typeof theme.spacing]};`;
};

/**
 * FlexContainer margin styles
 */
export const flexMarginStyles = (theme: ThemeTokens, margin?: string | number) => {
  if (!margin) return '';

  if (typeof margin === 'string') {
    return css`margin: ${margin};`;
  }

  return css`margin: ${theme.spacing[margin as unknown as keyof typeof theme.spacing]};`;
};

/**
 * FlexContainer responsive styles
 */
export const flexResponsiveStyles = (theme: ThemeTokens, direction?: string) => {
  return css`
    @media (max-width: ${theme.breakpoints.sm}) {
      flex-direction: ${(direction === 'row' || direction === 'row-reverse') ? 'column' : direction || 'column'};
      gap: ${theme.spacing.sm};
    }
  `;
};

/**
 * FlexContainer dimension styles
 */
export const flexDimensionStyles = (minHeight?: string | number, maxHeight?: string | number) => {
  const styles = [];

  if (minHeight) {
    styles.push(css`min-height: ${typeof minHeight === 'number' ? `${minHeight}px` : minHeight};`);
  }

  if (maxHeight) {
    styles.push(css`max-height: ${typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * FlexContainer flex item styles
 */
export const flexItemStyles = (flexGrow?: number, flexShrink?: number, flexBasis?: string | number, alignSelf?: string, order?: number) => {
  const styles = [];

  if (flexGrow !== undefined) {
    styles.push(css`flex-grow: ${flexGrow};`);
  }

  if (flexShrink !== undefined) {
    styles.push(css`flex-shrink: ${flexShrink};`);
  }

  if (flexBasis !== undefined) {
    styles.push(css`flex-basis: ${typeof flexBasis === 'number' ? `${flexBasis}px` : flexBasis};`);
  }

  if (alignSelf) {
    const alignMap = {
      auto: css`align-self: auto;`,
      'flex-start': css`align-self: flex-start;`,
      'flex-end': css`align-self: flex-end;`,
      center: css`align-self: center;`,
      baseline: css`align-self: baseline;`,
      stretch: css`align-self: stretch;`,
    };
    styles.push(alignMap[alignSelf as keyof typeof alignMap]);
  }

  if (order !== undefined) {
    styles.push(css`order: ${order};`);
  }

  return css`${styles.join(' ')}`;
};

/**
 * FlexContainer inline styles
 */
export const flexInlineStyles = (inline?: boolean) => {
  return inline ? css`display: inline-flex;` : css`display: flex;`;
};
