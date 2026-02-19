/**
 * Image Component Styles
 * 
 * Emotion CSS styles for the Image component with responsive features.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create image styles using theme tokens
 */
export const createImageStyles = (theme: ThemeTokens | undefined, radius?: string) => css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${radius && theme ? theme.radius[radius as keyof typeof theme.radius] || theme.radius.sm : '0'};
    transition: all 0.2s ease;
`;
