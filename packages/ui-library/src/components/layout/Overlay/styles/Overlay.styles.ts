/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base overlay container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Overlay configuration options
 * @param {string} options.backgroundColor - Background color with opacity
 * @param {number} options.zIndex - Z-index for stacking
 * @param {boolean} options.blur - Whether to apply backdrop blur
 * @returns {string} CSS string for overlay container styling
 */
export const createOverlayContainerStyles = (
  theme: ThemeTokens,
  options: {
    backgroundColor?: string;
    zIndex?: number;
    blur?: boolean;
  } = {}
): string => {
  const {
    backgroundColor = 'rgba(0, 0, 0, 0.5)',
    zIndex = 1000,
    blur = false
  } = options;

  return css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${backgroundColor};
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: ${zIndex};
    
    ${blur && css`
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
    `}
    
    // Animation support
    animation: fadeIn ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `;
};
