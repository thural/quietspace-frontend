/**
 * Input Component Styles
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { InputVariant } from '../interfaces/IInput';

/**
 * Creates styles for Input component
 * @param {ThemeTokens} theme - Theme tokens
 * @param {Object} options - Style options
 * @returns {string} CSS styles
 */
export const createInputStyles = (
  theme: ThemeTokens,
  options: {
    variant?: InputVariant;
    size?: ComponentSize;
    error?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
  }
): string => {
  const { variant = 'default', size = 'md', error = false, disabled = false, fullWidth = false } = options;

  const baseStyles = css`
    font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ') || 'system-ui, sans-serif'};
    border: none;
    outline: none;
    transition: all ${theme.animation?.duration?.fast || '0.15s'} ${theme.animation?.easing?.ease || 'ease-in-out'};
    box-sizing: border-box;
  `;

  const sizeStyles = {
    xs: css`
      font-size: 0.75rem;
      padding: 0.25rem 0.5rem;
      height: 1.5rem;
    `,
    sm: css`
      font-size: 0.875rem;
      padding: 0.5rem 0.75rem;
      height: 2rem;
    `,
    md: css`
      font-size: 1rem;
      padding: 0.75rem 1rem;
      height: 2.5rem;
    `,
    lg: css`
      font-size: 1.125rem;
      padding: 1rem 1.25rem;
      height: 3rem;
    `,
    xl: css`
      font-size: 1.25rem;
      padding: 1.25rem 1.5rem;
      height: 3.5rem;
    `
  };

  const variantStyles = {
    default: css`
      border: 1px solid ${error ? theme.colors.semantic?.error || '#dc3545' : theme.colors.border?.medium || '#dee2e6'};
      border-radius: ${theme.radius?.md || '0.375rem'};
      background-color: ${theme.colors.background?.primary || '#ffffff'};
      
      &:focus {
        border-color: ${theme.colors.brand?.[500] || '#007bff'};
        box-shadow: 0 0 0 2px ${theme.colors.brand?.[100] || '#cce5ff'};
      }
      
      &:disabled {
        background-color: ${theme.colors.background?.secondary || '#f8f9fa'};
        cursor: not-allowed;
        opacity: 0.6;
      }
    `,
    outlined: css`
      border: 2px solid ${error ? theme.colors.semantic?.error || '#dc3545' : theme.colors.border?.medium || '#dee2e6'};
      border-radius: ${theme.radius?.md || '0.375rem'};
      background-color: transparent;
      
      &:focus {
        border-color: ${theme.colors.brand?.[500] || '#007bff'};
        box-shadow: 0 0 0 2px ${theme.colors.brand?.[100] || '#cce5ff'};
      }
      
      &:disabled {
        background-color: ${theme.colors.background?.secondary || '#f8f9fa'};
        cursor: not-allowed;
        opacity: 0.6;
      }
    `,
    filled: css`
      border: 1px solid transparent;
      border-radius: ${theme.radius?.md || '0.375rem'};
      background-color: ${theme.colors.background?.secondary || '#f8f9fa'};
      
      &:focus {
        background-color: ${theme.colors.background?.tertiary || '#e9ecef'};
        border-color: ${theme.colors.brand?.[500] || '#007bff'};
      }
      
      &:disabled {
        background-color: ${theme.colors.background?.tertiary || '#e9ecef'};
        cursor: not-allowed;
        opacity: 0.6;
      }
    `,
    underlined: css`
      border: none;
      border-bottom: 2px solid ${error ? theme.colors.semantic?.error || '#dc3545' : theme.colors.border?.medium || '#dee2e6'};
      border-radius: 0;
      background-color: transparent;
      
      &:focus {
        border-bottom-color: ${theme.colors.brand?.[500] || '#007bff'};
      }
      
      &:disabled {
        background-color: transparent;
        cursor: not-allowed;
        opacity: 0.6;
      }
    `
  };

  return css`
    ${baseStyles}
    ${sizeStyles[size]}
    ${variantStyles[variant]}
    ${fullWidth && css`
      width: 100%;
    `}
    
    color: ${theme.colors.text?.primary || '#212529'};
    font-weight: ${theme.typography?.fontWeight?.medium || '500'};
    
    &::placeholder {
      color: ${theme.colors.text?.secondary || '#6c757d'};
    }
    
    &:focus {
      outline: none;
    }
  `;
};
