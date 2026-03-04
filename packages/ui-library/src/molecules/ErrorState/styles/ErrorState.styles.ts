/**
 * Error State Styles
 * 
 * Style utilities for the ErrorState molecule component.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ErrorStateVariant, ErrorStateSize } from '../interfaces/ErrorState.types';

/**
 * Create error state styles
 */
export const createErrorStateStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ErrorStateVariant;
    size?: ErrorStateSize;
  } = {}
): string => {
  const { variant = 'default', size = 'md' } = options;

  const baseStyles = css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${theme.spacing?.md || '16px'};
    padding: ${theme.spacing?.lg || '24px'};
    border-radius: ${theme.radius?.md || '8px'};
    transition: all 0.2s ease-in-out;
    text-align: center;
    min-height: 120px;
  `;

  const variantStyles = {
    default: css`
      background: ${theme.colors?.background?.secondary || '#f8fafc'};
      border: 1px solid ${theme.colors?.semantic?.error || '#ef4444'};
      color: ${theme.colors?.semantic?.error || '#ef4444'};
    `,
    critical: css`
      background: ${theme.colors?.semantic?.error || '#ef4444'}10;
      border: 2px solid ${theme.colors?.semantic?.error || '#ef4444'};
      color: ${theme.colors?.semantic?.error || '#ef4444'};
      box-shadow: 0 4px 6px -1px rgba(239, 68, 68, 0.1);
    `,
    warning: css`
      background: ${theme.colors?.semantic?.warning || '#f59e0b'}10;
      border: 1px solid ${theme.colors?.semantic?.warning || '#f59e0b'};
      color: ${theme.colors?.semantic?.warning || '#f59e0b'};
    `,
    subtle: css`
      background: transparent;
      border: none;
      color: ${theme.colors?.text?.secondary || '#4a5568'};
    `
  };

  const sizeStyles = {
    sm: css`
      padding: ${theme.spacing?.md || '16px'};
      font-size: ${theme.typography?.fontSize?.sm || '14px'};
      min-height: 80px;
    `,
    md: css`
      padding: ${theme.spacing?.lg || '24px'};
      font-size: ${theme.typography?.fontSize?.md || '16px'};
      min-height: 120px;
    `,
    lg: css`
      padding: ${theme.spacing?.xl || '32px'};
      font-size: ${theme.typography?.fontSize?.lg || '18px'};
      min-height: 160px;
    `
  };

  return css`
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
  `;
};

/**
 * Create error icon styles
 */
export const createErrorIconStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ErrorStateVariant;
    size?: ErrorStateSize;
  } = {}
): string => {
  const { variant = 'default', size = 'md' } = options;

  const sizeStyles = {
    sm: css`
      font-size: 32px;
      width: 32px;
      height: 32px;
    `,
    md: css`
      font-size: 48px;
      width: 48px;
      height: 48px;
    `,
    lg: css`
      font-size: 64px;
      width: 64px;
      height: 64px;
    `
  };

  const variantStyles = {
    default: css`
      color: ${theme.colors?.semantic?.error || '#ef4444'};
    `,
    critical: css`
      color: ${theme.colors?.semantic?.error || '#ef4444'};
      animation: pulse 2s infinite;
    `,
    warning: css`
      color: ${theme.colors?.semantic?.warning || '#f59e0b'};
    `,
    subtle: css`
      color: ${theme.colors?.text?.secondary || '#4a5568'};
    `
  };

  return css`
    ${sizeStyles[size]}
    ${variantStyles[variant]}
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: ${theme.spacing?.sm || '8px'};
  `;
};

/**
 * Create error message styles
 */
export const createErrorMessageStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ErrorStateVariant;
    size?: ErrorStateSize;
  } = {}
): string => {
  const { variant = 'default', size = 'md' } = options;

  const sizeStyles = {
    sm: css`
      font-size: ${theme.typography?.fontSize?.sm || '14px'};
      font-weight: ${theme.typography?.fontWeight?.normal || '400'};
      line-height: 1.4;
    `,
    md: css`
      font-size: ${theme.typography?.fontSize?.md || '16px'};
      font-weight: ${theme.typography?.fontWeight?.normal || '400'};
      line-height: 1.5;
    `,
    lg: css`
      font-size: ${theme.typography?.fontSize?.lg || '18px'};
      font-weight: ${theme.typography?.fontWeight?.medium || '500'};
      line-height: 1.6;
    `
  };

  const variantStyles = {
    default: css`
      color: ${theme.colors?.semantic?.error || '#ef4444'};
    `,
    critical: css`
      color: ${theme.colors?.semantic?.error || '#ef4444'};
      font-weight: ${theme.typography?.fontWeight?.semibold || '600'};
    `,
    warning: css`
      color: ${theme.colors?.semantic?.warning || '#f59e0b'};
    `,
    subtle: css`
      color: ${theme.colors?.text?.secondary || '#4a5568'};
    `
  };

  return css`
    ${sizeStyles[size]}
    ${variantStyles[variant]}
    margin: 0;
    max-width: 400px;
  `;
};

/**
 * Create error actions styles
 */
export const createErrorActionsStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ErrorStateVariant;
  } = {}
): string => {
  const { variant = 'default' } = options;

  const baseStyles = css`
    display: flex;
    flex-wrap: wrap;
    gap: ${theme.spacing?.sm || '8px'};
    justify-content: center;
    margin-top: ${theme.spacing?.md || '16px'};
  `;

  const variantStyles = {
    default: css`
      /* Default actions styling */
    `,
    critical: css`
      /* Critical actions styling */
    `,
    warning: css`
      /* Warning actions styling */
    `,
    subtle: css`
      /* Subtle actions styling */
    `
  };

  return css`
    ${baseStyles}
    ${variantStyles[variant]}
  `;
};

/**
 * Create responsive error state styles
 */
export const createResponsiveErrorStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ErrorStateVariant;
    size?: ErrorStateSize;
  } = {}
): string => {
  const errorStyles = createErrorStateStyles(theme, options);

  return css`
    ${errorStyles}
    
    @media (max-width: 768px) {
      padding: ${theme.spacing?.md || '16px'};
      font-size: ${theme.typography?.fontSize?.sm || '14px'};
      min-height: 100px;
    }
    
    @media (max-width: 480px) {
      padding: ${theme.spacing?.sm || '8px'};
      font-size: ${theme.typography?.fontSize?.xs || '12px'};
      min-height: 80px;
    }
  `;
};

/**
 * Create error animation styles
 */
export const createErrorAnimationStyles = (): string => {
  return css`
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.8;
        transform: scale(1.05);
      }
    }
    
    @keyframes shake {
      0%, 100% {
        transform: translateX(0);
      }
      25% {
        transform: translateX(-5px);
      }
      75% {
        transform: translateX(5px);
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
