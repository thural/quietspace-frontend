/**
 * Async State Styles
 * 
 * Enterprise-grade styling for the AsyncState molecule with
 * theme integration and state-specific styling.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { AsyncStateType } from '../interfaces';

/**
 * Create async state styles
 */
export const createAsyncStateStyles = (
  theme: ThemeTokens,
  state: AsyncStateType
) => ({
  container: css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 200px;
    padding: ${theme.spacing?.lg || '24px'};
    border-radius: ${theme.radius?.md || '8px'};
    transition: all 0.3s ease-in-out;
  `,

  loading: css`
    gap: ${theme.spacing?.md || '16px'};
  `,

  error: css`
    gap: ${theme.spacing?.md || '16px'};
    color: ${theme.colors?.semantic?.error || '#ef4444'};
  `,

  empty: css`
    gap: ${theme.spacing?.md || '16px'};
    color: ${theme.colors?.text?.secondary || '#6b7280'};
  `,

  success: css`
    gap: ${theme.spacing?.md || '16px'};
    color: ${theme.colors?.semantic?.success || '#10b981'};
  `,

  icon: css`
    font-size: 48px;
    line-height: 1;
    opacity: 0.8;
    margin-bottom: ${theme.spacing?.md || '16px'};
  `,

  title: css`
    font-size: ${theme.typography?.fontSize?.lg || '18px'};
    font-weight: ${theme.typography?.fontWeight?.semibold || '600'};
    margin: 0 0 ${theme.spacing?.sm || '8px'} 0;
    text-align: center;
  `,

  message: css`
    font-size: ${theme.typography?.fontSize?.base || '16px'};
    line-height: 1.5;
    margin: 0 0 ${theme.spacing?.md || '16px'} 0;
    text-align: center;
    max-width: 400px;
  `,

  actions: css`
    display: flex;
    gap: ${theme.spacing?.sm || '8px'};
    flex-wrap: wrap;
    justify-content: center;
  `,

  actionButton: css`
    padding: ${theme.spacing?.sm || '8px'} ${theme.spacing?.md || '16px'};
    border-radius: ${theme.radius?.md || '8px'};
    font-size: ${theme.typography?.fontSize?.sm || '14px'};
    font-weight: ${theme.typography?.fontWeight?.medium || '500'};
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    border: 1px solid transparent;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    &:active {
      transform: translateY(0);
    }
  `,

  primaryButton: css`
    background: ${theme.colors?.brand?.['500'] || '#3b82f6'};
    color: white;
    border-color: ${theme.colors?.brand?.['500'] || '#3b82f6'};
    
    &:hover {
      background: ${theme.colors?.brand?.['600'] || '#2563eb'};
      border-color: ${theme.colors?.brand?.['600'] || '#2563eb'};
    }
  `,

  secondaryButton: css`
    background: transparent;
    color: ${theme.colors?.brand?.['500'] || '#3b82f6'};
    border-color: ${theme.colors?.brand?.['500'] || '#3b82f6'};
    
    &:hover {
      background: ${theme.colors?.brand?.['50'] || '#eff6ff'};
    }
  `,

  outlineButton: css`
    background: transparent;
    color: ${theme.colors?.text?.secondary || '#6b7280'};
    border-color: ${theme.colors?.border?.light || '#e2e8f0'};
    
    &:hover {
      background: ${theme.colors?.background?.tertiary || '#f1f5f9'};
    }
  `,

  stateVariants: {
    loading: css`
      .async-state-container {
        background: ${theme.colors?.background?.secondary || '#f8fafc'};
        border: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
      }
    `,

    error: css`
      .async-state-container {
        background: ${theme.colors?.semantic?.error || '#ef4444'}08;
        border: 1px solid ${theme.colors?.semantic?.error || '#ef4444'}30;
      }
      
      .async-state-title {
        color: ${theme.colors?.semantic?.error || '#ef4444'};
      }
    `,

    empty: css`
      .async-state-container {
        background: ${theme.colors?.background?.secondary || '#f8fafc'};
        border: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
      }
    `,

    success: css`
      .async-state-container {
        background: ${theme.colors?.semantic?.success || '#10b981'}08;
        border: 1px solid ${theme.colors?.semantic?.success || '#10b981'}30;
      }
      
      .async-state-title {
        color: ${theme.colors?.semantic?.success || '#10b981'};
      }
    `
  }
});

/**
 * Get animation styles for different states
 */
export const getAsyncStateAnimationStyles = (state: AsyncStateType) => {
  switch (state) {
    case 'loading':
      return css`
        @keyframes async-state-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes async-state-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        .async-state-loading-spinner {
          animation: async-state-spin 1s linear infinite;
        }
        
        .async-state-loading-pulse {
          animation: async-state-pulse 1.5s ease-in-out infinite;
        }
      `;

    case 'success':
      return css`
        @keyframes async-state-success-bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0, 0, 0);
          }
          40%, 43% {
            transform: translate3d(0, -8px, 0);
          }
          70% {
            transform: translate3d(0, -4px, 0);
          }
          90% {
            transform: translate3d(0, -2px, 0);
          }
        }
        
        .async-state-success-icon {
          animation: async-state-success-bounce 1s ease-in-out;
        }
      `;

    default:
      return css``;
  }
};
