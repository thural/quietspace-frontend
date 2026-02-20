/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates overlay with store container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Overlay configuration options
 * @param {string} options.cursor - Cursor style
 * @param {boolean} options.interactive - Whether overlay is interactive
 * @returns {string} CSS string for overlay with store container styling
 */
export const createOverlayWithStoreStyles = (
  theme: ThemeTokens,
  options: {
    cursor?: string;
    interactive?: boolean;
  } = {}
): string => {
  const { cursor = 'pointer', interactive = true } = options;

  return css`
    cursor: ${interactive ? cursor : 'default'};
    
    ${interactive && css`
      &:hover {
        opacity: 0.9;
      }
      
      &:active {
        opacity: 0.8;
      }
    `}
    
    // Animation support
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  `;
};
