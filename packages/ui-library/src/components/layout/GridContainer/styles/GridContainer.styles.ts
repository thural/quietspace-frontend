/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates grid container base styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for grid container base styling
 */
export const createGridContainerBaseStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: grid;
`;

/**
 * Creates grid container columns styles
 * @param {number} columns - Number of columns
 * @returns {string} CSS string for grid columns styling
 */
export const createGridContainerColumnsStyles = (columns?: number): string => css`
  grid-template-columns: repeat(${columns || 1}, 1fr);
`;

/**
 * Creates grid container gap styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} gap - Gap value
 * @returns {string} CSS string for grid gap styling
 */
export const createGridContainerGapStyles = (
  theme: ThemeTokens,
  gap?: string
): string => {
  if (!gap) return '';

  return css`
    gap: ${gap.includes('px') ? gap : theme.spacing[gap as keyof typeof theme.spacing] || gap};
  `;
};

/**
 * Creates grid container responsive styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Responsive configuration options
 * @param {boolean} options.stackOnMobile - Whether to stack on mobile
 * @param {number} options.mobileColumns - Number of columns on mobile
 * @returns {string} CSS string for responsive grid styling
 */
export const createGridContainerResponsiveStyles = (
  theme: ThemeTokens,
  options: {
    stackOnMobile?: boolean;
    mobileColumns?: number;
  } = {}
): string => {
  const { stackOnMobile = true, mobileColumns = 1 } = options;

  return css`
    @media (max-width: ${theme.breakpoints.sm}) {
      ${stackOnMobile
      ? css`grid-template-columns: 1fr;`
      : css`grid-template-columns: repeat(${mobileColumns}, 1fr);`
    }
    }
    
    @media (max-width: ${theme.breakpoints.md}) {
      grid-template-columns: repeat(Math.min(2, mobileColumns || 1), 1fr);
    }
  `;
};
