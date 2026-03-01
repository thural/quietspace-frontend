/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICheckboxStyleConfig, CheckboxVariant } from '../interfaces/ICheckbox';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Checkbox component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ICheckboxStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createCheckboxStyles = (theme: ThemeTokens, config: ICheckboxStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { width: string; height: string; fontSize: string; iconSize: string }> = {
    xs: { width: '16px', height: '16px', fontSize: theme.typography.fontSize.xs, iconSize: '12px' },
    sm: { width: '20px', height: '20px', fontSize: theme.typography.fontSize.sm, iconSize: '14px' },
    md: { width: '24px', height: '24px', fontSize: theme.typography.fontSize.base, iconSize: '16px' },
    lg: { width: '28px', height: '28px', fontSize: theme.typography.fontSize.lg, iconSize: '18px' },
    xl: { width: '32px', height: '32px', fontSize: theme.typography.fontSize.xl, iconSize: '20px' }
  };

  const variantColors = {
    default: {
      border: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.brand[500],
        indeterminate: theme.colors.brand[500]
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.brand[500],
        indeterminate: theme.colors.brand[500]
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.text.inverse,
        indeterminate: theme.colors.text.inverse
      }
    },
    primary: {
      border: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.brand[600],
        indeterminate: theme.colors.brand[600]
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.brand[600],
        indeterminate: theme.colors.brand[600]
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.text.inverse,
        indeterminate: theme.colors.text.inverse
      }
    },
    success: {
      border: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.semantic.success,
        indeterminate: theme.colors.semantic.success
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.semantic.success,
        indeterminate: theme.colors.semantic.success
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.text.inverse,
        indeterminate: theme.colors.text.inverse
      }
    },
    warning: {
      border: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.semantic.warning,
        indeterminate: theme.colors.semantic.warning
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.semantic.warning,
        indeterminate: theme.colors.semantic.warning
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.text.inverse,
        indeterminate: theme.colors.text.inverse
      }
    },
    error: {
      border: {
        unchecked: theme.colors.semantic.error,
        checked: theme.colors.semantic.error,
        indeterminate: theme.colors.semantic.error
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.semantic.error,
        indeterminate: theme.colors.semantic.error
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.text.inverse,
        indeterminate: theme.colors.text.inverse
      }
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: inline-flex;
    align-items: flex-start;
    gap: ${theme.spacing.sm};
    position: relative;
    
    .checkbox-wrapper {
      display: inline-flex;
      align-items: center;
      position: relative;
      flex-shrink: 0;
      
      .checkbox-input {
        position: absolute;
        opacity: 0;
        width: 0;
        height: 0;
        pointer-events: none;
      }
      
      .checkbox-button {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${sizeMap[config.size || 'md'].width};
        height: ${sizeMap[config.size || 'md'].height};
        border: 2px solid ${config.error ? colors.border.checked :
      config.checked || config.indeterminate ? colors.border.checked : colors.border.unchecked};
        border-radius: ${theme.radius.sm};
        background: ${config.checked || config.indeterminate ?
      colors.background.checked : colors.background.unchecked};
        cursor: ${config.disabled || config.loading ? 'not-allowed' : 'pointer'};
        transition: all 0.2s ease;
        
        ${config.disabled ? css`
          opacity: 0.5;
          cursor: not-allowed;
        ` : ''}
        
        ${config.loading ? css`
          opacity: 0.7;
          cursor: wait;
        ` : ''}
        
        ${config.error ? css`
          border-color: ${theme.colors.semantic.error};
          animation: checkbox-error 0.5s ease-in-out;
        ` : ''}
        
        .checkbox-icon {
          font-size: ${sizeMap[config.size || 'md'].iconSize};
          color: ${config.checked ? colors.icon.checked :
      config.indeterminate ? colors.icon.indeterminate : colors.icon.unchecked};
          transition: all 0.2s ease;
          opacity: ${config.checked || config.indeterminate ? 1 : 0};
          transform: scale(${config.checked || config.indeterminate ? 1 : 0.8});
          
          ${config.loading ? css`
            animation: checkbox-loading 1s ease-in-out infinite;
          ` : ''}
        }
        
        &:hover:not(:disabled):not(.loading) {
          border-color: ${config.error ? theme.colors.semantic.error :
      config.checked || config.indeterminate ? colors.border.checked : theme.colors.brand[400]};
          transform: scale(1.05);
        }
        
        &:active:not(:disabled):not(.loading) {
          transform: scale(0.95);
        }
        
        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 2px;
        }
      }
    }
    
    .checkbox-label {
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
      flex: 1;
      min-width: 0;
      
      .checkbox-label-text {
        font-size: ${sizeMap[config.size || 'md'].fontSize};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.primary};
        line-height: 1.4;
        cursor: ${config.disabled || config.loading ? 'not-allowed' : 'pointer'};
        
        ${config.disabled ? css`
          opacity: 0.5;
        ` : ''}
      }
      
      .checkbox-description {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
        line-height: 1.4;
      }
      
      .checkbox-helper-text {
        font-size: ${theme.typography.fontSize.sm};
        color: ${config.error ? theme.colors.semantic.error : theme.colors.text.secondary};
        line-height: 1.4;
        
        ${config.error ? css`
          font-weight: ${theme.typography.fontWeight.medium};
        ` : ''}
      }
    }
    
    ${config.labelPosition === 'left' ? css`
      flex-direction: row-reverse;
    ` : ''}
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
  `;
};

/**
 * Creates responsive styles for Checkbox
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .checkbox-wrapper {
      .checkbox-button {
        width: 20px;
        height: 20px;
        
        .checkbox-icon {
          font-size: 14px;
        }
      }
    }
    
    .checkbox-label {
      .checkbox-label-text {
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .checkbox-description,
      .checkbox-helper-text {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .checkbox-wrapper {
      .checkbox-button {
        width: 18px;
        height: 18px;
        
        .checkbox-icon {
          font-size: 12px;
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for checkbox
 * @returns {string} CSS string for animations
 */
export const createCheckboxAnimations = (): string => css`
  @keyframes checkbox-loading {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes checkbox-error {
    0%, 100% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(-2px);
    }
    75% {
      transform: translateX(2px);
    }
  }
  
  @keyframes checkbox-check {
    0% {
      transform: scale(0);
      opacity: 0;
    }
    50% {
      transform: scale(1.2);
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
`;
