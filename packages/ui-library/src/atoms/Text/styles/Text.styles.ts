/**
 * Text Component Styles
 * 
 * Enterprise Emotion CSS styles for the Text component
 * following theme system patterns and responsive design.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { TypographyProps } from '../../../types';
import { typographyPropsToStyles } from '../../../utils';

/**
 * Creates styles for text component using theme tokens
 * 
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {TypographyProps} typographyProps - Typography properties for styling
 * @returns {string} CSS string for styling
 */
export const textStyles = (theme: ThemeTokens, typographyProps?: TypographyProps): string => css`
  margin: 0;
  box-sizing: border-box;
  ${typographyProps ? typographyPropsToStyles(typographyProps, theme) : ''}
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${typographyProps?.size ?
    `calc(${typeof typographyProps.size === 'number' ? typographyProps.size + 'px' : typographyProps.size} * 0.9)` :
    'inherit'
  };
  }
`;
