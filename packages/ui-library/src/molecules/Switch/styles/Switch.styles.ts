/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ISwitchStyleConfig, SwitchVariant } from '../interfaces/ISwitch';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Switch component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ISwitchStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createSwitchStyles = (theme: ThemeTokens, config: ISwitchStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { width: string; height: string; thumbSize: string; gap: string }> = {
    xs: { width: '28px', height: '16px', thumbSize: '12px', gap: '2px' },
    sm: { width: '32px', height: '18px', thumbSize: '14px', gap: '2px' },
    md: { width: '40px', height: '22px', thumbSize: '18px', gap: '2px' },
    lg: { width: '48px', height: '26px', thumbSize: '22px', gap: '3px' },
    xl: { width: '56px', height: '30px', thumbSize: '26px', gap: '3px' }
  };

  const variantColors = {
    default: {
      track: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.brand[500]
      },
      thumb: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      }
    },
    primary: {
      track: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.brand[600]
      },
      thumb: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      }
    },
    success: {
      track: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.semantic.success
      },
      thumb: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      }
    },
    warning: {
      track: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.semantic.warning
      },
      thumb: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      }
    },
    error: {
      track: {
        unchecked: theme.colors.border.medium,
        checked: theme.colors.semantic.error
      },
      thumb: {
        unchecked: theme.colors.background.primary,
        checked: theme.colors.background.primary
      }
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: inline-flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    position: relative;
    
    .switch-wrapper {
      display: inline-flex;
      align-items: center;
      position: relative;
      
      .switch-input {
        position: absolute;
        opacity: 0;
        width: 0;
        height: 0;
        pointer-events: none;
      }
      
      .switch-track {
        position: relative;
        display: block;
        width: ${sizeMap[config.size || 'md'].width};
        height: ${sizeMap[config.size || 'md'].height};
        background: ${config.checked ? colors.track.checked : colors.track.unchecked};
        border-radius: 9999px;
        transition: all 0.2s ease;
        cursor: ${config.disabled || config.loading ? 'not-allowed' : 'pointer'};
        
        ${config.disabled ? css`
          opacity: 0.5;
          cursor: not-allowed;
        ` : ''}
        
        ${config.loading ? css`
          opacity: 0.7;
          cursor: wait;
        ` : ''}
        
        .switch-thumb {
          position: absolute;
          top: 50%;
          left: ${config.checked ? 'auto' : sizeMap[config.size || 'md'].gap};
          right: ${config.checked ? sizeMap[config.size || 'md'].gap : 'auto'};
          transform: translateY(-50%);
          width: ${sizeMap[config.size || 'md'].thumbSize};
          height: ${sizeMap[config.size || 'md'].thumbSize};
          background: ${config.checked ? colors.thumb.checked : colors.thumb.unchecked};
          border-radius: 50%;
          transition: all 0.2s ease;
          box-shadow: ${theme.shadows.sm};
          
          ${config.showIcon ? css`
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: ${parseInt(sizeMap[config.size || 'md'].thumbSize) * 0.6}px;
            color: ${config.checked ? theme.colors.text.inverse : theme.colors.text.secondary};
          ` : ''}
          
          ${config.loading ? css`
            animation: switch-loading 1s ease-in-out infinite;
          ` : ''}
        }
        
        ${config.showText ? css`
          .switch-text {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            font-size: ${theme.typography.fontSize.xs};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.inverse};
            transition: all 0.2s ease;
            pointer-events: none;
            
            &.switch-text-checked {
              left: ${theme.spacing.xs};
              opacity: ${config.checked ? 1 : 0};
            }
            
            &.switch-text-unchecked {
              right: ${theme.spacing.xs};
              opacity: ${config.checked ? 0 : 1};
            }
          }
        ` : ''}
      }
      
      &:hover:not(:disabled):not(.loading) {
        .switch-track {
          transform: scale(1.05);
        }
      }
      
      &:active:not(:disabled):not(.loading) {
        .switch-track {
          transform: scale(0.95);
        }
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    }
    
    .switch-label {
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
      
      .switch-label-text {
        font-size: ${theme.typography.fontSize.base};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.primary};
        line-height: 1.4;
      }
      
      .switch-description {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
        line-height: 1.4;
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
 * Creates responsive styles for Switch
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .switch-wrapper {
      .switch-track {
        width: 32px;
        height: 18px;
        
        .switch-thumb {
          width: 14px;
          height: 14px;
        }
        
        .switch-text {
          font-size: ${theme.typography.fontSize.xs};
        }
      }
    }
    
    .switch-label {
      .switch-label-text {
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .switch-description {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .switch-wrapper {
      .switch-track {
        width: 28px;
        height: 16px;
        
        .switch-thumb {
          width: 12px;
          height: 12px;
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for switch
 * @returns {string} CSS string for animations
 */
export const createSwitchAnimations = (): string => css`
  @keyframes switch-loading {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes switch-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
`;
