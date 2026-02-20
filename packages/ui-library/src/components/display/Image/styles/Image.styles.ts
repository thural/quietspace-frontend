/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates image styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Image configuration options
 * @param {string} options.radius - Border radius value
 * @param {string} options.objectFit - Object fit property
 * @param {string} options.width - Image width
 * @param {string} options.height - Image height
 * @param {boolean} options.hover - Whether to apply hover effects
 * @returns {string} CSS string for image styling
 */
export const createImageStyles = (
    theme: ThemeTokens,
    options: {
        radius?: string;
        objectFit?: string;
        width?: string;
        height?: string;
        hover?: boolean;
    } = {}
): string => {
    const {
        radius = 'none',
        objectFit = 'cover',
        width = '100%',
        height = '100%',
        hover = false
    } = options;

    return css`
    width: ${width};
    height: ${height};
    object-fit: ${objectFit};
    border-radius: ${radius === 'none' ? '0' : theme.radius[radius as keyof typeof theme.radius] || theme.radius.sm};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    ${hover && css`
      &:hover {
        transform: scale(1.02);
        box-shadow: ${theme.shadows.md};
      }
    `}
    
    // Loading state
    &.loading {
      opacity: 0.7;
      filter: blur(2px);
    }
    
    // Error state
    &.error {
      opacity: 0.5;
      filter: grayscale(100%);
    }
  `;
};
