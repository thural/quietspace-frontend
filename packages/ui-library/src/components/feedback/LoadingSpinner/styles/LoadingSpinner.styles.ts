/**
 * LoadingSpinner Component Styles
 * 
 * Enterprise Emotion CSS styles for the LoadingSpinner component with
 * comprehensive theme integration, animations, and responsive design.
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
 * Pulse animation keyframes
 */
export const pulseKeyframes = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.95); }
`;

/**
 * Bounce animation keyframes
 */
export const bounceKeyframes = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

/**
 * Dots animation keyframes
 */
export const dotsKeyframes = keyframes`
  0%, 80%, 100% { transform: scale(0); opacity: 0; }
  40% { transform: scale(1); opacity: 1; }
`;

/**
 * LoadingSpinner container styles
 */
export const loadingSpinnerContainerStyles = (theme: ThemeTokens, options: {
  center?: boolean;
  fullscreen?: boolean;
  backdrop?: boolean;
  backdropOpacity?: number;
  labelPosition?: string;
} = {}) => css`
  display: flex;
  align-items: ${options.center ? 'center' : 'flex-start'};
  justify-content: ${options.center ? 'center' : 'flex-start'};
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.md};
  position: ${options.fullscreen ? 'fixed' : 'relative'};
  top: ${options.fullscreen ? '0' : 'auto'};
  left: ${options.fullscreen ? '0' : 'auto'};
  width: ${options.fullscreen ? '100vw' : 'auto'};
  height: ${options.fullscreen ? '100vh' : 'auto'};
  z-index: ${options.fullscreen ? '9999' : 'auto'};
  
  ${options.backdrop && css`
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${theme.colors.text.primary}${Math.round((options.backdropOpacity || 0.5) * 255).toString(16).padStart(2, '0')};
      z-index: -1;
    }
  `}
  
  ${options.labelPosition === 'left' && css`
    flex-direction: row;
  `}
  
  ${options.labelPosition === 'right' && css`
    flex-direction: row-reverse;
  `}
  
  ${options.labelPosition === 'top' && css`
    flex-direction: column-reverse;
  `}
  
  ${options.labelPosition === 'bottom' && css`
    flex-direction: column;
  `}
  
  @media (max-width: 720px) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * LoadingSpinner element styles
 */
export const loadingSpinnerStyles = (theme: ThemeTokens, options: {
  size?: string | number;
  color?: string;
  animation?: string;
  duration?: number;
} = {}) => {
  const sizeMap = {
    small: '16px',
    medium: '24px',
    large: '32px',
    xlarge: '48px'
  };

  const colorMap = {
    primary: theme.colors.brand[500],
    secondary: theme.colors.brand[300],
    success: theme.colors.brand[500],
    error: theme.colors.brand[500],
    warning: theme.colors.brand[500],
    info: theme.colors.brand[500]
  };

  const size = typeof options.size === 'string'
    ? sizeMap[options.size as keyof typeof sizeMap] || options.size
    : `${options.size}px`;

  const color = colorMap[options.color as keyof typeof colorMap] || options.color || theme.colors.brand[500];

  const duration = options.duration || 1;

  const animationMap = {
    spin: css`animation: ${spinKeyframes} ${duration}s linear infinite;`,
    pulse: css`animation: ${pulseKeyframes} ${duration * 1.5}s ease-in-out infinite;`,
    bounce: css`animation: ${bounceKeyframes} ${duration}s ease-in-out infinite;`,
    dots: css`animation: ${dotsKeyframes} ${duration * 1.5}s ease-in-out infinite;`
  };

  return css`
    display: inline-block;
    border-radius: 50%;
    border: ${theme.border.sm} solid ${theme.colors.background.secondary};
    border-top: ${theme.border.sm} solid ${color};
    width: ${size};
    height: ${size};
    transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    ${animationMap[options.animation as keyof typeof animationMap] || animationMap.spin}
    
    &:focus {
      outline: 2px solid ${theme.colors.brand[300]};
      outline-offset: 2px;
    }
  `;
};

/**
 * LoadingSpinner label styles
 */
export const loadingSpinnerLabelStyles = (theme: ThemeTokens) => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: 1.4;
  white-space: nowrap;
  
  @media (max-width: 720px) {
    font-size: ${theme.typography.fontSize.xs};
  }
`;

/**
 * LoadingSpinner dots container styles (for dots animation)
 */
export const loadingSpinnerDotsContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  gap: ${theme.spacing.xs};
  align-items: center;
`;

/**
 * LoadingSpinner dot styles (for dots animation)
 */
export const loadingSpinnerDotStyles = (theme: ThemeTokens, options: {
  color?: string;
  size?: string;
  delay?: number;
} = {}) => {
  const color = options.color || theme.colors.brand[500];
  const size = options.size || '8px';

  return css`
    width: ${size};
    height: ${size};
    border-radius: 50%;
    background: ${color};
    animation: ${dotsKeyframes} 1.5s ease-in-out infinite;
    animation-delay: ${options.delay || 0}s;
  `;
};
