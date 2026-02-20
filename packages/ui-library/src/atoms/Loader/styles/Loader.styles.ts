/**
 * Loader Component Styles
 * 
 * Enterprise-grade CSS-in-JS styles for Loader component with responsive design.
 * Refactored to use @emotion/css with clean theme access and semantic colors.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Size variants for loader component
 */
type LoaderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Color variants for loader component
 */
type LoaderColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Loader variant types
 */
type LoaderVariant = 'spinner' | 'dots' | 'pulse' | 'bars';

/**
 * Size configuration object for loaders
 */
interface LoaderSizeConfig {
  width: string;
  height: string;
  borderWidth: string;
}

/**
 * Spin animation keyframes for rotating loaders
 * @returns {string} Keyframe animation for spin effect
 */
export const spinKeyframes = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Pulse animation keyframes for pulsing loaders
 * @returns {string} Keyframe animation for pulse effect
 */
export const pulseKeyframes = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

/**
 * Bounce animation keyframes for bouncing loaders
 * @returns {string} Keyframe animation for bounce effect
 */
export const bounceKeyframes = keyframes`
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
`;

/**
 * Gets appropriate size configuration for the loader
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoaderSize} size - Size variant for the loader
 * @returns {LoaderSizeConfig} Size configuration object
 */
const getLoaderSize = (theme: ThemeTokens, size: LoaderSize = 'md'): LoaderSizeConfig => {
  const sizeMap: Record<LoaderSize, LoaderSizeConfig> = {
    xs: { width: '16px', height: '16px', borderWidth: theme.border.xs },
    sm: { width: '20px', height: '20px', borderWidth: theme.border.sm },
    md: { width: '24px', height: '24px', borderWidth: theme.border.md },
    lg: { width: '32px', height: '32px', borderWidth: theme.border.lg },
    xl: { width: '40px', height: '40px', borderWidth: theme.border.xl }
  };

  return sizeMap[size] ?? sizeMap.md;
};

/**
 * Gets appropriate color for the loader
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoaderColor} color - Color variant for the loader
 * @returns {string} Color value for the loader
 */
const getLoaderColor = (theme: ThemeTokens, color: LoaderColor = 'primary'): string => {
  switch (color) {
    case 'secondary':
      return theme.colors.text.secondary;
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
 * Creates loader container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoaderSize} size - Size variant for the loader (default: 'md')
 * @param {boolean} fullscreen - Whether to display fullscreen (default: false)
 * @returns {string} CSS string for loader container styling
 */
export const createLoaderContainerStyles = (
  theme: ThemeTokens,
  size: LoaderSize = 'md',
  fullscreen: boolean = false
): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  ${fullscreen ? css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${theme.colors.background.primary}99;
    z-index: 9999;
  ` : css`
    min-height: ${getLoaderSize(theme, size).height};
  `}
`;

/**
 * Creates spinner loader styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoaderSize} size - Size variant for the spinner (default: 'md')
 * @param {LoaderColor} color - Color variant for the spinner (default: 'primary')
 * @returns {string} CSS string for spinner loader styling
 */
export const createSpinnerStyles = (
  theme: ThemeTokens,
  size: LoaderSize = 'md',
  color: LoaderColor = 'primary'
): string => {
  const sizeConfig = getLoaderSize(theme, size);
  const spinnerColor = getLoaderColor(theme, color);

  return css`
    width: ${sizeConfig.width};
    height: ${sizeConfig.height};
    border: ${sizeConfig.borderWidth} solid ${theme.colors.border.light};
    border-top: ${sizeConfig.borderWidth} solid ${spinnerColor};
    border-radius: 50%;
    animation: ${spinKeyframes} 1s linear infinite;
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  `;
};

/**
 * Creates dots loader styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoaderSize} size - Size variant for the dots (default: 'md')
 * @param {LoaderColor} color - Color variant for the dots (default: 'primary')
 * @returns {string} CSS string for dots loader styling
 */
export const createDotsLoaderStyles = (
  theme: ThemeTokens,
  size: LoaderSize = 'md',
  color: LoaderColor = 'primary'
): string => {
  const sizeConfig = getLoaderSize(theme, size);
  const dotsColor = getLoaderColor(theme, color);
  const dotSize = `calc(${parseInt(sizeConfig.width)} / 3)`;

  return css`
    display: flex;
    gap: ${theme.spacing.xs};
    
    .dot {
      width: ${dotSize};
      height: ${dotSize};
      border-radius: 50%;
      background: ${dotsColor};
      animation: ${bounceKeyframes} 1.4s ease-in-out infinite both;
      
      &:nth-child(1) { animation-delay: -0.32s; }
      &:nth-child(2) { animation-delay: -0.16s; }
      &:nth-child(3) { animation-delay: 0s; }
    }
  `;
};

/**
 * Creates pulse loader styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoaderSize} size - Size variant for the pulse (default: 'md')
 * @param {LoaderColor} color - Color variant for the pulse (default: 'primary')
 * @returns {string} CSS string for pulse loader styling
 */
export const createPulseLoaderStyles = (
  theme: ThemeTokens,
  size: LoaderSize = 'md',
  color: LoaderColor = 'primary'
): string => {
  const sizeConfig = getLoaderSize(theme, size);
  const pulseColor = getLoaderColor(theme, color);

  return css`
    width: ${sizeConfig.width};
    height: ${sizeConfig.height};
    background: ${pulseColor};
    border-radius: 50%;
    animation: ${pulseKeyframes} 1.5s ease-in-out infinite;
    opacity: 0.7;
  `;
};

/**
 * Creates bars loader styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoaderSize} size - Size variant for the bars (default: 'md')
 * @param {LoaderColor} color - Color variant for the bars (default: 'primary')
 * @returns {string} CSS string for bars loader styling
 */
export const createBarsLoaderStyles = (
  theme: ThemeTokens,
  size: LoaderSize = 'md',
  color: LoaderColor = 'primary'
): string => {
  const sizeConfig = getLoaderSize(theme, size);
  const barsColor = getLoaderColor(theme, color);
  const barHeight = `calc(${parseInt(sizeConfig.height)} / 5)`;

  return css`
    display: flex;
    gap: ${theme.spacing.xs};
    align-items: flex-end;
    
    .bar {
      width: calc(${parseInt(sizeConfig.width)} / 5);
      height: ${barHeight};
      background: ${barsColor};
      border-radius: ${theme.radius.sm};
      animation: ${bounceKeyframes} 1.2s ease-in-out infinite both;
      
      &:nth-child(1) { animation-delay: -1.1s; }
      &:nth-child(2) { animation-delay: -1.0s; }
      &:nth-child(3) { animation-delay: -0.9s; }
      &:nth-child(4) { animation-delay: -0.8s; }
      &:nth-child(5) { animation-delay: -0.7s; }
    }
  `;
};

/**
 * Creates loader text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loader text styling
 */
export const createLoaderTextStyles = (theme: ThemeTokens): string => css`
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing.sm};
  text-align: center;
`;

// Legacy exports for backward compatibility
/**
 * @deprecated Use createLoaderContainerStyles instead
 */
export const createContainerStyles = createLoaderContainerStyles;
