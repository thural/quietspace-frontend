/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base flex container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Flex configuration options
 * @param {string} options.direction - Flex direction (row, column, etc.)
 * @param {string} options.align - Align items (center, start, end, etc.)
 * @param {string} options.justify - Justify content (start, center, end, etc.)
 * @param {string} options.gap - Gap between flex items
 * @param {string} options.width - Container width
 * @returns {string} CSS string for flex container styling
 */
export const createFlexContainerStyles = (
  theme: ThemeTokens,
  options: {
    direction?: string;
    align?: string;
    justify?: string;
    gap?: string;
    width?: string;
  } = {}
): string => {
  const {
    direction = 'row',
    align = 'center',
    justify = 'flex-start',
    gap = theme.spacing.sm,
    width = '100%'
  } = options;

  return css`
    display: flex;
    flex-direction: ${direction};
    align-items: ${align};
    justify-content: ${justify};
    gap: ${gap};
    width: ${width};
  `;
};
