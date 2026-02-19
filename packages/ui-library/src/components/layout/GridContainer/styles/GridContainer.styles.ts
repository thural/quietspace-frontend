/**
 * GridContainer Component Styles
 * 
 * Enterprise-grade grid container styles using Emotion CSS with
 * theme integration. Includes responsive grid design and gap management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * GridContainer base styles
 * 
 * @param theme - ThemeTokens object
 * @returns Base styles CSS
 */
export const gridContainerBaseStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  display: grid;
`;

/**
 * GridContainer columns styles
 * 
 * @param columns - Number of columns
 * @returns Columns styles CSS
 */
export const gridContainerColumnsStyles = (columns?: number) => css`
  grid-template-columns: repeat(${columns || 1}, 1fr);
`;

/**
 * GridContainer gap styles
 * 
 * @param gap - Gap value
 * @param theme - ThemeTokens object
 * @returns Gap styles CSS
 */
export const gridContainerGapStyles = (gap?: string, theme?: ThemeTokens) => {
  if (!gap) return '';

  return css`
    gap: ${gap.includes('px') ? gap : theme?.spacing[gap as keyof typeof theme.spacing] || gap};
  `;
};

/**
 * GridContainer responsive styles
 * 
 * @param theme - ThemeTokens object
 * @returns Responsive styles CSS
 */
export const gridContainerResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;
