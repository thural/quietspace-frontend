/**
 * Progress Component Styles
 * 
 * Enterprise Emotion CSS styles for Progress component with
 * comprehensive theme integration and responsive design.
 * Following 2025-2026 style standards with direct theme access.
 */

/** @jsxImportSource @emotion/css */
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Progress animation keyframes
 */
const progressKeyframes = keyframes`
    0% { background-position: 0 0; }
    100% { background-position: 40px 0; }
`;

/**
 * Creates progress container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} size - Progress bar size
 * @returns {string} CSS string for progress container styling
 */
export const createProgressContainerStyles = (theme: ThemeTokens, size: string): string => css`
  width: 100%;
  height: ${size};
  background-color: ${theme.colors.background.tertiary};
  border-radius: ${theme.radius.full};
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
`;

/**
 * Creates progress bar styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} size - Progress bar size
 * @param {number} percentage - Progress percentage
 * @param {boolean} striped - Whether to show stripes
 * @param {boolean} animated - Whether to animate
 * @returns {string} CSS string for progress bar styling
 */
export const createProgressBarStyles = (
  theme: ThemeTokens,
  size: string,
  percentage: number,
  striped: boolean = false,
  animated: boolean = false
): string => css`
  height: 100%;
  width: ${percentage}%;
  background-color: ${theme.colors.brand?.[500] || theme.colors.text.primary};
  border-radius: ${theme.radius.full};
  transition: width 0.3s ease;
  
  ${striped && css`
    background-image: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.15) 25%,
      transparent 25%,
      transparent 50%,
      rgba(255, 255, 255, 0.15) 50%,
      rgba(255, 255, 255, 0.15) 75%,
      transparent 75%,
      transparent
    );
    background-size: 40px 40px;
  `}
  
  ${animated && css`
    animation: ${progressKeyframes} 1s linear infinite;
  `}
`;

/**
 * Legacy exports for backward compatibility
 */
export const ProgressContainerStyles = createProgressContainerStyles;
export const ProgressBarStyles = createProgressBarStyles;
