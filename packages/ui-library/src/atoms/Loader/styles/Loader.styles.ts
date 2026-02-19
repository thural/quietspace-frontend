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
 * Get size utility for loader
 * 
 * @param theme - ThemeTokens object
 * @param size - Optional size override
 * @returns Size string from theme or fallback
 */
export const getSize = (theme: ThemeTokens, size?: string): string => {
  return size || theme.size.skeleton.height || '30px';
};

/**
 * Get spinner color utility
 * 
 * @param theme - ThemeTokens object
 * @param color - Optional color override
 * @returns Color string from theme or fallback
 */
export const getSpinnerColor = (theme: ThemeTokens, color?: string): string => {
  return color || theme.colors.brand[500];
};

/**
 * Get border width utility
 * 
 * @param theme - ThemeTokens object
 * @param width - Optional border width override
 * @returns Border width string from theme or fallback
 */
export const getBorderWidthUtil = (theme: ThemeTokens, width?: string): string => {
  return width ? theme.border[width as keyof typeof theme.border] : theme.border.md;
};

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
    border: ${borderWidth || theme.border.md} solid ${theme.colors.background.secondary};
    border-top: ${borderWidth || theme.border.md} solid ${color || theme.colors.brand[500]};
    border-radius: 50%;
    animation: ${spinKeyframes} 1s linear infinite;
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
`;
