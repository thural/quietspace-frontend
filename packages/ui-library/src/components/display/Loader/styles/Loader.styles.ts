/**
 * Loader Component Styles
 * 
 * Emotion CSS styles for Loader component with enterprise-grade
 * theming and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css, keyframes } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Spin animation keyframes
 */
export const spinKeyframes = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Loader container styles
 */
export const createLoaderContainerStyles = () => css`
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Create spinner styles using theme tokens
 */
export const createSpinnerStyles = (
  theme: ThemeTokens,
  size?: string,
  color?: string,
  borderWidth?: string
) => css`
    width: ${size || '30px'};
    height: ${size || '30px'};
    border: ${borderWidth || '3px'} solid ${theme.colors.background.secondary};
    border-top: ${borderWidth || '3px'} solid ${color || theme.colors.brand[500]};
    border-radius: 50%;
    animation: ${spinKeyframes} 1s linear infinite;
    transition: all 0.3s ease;
`;
