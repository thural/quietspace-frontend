/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IButtonStyleConfig, ButtonVariant } from '../interfaces/IButton';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Button component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IButtonStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createButtonStyles = (theme: ThemeTokens, config: IButtonStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const fontSizeMap: Record<ComponentSize, string> = {
    xs: theme.typography.fontSize.xs,
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
    lg: theme.typography.fontSize.lg,
    xl: theme.typography.fontSize.xl
  };

  const variantStyles = {
    primary: css`
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.brand[500]};
      
      &:hover:not(:disabled) {
        background: ${theme.colors.brand[600]};
        border-color: ${theme.colors.brand[600]};
      }
      
      &:active:not(:disabled) {
        background: ${theme.colors.brand[700]};
        border-color: ${theme.colors.brand[700]};
      }
      
      ${config.outlined ? css`
        background: transparent;
        color: ${theme.colors.brand[500]};
        
        &:hover:not(:disabled) {
          background: ${theme.colors.brand[50]};
        }
      ` : ''}
      
      ${config.flat ? css`
        background: transparent;
        color: ${theme.colors.brand[500]};
        border: none;
        
        &:hover:not(:disabled) {
          background: ${theme.colors.brand[50]};
        }
      ` : ''}
    `,
    secondary: css`
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.medium};
      
      &:hover:not(:disabled) {
        background: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.dark};
      }
      
      &:active:not(:disabled) {
        background: ${theme.colors.background.primary};
      }
      
      ${config.outlined ? css`
        background: transparent;
        color: ${theme.colors.text.secondary};
        
        &:hover:not(:disabled) {
          background: ${theme.colors.background.secondary};
        }
      ` : ''}
      
      ${config.flat ? css`
        background: transparent;
        color: ${theme.colors.text.secondary};
        border: none;
        
        &:hover:not(:disabled) {
          background: ${theme.colors.background.secondary};
        }
      ` : ''}
    `,
    success: css`
      background: ${theme.colors.semantic.success};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.success};
      
      &:hover:not(:disabled) {
        background: #059669;
        border-color: #059669;
      }
      
      &:active:not(:disabled) {
        background: #047857;
        border-color: #047857;
      }
      
      ${config.outlined ? css`
        background: transparent;
        color: ${theme.colors.semantic.success};
        
        &:hover:not(:disabled) {
          background: #10b98120;
        }
      ` : ''}
      
      ${config.flat ? css`
        background: transparent;
        color: ${theme.colors.semantic.success};
        border: none;
        
        &:hover:not(:disabled) {
          background: #10b98120;
        }
      ` : ''}
    `,
    warning: css`
      background: ${theme.colors.semantic.warning};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.warning};
      
      &:hover:not(:disabled) {
        background: #d97706;
        border-color: #d97706;
      }
      
      &:active:not(:disabled) {
        background: #b45309;
        border-color: #b45309;
      }
      
      ${config.outlined ? css`
        background: transparent;
        color: ${theme.colors.semantic.warning};
        
        &:hover:not(:disabled) {
          background: #f59e0b20;
        }
      ` : ''}
      
      ${config.flat ? css`
        background: transparent;
        color: ${theme.colors.semantic.warning};
        border: none;
        
        &:hover:not(:disabled) {
          background: #f59e0b20;
        }
      ` : ''}
    `,
    danger: css`
      background: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.error};
      
      &:hover:not(:disabled) {
        background: #dc2626;
        border-color: #dc2626;
      }
      
      &:active:not(:disabled) {
        background: #b91c1c;
        border-color: #b91c1c;
      }
      
      ${config.outlined ? css`
        background: transparent;
        color: ${theme.colors.semantic.error};
        
        &:hover:not(:disabled) {
          background: #ef444420;
        }
      ` : ''}
      
      ${config.flat ? css`
        background: transparent;
        color: ${theme.colors.semantic.error};
        border: none;
        
        &:hover:not(:disabled) {
          background: #ef444420;
        }
      ` : ''}
    `,
    info: css`
      background: ${theme.colors.semantic.info};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.info};
      
      &:hover:not(:disabled) {
        background: #0891b2;
        border-color: #0891b2;
      }
      
      &:active:not(:disabled) {
        background: #0e7490;
        border-color: #0e7490;
      }
      
      ${config.outlined ? css`
        background: transparent;
        color: ${theme.colors.semantic.info};
        
        &:hover:not(:disabled) {
          background: #06b6d420;
        }
      ` : ''}
      
      ${config.flat ? css`
        background: transparent;
        color: ${theme.colors.semantic.info};
        border: none;
        
        &:hover:not(:disabled) {
          background: #06b6d420;
        }
      ` : ''}
    `,
    light: css`
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.light};
      
      &:hover:not(:disabled) {
        background: ${theme.colors.background.secondary};
        border-color: ${theme.colors.border.medium};
      }
      
      &:active:not(:disabled) {
        background: ${theme.colors.background.primary};
      }
      
      ${config.outlined ? css`
        background: transparent;
        color: ${theme.colors.text.primary};
        
        &:hover:not(:disabled) {
          background: ${theme.colors.background.tertiary};
        }
      ` : ''}
      
      ${config.flat ? css`
        background: transparent;
        color: ${theme.colors.text.primary};
        border: none;
        
        &:hover:not(:disabled) {
          background: ${theme.colors.background.tertiary};
        }
      ` : ''}
    `,
    dark: css`
      background: ${theme.colors.text.primary};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.text.primary};
      
      &:hover:not(:disabled) {
        background: #1e293b;
        border-color: #1e293b;
      }
      
      &:active:not(:disabled) {
        background: #0f172a;
        border-color: #0f172a;
      }
      
      ${config.outlined ? css`
        background: transparent;
        color: ${theme.colors.text.primary};
        
        &:hover:not(:disabled) {
          background: #1e293b20;
        }
      ` : ''}
      
      ${config.flat ? css`
        background: transparent;
        color: ${theme.colors.text.primary};
        border: none;
        
        &:hover:not(:disabled) {
          background: #1e293b20;
        }
      ` : ''}
    `,
    ghost: css`
      background: transparent;
      color: ${theme.colors.text.secondary};
      border: 1px solid transparent;
      
      &:hover:not(:disabled) {
        background: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
      }
      
      &:active:not(:disabled) {
        background: ${theme.colors.background.tertiary};
      }
    `,
    link: css`
      background: transparent;
      color: ${theme.colors.brand[500]};
      border: none;
      text-decoration: underline;
      
      &:hover:not(:disabled) {
        color: ${theme.colors.brand[600]};
        text-decoration: none;
      }
      
      &:active:not(:disabled) {
        color: ${theme.colors.brand[700]};
      }
    `
  };

  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${theme.spacing.xs};
    padding: ${sizeMap[config.size || 'md']} ${theme.spacing.lg};
    font-size: ${fontSizeMap[config.size || 'md']};
    font-weight: ${theme.typography.fontWeight.medium};
    line-height: 1;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    outline: none;
    
    ${config.fullWidth ? css`
      width: 100%;
    ` : ''}
    
    ${config.rounded ? css`
      border-radius: ${theme.radius.full};
    ` : css`
      border-radius: ${theme.radius.md};
    `}
    
    ${config.shadow ? css`
      box-shadow: ${theme.shadows.md};
    ` : ''}
    
    ${config.iconOnly ? css`
      padding: ${sizeMap[config.size || 'md']};
      min-width: auto;
    ` : ''}
    
    ${variantStyles[config.variant || 'primary']}
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      
      &:hover {
        transform: none;
      }
    }
    
    &:focus {
      outline: 2px solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
    
    &:active:not(:disabled) {
      transform: translateY(1px);
    }
    
    .button-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      
      ${config.iconOnly ? '' : css`
        &:first-child {
          margin-left: -${theme.spacing.xs};
        }
        
        &:last-child {
          margin-right: -${theme.spacing.xs};
        }
      `}
    }
    
    .button-spinner {
      animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
};

/**
 * Creates styles for loading spinner
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSpinnerStyles = (theme: ThemeTokens): string => css`
  display: inline-block;
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 0.8s linear infinite;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

/**
 * Creates responsive styles for Button
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .button {
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .button {
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;
