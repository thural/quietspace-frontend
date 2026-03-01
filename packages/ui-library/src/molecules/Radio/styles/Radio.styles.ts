/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IRadioStyleConfig, RadioVariant } from '../interfaces/IRadio';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Radio component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IRadioStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createRadioStyles = (theme: ThemeTokens, config: IRadioStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { width: string; height: string; fontSize: string; iconSize: string; dotSize: string }> = {
    xs: { width: '16px', height: '16px', fontSize: theme.typography.fontSize.xs, iconSize: '12px', dotSize: '6px' },
    sm: { width: '20px', height: '20px', fontSize: theme.typography.fontSize.sm, iconSize: '14px', dotSize: '8px' },
    md: { width: '24px', height: '24px', fontSize: theme.typography.fontSize.base, iconSize: '16px', dotSize: '10px' },
    lg: { width: '28px', height: '28px', fontSize: theme.typography.fontSize.lg, iconSize: '18px', dotSize: '12px' },
    xl: { width: '32px', height: '32px', fontSize: theme.typography.fontSize.xl, iconSize: '20px', dotSize: '14px' }
  };

  const variantColors = {
    default: {
      border: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.brand[500]
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      },
      dot: {
        checked: theme.colors.brand[500]
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.brand[500]
      }
    },
    primary: {
      border: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.brand[600]
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      },
      dot: {
        checked: theme.colors.brand[600]
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.brand[600]
      }
    },
    success: {
      border: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.semantic.success
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      },
      dot: {
        checked: theme.colors.semantic.success
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.semantic.success
      }
    },
    warning: {
      border: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.semantic.warning
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      },
      dot: {
        checked: theme.colors.semantic.warning
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.semantic.warning
      }
    },
    error: {
      border: {
        unchecked: theme.colors.semantic.error,
        checked: theme.colors.semantic.error
      },
      background: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      },
      dot: {
        checked: theme.colors.semantic.error
      },
      icon: {
        unchecked: theme.colors.text.secondary,
        checked: theme.colors.semantic.error
      }
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: inline-flex;
    align-items: flex-start;
    gap: ${theme.spacing.sm};
    position: relative;
    
    .radio-wrapper {
      display: inline-flex;
      align-items: center;
      position: relative;
      flex-shrink: 0;
      
      .radio-input {
        position: absolute;
        opacity: 0;
        width: 0;
        height: 0;
        pointer-events: none;
      }
      
      .radio-button {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${sizeMap[config.size || 'md'].width};
        height: ${sizeMap[config.size || 'md'].height};
        border: 2px solid ${config.error ? colors.border.checked :
      config.checked ? colors.border.checked : colors.border.unchecked};
        border-radius: 50%;
        background: ${colors.background.unchecked};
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
          animation: radio-error 0.5s ease-in-out;
        ` : ''}
        
        .radio-dot {
          position: absolute;
          width: ${sizeMap[config.size || 'md'].dotSize};
          height: ${sizeMap[config.size || 'md'].dotSize};
          border-radius: 50%;
          background: ${config.checked ? colors.dot.checked : 'transparent'};
          transition: all 0.2s ease;
          opacity: ${config.checked ? 1 : 0};
          transform: scale(${config.checked ? 1 : 0});
          
          ${config.loading ? css`
            animation: radio-loading 1s ease-in-out infinite;
          ` : ''}
        }
        
        .radio-icon {
          position: absolute;
          font-size: ${sizeMap[config.size || 'md'].iconSize};
          color: ${config.checked ? colors.icon.checked : colors.icon.unchecked};
          transition: all 0.2s ease;
          opacity: ${config.checked ? 1 : 0};
          transform: scale(${config.checked ? 1 : 0.8});
          
          ${config.loading ? css`
            animation: radio-loading 1s ease-in-out infinite;
          ` : ''}
        }
        
        &:hover:not(:disabled):not(.loading) {
          border-color: ${config.error ? theme.colors.semantic.error :
      config.checked ? colors.border.checked : theme.colors.brand[400]};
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
    
    .radio-label {
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
      flex: 1;
      min-width: 0;
      
      .radio-label-text {
        font-size: ${sizeMap[config.size || 'md'].fontSize};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.primary};
        line-height: 1.4;
        cursor: ${config.disabled || config.loading ? 'not-allowed' : 'pointer'};
        
        ${config.disabled ? css`
          opacity: 0.5;
        ` : ''}
      }
      
      .radio-description {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
        line-height: 1.4;
      }
      
      .radio-helper-text {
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
 * Creates responsive styles for Radio
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .radio-wrapper {
      .radio-button {
        width: 20px;
        height: 20px;
        
        .radio-dot {
          width: 8px;
          height: 8px;
        }
        
        .radio-icon {
          font-size: 14px;
        }
      }
    }
    
    .radio-label {
      .radio-label-text {
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .radio-description,
      .radio-helper-text {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .radio-wrapper {
      .radio-button {
        width: 18px;
        height: 18px;
        
        .radio-dot {
          width: 6px;
          height: 6px;
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for radio
 * @returns {string} CSS string for animations
 */
export const createRadioAnimations = (): string => css`
  @keyframes radio-loading {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes radio-error {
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
  
  @keyframes radio-check {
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
