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
import { getSpacing, getColor, getBorderWidth, getTransition } from '../../../utils';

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
export const loadingSpinnerContainerStyles = (theme?: any, options: {
  center?: boolean;
  fullscreen?: boolean;
  backdrop?: boolean;
  backdropOpacity?: number;
  labelPosition?: string;
} = {}) => css`
  display: flex;
  align-items: ${options.center ? 'center' : 'flex-start'};
  justify-content: ${options.center ? 'center' : 'flex-start'};
  gap: ${getSpacing(theme, 'sm')};
  padding: ${getSpacing(theme, 'md')};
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
      background: ${getColor(theme, 'text.primary')}${Math.round((options.backdropOpacity || 0.5) * 255).toString(16).padStart(2, '0')};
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
    padding: ${getSpacing(theme, 'sm')};
  }
`;

/**
 * LoadingSpinner element styles
 */
export const loadingSpinnerStyles = (theme?: any, options: {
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
    primary: getColor(theme, 'brand.500'),
    secondary: getColor(theme, 'brand.300'),
    success: getColor(theme, 'semantic.success'),
    error: getColor(theme, 'semantic.error'),
    warning: getColor(theme, 'semantic.warning'),
    info: getColor(theme, 'semantic.info')
  };

  const size = typeof options.size === 'string'
    ? sizeMap[options.size as keyof typeof sizeMap] || options.size
    : `${options.size}px`;

  const color = colorMap[options.color as keyof typeof colorMap] || options.color || getColor(theme, 'brand.500');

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
    border: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'background.secondary')};
    border-top: ${getBorderWidth(theme, 'sm')} solid ${color};
    width: ${size};
    height: ${size};
    transition: ${getTransition(theme, 'all', 'fast', 'ease')};
    
    ${animationMap[options.animation as keyof typeof animationMap] || animationMap.spin}
    
    &:focus {
      outline: 2px solid ${getColor(theme, 'border.focus')};
      outline-offset: 2px;
    }
  `;
};

/**
 * LoadingSpinner label styles
 */
export const loadingSpinnerLabelStyles = (theme?: any) => css`
  color: ${getColor(theme, 'text.secondary')};
  font-size: ${theme?.typography?.fontSize?.sm || '14px'};
  font-weight: ${theme?.typography?.fontWeight?.medium || '500'};
  line-height: 1.4;
  white-space: nowrap;
  
  @media (max-width: 720px) {
    font-size: ${theme?.typography?.fontSize?.xs || '12px'};
  }
`;

/**
 * LoadingSpinner dots container styles (for dots animation)
 */
export const loadingSpinnerDotsContainerStyles = (theme?: any) => css`
  display: flex;
  gap: ${getSpacing(theme, 'xs')};
  align-items: center;
`;

/**
 * LoadingSpinner dot styles (for dots animation)
 */
export const loadingSpinnerDotStyles = (theme?: any, options: {
  color?: string;
  size?: string;
  delay?: number;
} = {}) => {
  const color = options.color || getColor(theme, 'brand.500');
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
