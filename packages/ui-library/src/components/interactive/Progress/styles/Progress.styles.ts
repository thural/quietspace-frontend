/**
 * Progress Component Styles
 * 
 * Emotion CSS styles for Progress component with animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Progress stripes animation
 */
export const progressStripes = keyframes`
  0% {
    background-position: 40px 0;
  }
  100% {
    background-position: 0 0;
  }
`;

/**
 * Create progress container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'sm' | 'md' | 'lg'} size - Progress size variant
 * @returns {string} CSS string for styling
 */
export const createProgressContainerStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md'): string => {
  const sizeStyles = {
    sm: { height: '4px', fontSize: theme.typography.fontSize.xs },
    md: { height: '8px', fontSize: theme.typography.fontSize.sm },
    lg: { height: '12px', fontSize: theme.typography.fontSize.base }
  };
  
  const currentSize = sizeStyles[size] || sizeStyles.md;
  
  return css`
    width: 100%;
    height: ${currentSize.height};
    background-color: ${theme.colors.background.tertiary};
    border-radius: ${theme.radius.full};
    overflow: hidden;
    position: relative;
    font-size: ${currentSize.fontSize};
  `;
};

/**
 * Create progress bar styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} value - Progress value (0-100)
 * @param {number} max - Maximum progress value (default 100)
 * @param {string} color - Progress bar color
 * @param {boolean} striped - Whether progress bar should be striped
 * @param {boolean} animated - Whether progress bar should be animated
 * @returns {string} CSS string for styling
 */
export const createProgressBarStyles = (
  theme: ThemeTokens, 
  value: number = 0, 
  max: number = 100, 
  color?: string, 
  striped?: boolean, 
  animated?: boolean
): string => {
  const percentage = Math.min((value / max) * 100, 100);
  const barColor = color || theme.colors.brand[500];
  
  return css`
    height: 100%;
    background-color: ${barColor};
    border-radius: ${theme.radius.full};
    transition: width ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    width: ${percentage}%;
    
    ${striped && css`
      background-image: linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.15) 25%,
        transparent 25%,
        transparent 50%,
        rgba(255, 255, 255, 0.15) 50%,
        transparent 75%,
        rgba(255, 255, 255, 0.15) 75%,
        transparent
      );
      background-size: 40px 40px;
      ${animated && css`
        animation: ${progressStripes} 1s linear infinite;
      `}
    `}
  `;
};

/**
 * @deprecated Use createProgressContainerStyles instead
 */
export const createProgressContainerStyles_legacy = createProgressContainerStyles;

/**
 * @deprecated Use createProgressBarStyles instead
 */
export const createProgressBarStyles_legacy = createProgressBarStyles;
