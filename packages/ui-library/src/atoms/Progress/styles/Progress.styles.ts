/**
 * Progress Component Styles
 * 
 * Enterprise-grade CSS-in-JS styles for the Progress component with animations.
 * Refactored to use @emotion/css with clean theme access and semantic colors.
 */

import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Creates progress container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Component variant
 * @param {ComponentSize} size - Component size
 * @param {string} className - Custom CSS class
 * @returns {string} CSS string for progress container styling
 */
export const createProgressContainerStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'default',
  size: ComponentSize = 'md',
  className?: string
): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  width: 100%;
  
  ${className || ''}
`;

/**
 * Creates progress bar styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} percentage - Progress percentage
 * @param {string} color - Custom color
 * @param {boolean} striped - Whether progress is striped
 * @param {boolean} animated - Whether progress is animated
 * @returns {string} CSS string for progress bar styling
 */
export const createProgressBarStyles = (
  theme: ThemeTokens,
  percentage: number,
  color?: string,
  striped: boolean = false,
  animated: boolean = false
): string => css`
  height: 100%;
  background-color: ${color || theme.colors.brand[500]};
  border-radius: ${theme.radius.md};
  transition: ${animated ? `width ${theme.animation.duration.normal} ${theme.animation.easing.easeOut}` : 'none'};
  width: ${percentage}%;
  position: relative;
  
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
    
    ${animated && css`
      animation: ${progressStripes} 1s linear infinite;
    `}
  `}
`;

/**
 * Creates progress label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for progress label styling
 */
export const createProgressLabelStyles = (theme: ThemeTokens): string => css`
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  text-align: center;
  margin-top: ${theme.spacing.xs};
`;

/**
 * Size variants for the progress component
 */
type ProgressSize = 'sm' | 'md' | 'lg';

/**
 * Size configuration object for progress bars
 */
interface ProgressSizeConfig {
  height: string;
  fontSize: string;
}

/**
 * Progress bar color variants
 */
type ProgressColor = 'primary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Progress stripes animation
 * @returns {string} Keyframe animation for striped progress bars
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
 * Creates progress container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ProgressSize} size - Size variant for the progress bar (default: 'md')
 * @returns {string} CSS string for progress container styling
 */
export const createLegacyProgressContainerStyles = (theme: ThemeTokens, size: ProgressSize = 'md'): string => {
  const sizeStyles: Record<ProgressSize, ProgressSizeConfig> = {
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
  `;
};

/**
 * Gets the appropriate color for progress states
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ProgressColor} color - Color variant for the progress bar
 * @returns {string} Color value for the progress bar
 */
const getProgressColor = (theme: ThemeTokens, color: ProgressColor = 'primary'): string => {
  switch (color) {
    case 'success':
      return theme.colors.semantic.success;
    case 'warning':
      return theme.colors.semantic.warning;
    case 'error':
      return theme.colors.semantic.error;
    case 'info':
      return theme.colors.semantic.info;
    default:
      return theme.colors.brand[500];
  }
};

/**
 * Creates progress bar styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} value - Current progress value (default: 0)
 * @param {number} max - Maximum progress value (default: 100)
 * @param {ProgressColor} color - Color variant for the progress bar
 * @param {boolean} striped - Whether to show striped pattern (default: false)
 * @param {boolean} animated - Whether to animate stripes (default: false)
 * @returns {string} CSS string for progress bar styling
 */
export const createLegacyProgressBarStyles = (
  theme: ThemeTokens,
  value: number = 0,
  max: number = 100,
  color: ProgressColor = 'primary',
  striped: boolean = false,
  animated: boolean = false
): string => {
  const percentage = Math.min((value / max) * 100, 100);
  const barColor = getProgressColor(theme, color);

  return css`
    height: 100%;
    background-color: ${barColor};
    border-radius: ${theme.radius.full};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    width: ${percentage}%;
    position: relative;
    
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
      
      ${animated && css`
        animation: ${progressStripes} 1s linear infinite;
      `}
    `}
  `;
};

/**
 * Creates progress label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ProgressSize} size - Size variant for the progress bar
 * @returns {string} CSS string for progress label styling
 */
export const createLegacyProgressLabelStyles = (theme: ThemeTokens, size: ProgressSize = 'md'): string => {
  const sizeStyles: Record<ProgressSize, ProgressSizeConfig> = {
    sm: { height: '4px', fontSize: theme.typography.fontSize.xs },
    md: { height: '8px', fontSize: theme.typography.fontSize.sm },
    lg: { height: '12px', fontSize: theme.typography.fontSize.base }
  };

  const currentSize = sizeStyles[size] || sizeStyles.md;

  return css`
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-size: ${currentSize.fontSize};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.secondary};
    margin-top: ${theme.spacing.xs};
    text-align: center;
  `;
};

/**
 * Creates progress wrapper styles for layout
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for progress wrapper styling
 */
export const createProgressWrapperStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  width: 100%;
`;

/**
 * Creates circular progress container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ProgressSize} size - Size variant for the circular progress
 * @returns {string} CSS string for circular progress container styling
 */
export const createCircularProgressContainerStyles = (theme: ThemeTokens, size: ProgressSize = 'md'): string => {
  const sizeMap: Record<ProgressSize, number> = {
    sm: 24,
    md: 40,
    lg: 56
  };

  const dimension = `${sizeMap[size] || sizeMap.md}px`;

  return css`
    width: ${dimension};
    height: ${dimension};
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  `;
};

/**
 * Creates circular progress SVG styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ProgressColor} color - Color variant for the progress bar
 * @returns {string} CSS string for circular progress SVG styling
 */
export const createCircularProgressSvgStyles = (theme: ThemeTokens, color: ProgressColor = 'primary'): string => {
  const progressColor = getProgressColor(theme, color);

  return css`
    transform: rotate(-90deg);
    width: 100%;
    height: 100%;
    
    .progress-circle-bg {
      fill: none;
      stroke: ${theme.colors.background.tertiary};
      stroke-width: 4;
    }
    
    .progress-circle-fill {
      fill: none;
      stroke: ${progressColor};
      stroke-width: 4;
      stroke-linecap: round;
      transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    }
  `;
};

// Legacy exports for backward compatibility
/**
 * @deprecated Use createProgressContainerStyles instead
 */
export const createContainerStyles = createLegacyProgressContainerStyles;

/**
 * @deprecated Use createProgressBarStyles instead
 */
export const createBarStyles = createLegacyProgressBarStyles;
