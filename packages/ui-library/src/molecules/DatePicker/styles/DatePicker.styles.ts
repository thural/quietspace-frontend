/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IDatePickerStyleConfig, DatePickerVariant, DatePickerSelection } from '../interfaces/IDatePicker';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for DatePicker component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IDatePickerStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createDatePickerStyles = (theme: ThemeTokens, config: IDatePickerStyleConfig = {}): string => {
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
      calendar: theme.colors.brand[500]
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
      calendar: theme.colors.brand[600]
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
      calendar: theme.colors.semantic.success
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
      calendar: theme.colors.brand[500]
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
      calendar: theme.colors.brand[500]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    position: relative;
    
    .date-picker-wrapper {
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
      
      .date-picker-input {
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
      
      .date-picker-icon {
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
          color: ${colors.calendar};
        }
      }
      
      .date-picker-clear {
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
    
    .date-picker-dropdown {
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
      
      .date-picker-calendar {
        padding: ${size.padding};
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${size.gap};
          
          .calendar-title {
            font-size: ${size.fontSize};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
          }
          
          .calendar-navigation {
            display: flex;
            gap: ${theme.spacing.xs};
            
            .calendar-nav-button {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 24px;
              height: 24px;
              background: transparent;
              border: 1px solid ${colors.border};
              border-radius: ${theme.radius.sm};
              color: ${colors.text};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover:not(:disabled) {
                background: ${colors.hover};
              }
              
              &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
              }
            }
          }
        }
        
        .calendar-weekdays {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
          margin-bottom: ${theme.spacing.xs};
          
          .calendar-weekday {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 32px;
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.textSecondary};
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
        }
        
        .calendar-days {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
          
          .calendar-day {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 32px;
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(.disabled) {
              background: ${colors.hover};
            }
            
            &.selected {
              background: ${theme.colors.brand[500]};
              color: ${theme.colors.text.inverse};
              border-color: ${theme.colors.brand[500]};
            }
            
            &.today {
              background: ${colors.calendar};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.calendar};
            }
            
            &.disabled {
              color: ${colors.textSecondary};
              cursor: not-allowed;
              pointer-events: none;
            }
            
            &.other-month {
              color: ${colors.textSecondary};
            }
            
            &.range-start,
            &.range-end {
              background: ${theme.colors.brand[500]};
              color: ${theme.colors.text.inverse};
              border-color: ${theme.colors.brand[500]};
            }
            
            &.in-range {
              background: ${theme.colors.brand[100]};
              color: ${colors.text};
            }
          }
        }
        
        .calendar-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: ${size.gap};
          padding-top: ${size.gap};
          border-top: 1px solid ${colors.border};
          
          .calendar-today-button {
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
    
    .date-picker-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: ${size.height};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .date-picker-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.errorBorder};
      line-height: 1.4;
    }
  `;
};

/**
 * Creates responsive styles for DatePicker
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .date-picker-dropdown {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 90vw;
      max-width: 320px;
      max-height: 80vh;
      overflow-y: auto;
    }
    
    .calendar-days,
    .calendar-weekdays {
      grid-template-columns: repeat(7, 1fr);
      gap: 1px;
    }
    
    .calendar-day {
      height: 28px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .calendar-weekday {
      height: 28px;
      font-size: ${theme.typography.fontSize.xs};
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .date-picker-wrapper {
      height: 36px;
    }
    
    .date-picker-input {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .date-picker-dropdown {
      width: 95vw;
    }
    
    .calendar-day {
      height: 24px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .calendar-weekday {
      height: 24px;
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;

/**
 * Creates animation keyframes for date picker
 * @returns {string} CSS string for animations
 */
export const createDatePickerAnimations = (): string => css`
  @keyframes date-picker-dropdown-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes date-picker-dropdown-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes date-picker-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes date-picker-calendar-day-in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes date-picker-calendar-day-out {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }
`;
