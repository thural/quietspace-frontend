/**
 * FormControls Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for FormControls component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * FormControls layout type
 */
type FormControlsLayout = 'vertical' | 'horizontal';

/**
 * Button variant type
 */
type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'default';

/**
 * Base form controls container styles
 */
export const formControlsBase = css`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
`;

/**
 * Layout variants
 */
export const formControlsLayouts = {
  vertical: css`
    flex-direction: column;
  `,
  horizontal: css`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-lg);
  `,
};

/**
 * Controls children base styles
 */
export const controlsChildrenBase = css`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
`;

/**
 * Control button base styles
 */
export const controlButtonBase = css`
  padding: var(--spacing-sm) var(--spacing-lg);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  white-space: nowrap;
  
  &:focus {
    outline: none;
  }
  
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

/**
 * Button variants
 */
export const buttonVariants = {
  primary: ({ theme }: { theme: ThemeTokens }) => css`
    background-color: ${theme.colors.brand?.['500'] || '#007bff'};
    color: ${theme.colors.text.inverse};
    border-color: ${theme.colors.brand?.['500'] || '#007bff'};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.brand?.['600'] || '#0056b3'};
      border-color: ${theme.colors.brand?.['600'] || '#0056b3'};
      transform: translateY(-1px);
    }
    
    &:focus {
      box-shadow: 0 0 0 2px ${theme.colors.brand?.['100'] || '#e3f2fd'}40;
    }
    
    &:active:not(:disabled) {
      transform: translateY(0);
    }
  `,
  secondary: ({ theme }: { theme: ThemeTokens }) => css`
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.border.medium};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.background.tertiary};
      border-color: ${theme.colors.border.dark};
    }
    
    &:focus {
      box-shadow: 0 0 0 2px ${theme.colors.border.medium}40;
    }
  `,
  danger: ({ theme }: { theme: ThemeTokens }) => css`
    background-color: ${theme.colors.semantic.error};
    color: ${theme.colors.text.inverse};
    border-color: ${theme.colors.semantic.error};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.brand?.['600'] || '#0056b3'};
      border-color: ${theme.colors.brand?.['600'] || '#0056b3'};
      transform: translateY(-1px);
    }
    
    &:focus {
      box-shadow: 0 0 0 2px ${theme.colors.semantic.error}40;
    }
    
    &:active:not(:disabled) {
      transform: translateY(0);
    }
  `,
  default: ({ theme }: { theme: ThemeTokens }) => css`
    background-color: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.border.medium};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.background.secondary};
      border-color: ${theme.colors.border.dark};
    }
    
    &:focus {
      box-shadow: 0 0 0 2px ${theme.colors.border.medium}40;
    }
  `,
};

/**
 * Loading spinner styles
 */
export const loadingSpinner = css`
  display: flex;
  align-items: center;
  justify-content: center;
  
  .spinner {
    width: 16px;
    height: 16px;
    border: 2px solid transparent;
    border-top: 2px solid currentColor;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Responsive styles
 */
export const responsiveStyles = {
  mobile: css`
    gap: var(--spacing-sm);
    
    &.horizontal {
      flex-direction: column;
      align-items: stretch;
      gap: var(--spacing-md);
    }
    
    .controls-children {
      gap: var(--spacing-xs);
    }
    
    .controls-buttons {
      gap: var(--spacing-xs);
      
      &.vertical {
        gap: var(--spacing-sm);
      }
    }
    
    .control-button {
      padding: var(--spacing-xs) var(--spacing-md);
      font-size: var(--font-size-sm);
      min-height: 36px;
      
      &.submit {
        min-width: 100px;
      }
      
      .button-content .loading-spinner .spinner {
        width: 14px;
        height: 14px;
      }
    }
  `,
};

/**
 * Composable form controls styles
 */
export const createFormControlsStyles = ({
  theme,
  layout = 'vertical'
}: {
  theme: ThemeTokens;
  layout?: FormControlsLayout;
}): string => css`
  ${formControlsBase};
  ${formControlsLayouts[layout]};
  ${controlsChildrenBase};
  ${controlButtonBase};
  ${loadingSpinner};
  
  @media (max-width: 768px) {
    ${responsiveStyles.mobile};
  }
`;

/**
 * Composable control button styles
 */
export const createControlButtonStyles = ({
  theme,
  variant = 'default',
  disabled = false,
  loading = false
}: {
  theme: ThemeTokens;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
}): string => css`
  ${controlButtonBase};
  ${buttonVariants[variant]({ theme })};
  ${disabled && css`
    cursor: not-allowed;
    opacity: 0.6;
  `}
  ${loading && css`
    color: transparent;
    
    &::after {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
      border: 2px solid currentColor;
      border-radius: 50%;
      border-top-color: transparent;
      animation: spin 1s linear infinite;
      top: 50%;
      left: 50%;
      margin-left: -8px;
      margin-top: -8px;
    }
  `}
`;
