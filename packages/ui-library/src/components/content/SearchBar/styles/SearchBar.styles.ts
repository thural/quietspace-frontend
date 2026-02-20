/**
 * SearchBar Component Styles
 * 
 * Enterprise Emotion CSS styles for SearchBar component with
 * comprehensive theme integration and responsive design.
 */

/** @jsxImportSource @emotion/css */
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

const pulseKeyframes = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const spinKeyframes = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

/**
 * Creates search bar container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Search bar configuration options
 * @param {'default' | 'secondary' | 'minimal'} options.variant - Search bar variant
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} options.size - Search bar size
 * @returns {string} CSS string for search bar container styling
 */
export const createSearchBarContainerStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'secondary' | 'minimal';
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  } = {}
): string => {
  const { variant = 'default', size = 'md' } = options;

  const sizeStyles = {
    xs: css`
      .search-input {
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .search-icon {
        left: ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .clear-button,
      .microphone-button,
      .loading-spinner {
        right: ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.sm};
      }
    `,
    sm: css`
      .search-input {
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.base};
      }
      
      .search-icon {
        left: ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.base};
      }
      
      .clear-button,
      .microphone-button,
      .loading-spinner {
        right: ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.base};
      }
    `,
    md: css`
      .search-input {
        padding: ${theme.spacing.sm} ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.base};
      }
      
      .search-icon {
        left: ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.base};
      }
      
      .clear-button,
      .microphone-button,
      .loading-spinner {
        right: ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.base};
      }
    `,
    lg: css`
      .search-input {
        padding: ${theme.spacing.md} ${theme.spacing.xl};
        font-size: ${theme.typography.fontSize.lg};
      }
      
      .search-icon {
        left: ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.lg};
      }
      
      .clear-button,
      .microphone-button,
      .loading-spinner {
        right: ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.lg};
      }
    `,
    xl: css`
      .search-input {
        padding: ${theme.spacing.lg} ${theme.spacing.xxl};
        font-size: ${theme.typography.fontSize.xl};
      }
      
      .search-icon {
        left: ${theme.spacing.xl};
        font-size: ${theme.typography.fontSize.xl};
      }
      
      .clear-button,
      .microphone-button,
      .loading-spinner {
        right: ${theme.spacing.xl};
        font-size: ${theme.typography.fontSize.xl};
      }
    `
  };

  const variantStyles = {
    default: css`
      .search-input {
        border: ${theme.border.sm} solid ${theme.colors.border.medium};
        color: ${theme.colors.text.primary};
        background-color: ${theme.colors.background.primary};
        
        &:focus {
          border-color: ${theme.colors.brand?.[500] || '#3b82f6'};
          box-shadow: ${theme.shadows.sm};
        }
        
        &:disabled {
          background-color: ${theme.colors.background.tertiary};
          cursor: not-allowed;
        }
        
        &::placeholder {
          color: ${theme.colors.text.tertiary};
        }
      }
      
      .search-icon {
        color: ${theme.colors.text.secondary};
      }
      
      .clear-button,
      .microphone-button {
        background: none;
        border: none;
        color: ${theme.colors.text.secondary};
        cursor: pointer;
        padding: ${theme.spacing.xs};
        border-radius: ${theme.radius?.xs || '4px'};
        transition: all ${theme.animation?.duration?.fast || '200ms'} ${theme.animation?.easing?.ease || 'ease'};
        
        &:hover {
          background-color: ${theme.colors.background.secondary};
          color: ${theme.colors.text.primary};
        }
      }
      
      .loading-spinner {
        border: ${theme.border.sm} solid ${theme.colors.border.light};
        border-top: ${theme.border.sm} solid ${theme.colors.brand?.[500] || '#3b82f6'};
        border-radius: ${theme.radius.full};
        animation: ${spinKeyframes} 1s linear infinite;
      }
      
      &.listening {
        color: #ef4444;
        animation: ${pulseKeyframes} 1.5s infinite;
      }
    `,
    secondary: css`
      .search-input {
        background-color: ${theme.colors.background.secondary};
        border-color: transparent;
        
        &:focus {
          background-color: ${theme.colors.background.primary};
          border-color: ${theme.colors.border.medium};
        }
      }
    `,
    minimal: css`
      .search-input {
        border: none;
        background: transparent;
        padding-left: ${theme.spacing.xl};
        
        &:focus {
          background-color: ${theme.colors.background.tertiary};
        }
      }
      
      .search-icon {
        left: ${theme.spacing.sm};
      }
      
      .clear-button,
      .microphone-button {
        display: none;
      }
    `
  };

  return css`
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
    
    ${sizeStyles[size]}
    ${variantStyles[variant]}
  `;
};
