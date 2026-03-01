/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITimePickerStyleConfig, TimePickerVariant, TimePickerFormat } from '../interfaces/ITimePicker';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for TimePicker component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ITimePickerStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createTimePickerStyles = (theme: ThemeTokens, config: ITimePickerStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; height: string; iconSize: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, height: '24px', iconSize: '14px' },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, height: '32px', iconSize: '16px' },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, height: '40px', iconSize: '18px' },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, height: '48px', iconSize: '20px' },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, height: '56px', iconSize: '24px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      clock: theme.colors.brand[500]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      focus: theme.colors.brand[200],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      clock: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      focus: theme.colors.semantic.success + '20',
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      clock: theme.colors.semantic.success
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      clock: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      clock: theme.colors.brand[500]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    position: relative;
    
    .time-picker-wrapper {
      display: flex;
      align-items: center;
      width: 100%;
      height: ${size.height};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      &.error {
        border-color: ${colors.errorBorder};
        
        &:focus-within {
          box-shadow: 0 0 0 2px ${colors.error};
        }
      }
      
      .time-picker-input {
        flex: 1;
        width: 100%;
        height: 100%;
        background: transparent;
        border: none;
        outline: none;
        font-size: ${size.fontSize};
        color: ${colors.text};
        padding: 0 ${size.padding};
        
        &::placeholder {
          color: ${colors.placeholder};
        }
        
        &:disabled {
          cursor: not-allowed;
        }
      }
      
      .time-picker-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(${size.height} - 2px);
        height: calc(${size.height} - 2px);
        color: ${colors.icon};
        font-size: ${size.iconSize};
        cursor: pointer;
        transition: color 0.2s ease;
        
        &:hover {
          color: ${colors.clock};
        }
      }
      
      .time-picker-clear {
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(${size.height} - 2px);
        height: calc(${size.height} - 2px);
        color: ${colors.textSecondary};
        font-size: ${size.iconSize};
        cursor: pointer;
        transition: color 0.2s ease;
        
        &:hover {
          color: ${colors.text};
        }
      }
    }
    
    .time-picker-dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      z-index: 1000;
      margin-top: ${theme.spacing.xs};
      background: ${theme.colors.background.primary};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      
      ${!config.isOpen && css`
        display: none;
      `}
      
      .time-picker-clock {
        padding: ${size.padding};
        
        .clock-header {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: ${size.gap};
          
          .clock-title {
            font-size: ${size.fontSize};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
          }
        }
        
        .clock-face {
          position: relative;
          width: 200px;
          height: 200px;
          margin: 0 auto ${size.gap};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: 50%;
          
          .clock-center {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 8px;
            height: 8px;
            background: ${colors.text};
            border-radius: 50%;
          }
          
          .clock-hand {
            position: absolute;
            top: 50%;
            left: 50%;
            transform-origin: 50% 100%;
            width: 2px;
            height: 80px;
            background: ${colors.clock};
            border-radius: 1px;
            transition: transform 0.3s ease;
          }
          
          .clock-number {
            position: absolute;
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              color: ${colors.clock};
              transform: scale(1.1);
            }
            
            &.selected {
              color: ${theme.colors.text.inverse};
              background: ${colors.clock};
              border-radius: 50%;
              width: 24px;
              height: 24px;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          }
        }
        
        .clock-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: ${size.gap};
          margin-bottom: ${size.gap};
          
          .clock-input {
            width: 60px;
            padding: ${theme.spacing.xs};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${size.fontSize};
            color: ${colors.text};
            text-align: center;
            
            &:focus {
              outline: 2px solid ${theme.colors.brand[500]};
              outline-offset: 1px;
            }
          }
          
          .clock-separator {
            font-size: ${size.fontSize};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
          }
          
          .clock-period {
            display: flex;
            gap: ${theme.spacing.xs};
            
            .period-button {
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              background: ${colors.background};
              border: 1px solid ${colors.border};
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.sm};
              color: ${colors.text};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover:not(:disabled) {
                background: ${colors.hover};
              }
              
              &.active {
                background: ${colors.clock};
                color: ${theme.colors.text.inverse};
                border-color: ${colors.clock};
              }
              
              &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
              }
            }
          }
        }
        
        .clock-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: ${size.gap};
          padding-top: ${size.gap};
          border-top: 1px solid ${colors.border};
          
          .clock-now-button {
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            color: ${colors.text};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
          }
        }
      }
    }
    
    .time-picker-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: ${size.height};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .time-picker-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.errorBorder};
      line-height: 1.4;
    }
  `;
};

/**
 * Creates responsive styles for TimePicker
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .time-picker-dropdown {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 90vw;
      max-width: 320px;
      max-height: 80vh;
      overflow-y: auto;
    }
    
    .clock-face {
      width: 160px !important;
      height: 160px !important;
      
      .clock-hand {
        height: 60px !important;
      }
      
      .clock-number {
        font-size: ${theme.typography.fontSize.xs} !important;
      }
    }
    
    .clock-input {
      width: 50px !important;
      font-size: ${theme.typography.fontSize.sm} !important;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .time-picker-wrapper {
      height: 36px;
    }
    
    .time-picker-input {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .time-picker-dropdown {
      width: 95vw;
    }
    
    .clock-face {
      width: 140px !important;
      height: 140px !important;
      
      .clock-hand {
        height: 50px !important;
      }
      
      .clock-number {
        font-size: ${theme.typography.fontSize.xs} !important;
      }
    }
    
    .clock-input {
      width: 45px !important;
      font-size: ${theme.typography.fontSize.xs} !important;
    }
  }
`;

/**
 * Creates animation keyframes for time picker
 * @returns {string} CSS string for animations
 */
export const createTimePickerAnimations = (): string => css`
  @keyframes time-picker-dropdown-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes time-picker-dropdown-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes time-picker-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes time-picker-clock-hand-sweep {
    from {
      transform: translate(-50%, -50%) rotate(0deg);
    }
    to {
      transform: translate(-50%, -50%) rotate(360deg);
    }
  }
  
  @keyframes time-picker-number-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.2);
    }
  }
`;
