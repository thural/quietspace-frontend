/**
 * Loading State Styles
 * 
 * Style utilities for the LoadingState molecule component.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { LoadingStateVariant, LoadingStateSize, LoadingStatePosition } from '../interfaces/LoadingState.types';

/**
 * Create loading state styles
 */
export const createLoadingStateStyles = (
  theme: ThemeTokens,
  options: {
    variant?: LoadingStateVariant;
    size?: LoadingStateSize;
    position?: LoadingStatePosition;
  } = {}
): string => {
  const { variant = 'default', size = 'md', position = 'center' } = options;

  const baseStyles = css`
    display: flex;
    align-items: center;
    justify-content: ${position === 'center' ? 'center' : position === 'left' ? 'flex-start' : 'flex-end'};
    gap: ${theme.spacing?.sm || '8px'};
    padding: ${theme.spacing?.md || '16px'};
    border-radius: ${theme.radius?.md || '8px'};
    transition: all 0.2s ease-in-out;
    min-height: 60px;
  `;

  const variantStyles = {
    default: css`
      background: ${theme.colors?.background?.secondary || '#f8fafc'};
      border: 1px solid ${theme.colors?.border?.primary || '#e2e8f0'};
      color: ${theme.colors?.text?.primary || '#1a202c'};
    `,
    subtle: css`
      background: transparent;
      border: none;
      color: ${theme.colors?.text?.secondary || '#4a5568'};
    `,
    overlay: css`
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(4px);
      border: 1px solid ${theme.colors?.border?.primary || '#e2e8f0'};
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      color: ${theme.colors?.text?.primary || '#1a202c'};
    `
  };

  const sizeStyles = {
    sm: css`
      padding: ${theme.spacing?.sm || '8px'};
      font-size: ${theme.typography?.fontSize?.sm || '14px'};
      min-height: 40px;
    `,
    md: css`
      padding: ${theme.spacing?.md || '16px'};
      font-size: ${theme.typography?.fontSize?.md || '16px'};
      min-height: 60px;
    `,
    lg: css`
      padding: ${theme.spacing?.lg || '24px'};
      font-size: ${theme.typography?.fontSize?.lg || '18px'};
      min-height: 80px;
    `
  };

  return css`
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
  `;
};

/**
 * Create loading indicator styles
 */
export const createLoadingIndicatorStyles = (
  theme: ThemeTokens,
  options: {
    size?: LoadingStateSize;
  } = {}
): string => {
  const { size = 'md' } = options;

  const sizeStyles = {
    sm: css`
      width: 16px;
      height: 16px;
    `,
    md: css`
      width: 20px;
      height: 20px;
    `,
    lg: css`
      width: 24px;
      height: 24px;
    `
  };

  return css`
    ${sizeStyles[size]}
    animation: spin 1s linear infinite;
  `;
};

/**
 * Create loading message styles
 */
export const createLoadingMessageStyles = (
  theme: ThemeTokens,
  options: {
    size?: LoadingStateSize;
  } = {}
): string => {
  const { size = 'md' } = options;

  const sizeStyles = {
    sm: css`
      font-size: ${theme.typography?.fontSize?.sm || '14px'};
      font-weight: ${theme.typography?.fontWeight?.normal || '400'};
    `,
    md: css`
      font-size: ${theme.typography?.fontSize?.md || '16px'};
      font-weight: ${theme.typography?.fontWeight?.normal || '400'};
    `,
    lg: css`
      font-size: ${theme.typography?.fontSize?.lg || '18px'};
      font-weight: ${theme.typography?.fontWeight?.medium || '500'};
    `
  };

  return css`
    ${sizeStyles[size]}
    margin: 0;
    line-height: 1.4;
  `;
};

/**
 * Create responsive loading state styles
 */
export const createResponsiveLoadingStyles = (
  theme: ThemeTokens,
  options: {
    variant?: LoadingStateVariant;
    size?: LoadingStateSize;
    position?: LoadingStatePosition;
  } = {}
): string => {
  const loadingStyles = createLoadingStateStyles(theme, options);

  return css`
    ${loadingStyles}
    
    @media (max-width: 768px) {
      padding: ${theme.spacing?.sm || '8px'};
      font-size: ${theme.typography?.fontSize?.sm || '14px'};
      min-height: 50px;
    }
    
    @media (max-width: 480px) {
      padding: ${theme.spacing?.xs || '4px'};
      font-size: ${theme.typography?.fontSize?.xs || '12px'};
      min-height: 40px;
    }
  `;
};

/**
 * Create loading animation styles
 */
export const createLoadingAnimationStyles = (): string => {
  return css`
    @keyframes spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
    
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
};
