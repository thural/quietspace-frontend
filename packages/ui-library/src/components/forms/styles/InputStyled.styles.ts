/**
 * InputStyled Component Styles
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates container styles for InputStyled component
 * @param {ThemeTokens} theme - Theme tokens
 * @param {Object} options - Style options
 * @returns {string} CSS styles
 */
export const createInputStyledContainerStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'outlined' | 'filled';
    size?: ComponentSize;
    error?: boolean;
  }
): string => {
  const { variant = 'default', size = 'md', error = false } = options;

  const baseStyles = css`
    display: flex;
    flex-direction: column;
    position: relative;
  `;

  const sizeStyles = {
    xs: css`
      font-size: 0.75rem;
      padding: 0.25rem 0.5rem;
    `,
    sm: css`
      font-size: 0.875rem;
      padding: 0.5rem 0.75rem;
    `,
    md: css`
      font-size: 1rem;
      padding: 0.75rem 1rem;
    `,
    lg: css`
      font-size: 1.125rem;
      padding: 1rem 1.25rem;
    `,
    xl: css`
      font-size: 1.25rem;
      padding: 1.25rem 1.5rem;
    `
  };

  const variantStyles = {
    default: css`
      border: 1px solid ${error ? theme.colors.semantic?.error || '#dc3545' : theme.colors.border?.medium || '#dee2e6'};
      border-radius: ${theme.radius?.md || '0.375rem'};
      background-color: ${theme.colors.background?.primary || '#ffffff'};
      
      &:focus {
        outline: none;
        border-color: ${theme.colors.brand?.[500] || '#007bff'};
        box-shadow: 0 0 0 2px ${theme.colors.brand?.[100] || '#cce5ff'};
      }
    `,
    outlined: css`
      border: 2px solid ${error ? theme.colors.semantic?.error || '#dc3545' : theme.colors.border?.medium || '#dee2e6'};
      border-radius: ${theme.radius?.md || '0.375rem'};
      background-color: transparent;
      
      &:focus {
        outline: none;
        border-color: ${theme.colors.brand?.[500] || '#007bff'};
        box-shadow: 0 0 0 2px ${theme.colors.brand?.[100] || '#cce5ff'};
      }
    `,
    filled: css`
      border: 1px solid transparent;
      border-radius: ${theme.radius?.md || '0.375rem'};
      background-color: ${theme.colors.background?.secondary || '#f8f9fa'};
      
      &:focus {
        outline: none;
        background-color: ${theme.colors.background?.tertiary || '#e9ecef'};
        border-color: ${theme.colors.brand?.[500] || '#007bff'};
      }
    `
  };

  return css`
    ${baseStyles}
    ${sizeStyles[size]}
    ${variantStyles[variant]}
    
    .input-field {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      font-family: inherit;
      font-size: inherit;
      color: ${theme.colors.text?.primary || '#212529'};
      
      &::placeholder {
        color: ${theme.colors.text?.secondary || '#6c757d'};
      }
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
    }
  `;
};
