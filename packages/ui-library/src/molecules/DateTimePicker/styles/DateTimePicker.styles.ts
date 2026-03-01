/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IDateTimePickerStyleConfig, DateTimePickerVariant, DateTimePickerSelection } from '../interfaces/IDateTimePicker';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for DateTimePicker component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IDateTimePickerStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createDateTimePickerStyles = (theme: ThemeTokens, config: IDateTimePickerStyleConfig = {}): string => {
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
      calendar: theme.colors.brand[500],
      time: theme.colors.semantic.success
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
      calendar: theme.colors.brand[600],
      time: theme.colors.brand[500]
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
      calendar: theme.colors.semantic.success,
      time: theme.colors.brand[500]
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
      calendar: theme.colors.brand[500],
      time: theme.colors.semantic.success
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
      calendar: theme.colors.brand[500],
      time: theme.colors.semantic.success
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    position: relative;
    
    .datetime-picker-wrapper {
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
      
      .datetime-picker-input {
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
      
      .datetime-picker-icon {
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
      
      .datetime-picker-clear {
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
    
    .datetime-picker-dropdown {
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
      
      .datetime-picker-tabs {
        display: flex;
        border-bottom: 1px solid ${colors.border};
        
        .datetime-picker-tab {
          flex: 1;
          padding: ${theme.spacing.sm};
          background: transparent;
          border: none;
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.textSecondary};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
          }
          
          &.active {
            color: ${colors.text};
            border-bottom: 2px solid ${colors.calendar};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
      }
      
      .datetime-picker-content {
        padding: ${size.padding};
        min-height: 300px;
        
        .datetime-picker-calendar {
          display: ${config.activeTab === 'date' ? 'block' : 'none'};
          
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
                background: ${colors.calendar};
                color: ${theme.colors.text.inverse};
                border-color: ${colors.calendar};
              }
              
              &.today {
                background: ${colors.time};
                color: ${theme.colors.text.inverse};
                border-color: ${colors.time};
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
                background: ${colors.calendar};
                color: ${theme.colors.text.inverse};
                border-color: ${colors.calendar};
              }
              
              &.in-range {
                background: ${colors.calendar} + '20';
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
        
        .datetime-picker-time {
          display: ${config.activeTab === 'time' ? 'block' : 'none'};
          
          .time-header {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: ${size.gap};
            
            .time-title {
              font-size: ${size.fontSize};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
            }
          }
          
          .time-controls {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: ${size.gap};
            margin-bottom: ${size.gap};
            
            .time-input {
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
            
            .time-separator {
              font-size: ${size.fontSize};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
            }
            
            .time-period {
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
                  background: ${colors.time};
                  color: ${theme.colors.text.inverse};
                  border-color: ${colors.time};
                }
                
                &:disabled {
                  opacity: 0.5;
                  cursor: not-allowed;
                }
              }
            }
          }
          
          .time-footer {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-top: ${size.gap};
            padding-top: ${size.gap};
            border-top: 1px solid ${colors.border};
            
            .time-now-button {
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
    }
    
    .datetime-picker-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: ${size.height};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .datetime-picker-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.errorBorder};
      line-height: 1.4;
    }
  `;
};

/**
 * Creates responsive styles for DateTimePicker
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .datetime-picker-dropdown {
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
    
    .time-input {
      width: 50px !important;
      font-size: ${theme.typography.fontSize.sm} !important;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .datetime-picker-wrapper {
      height: 36px;
    }
    
    .datetime-picker-input {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .datetime-picker-dropdown {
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
    
    .time-input {
      width: 45px !important;
      font-size: ${theme.typography.fontSize.xs} !important;
    }
  }
`;

/**
 * Creates animation keyframes for date time picker
 * @returns {string} CSS string for animations
 */
export const createDateTimePickerAnimations = (): string => css`
  @keyframes datetime-picker-dropdown-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes datetime-picker-dropdown-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes datetime-picker-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes datetime-picker-calendar-day-in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes datetime-picker-calendar-day-out {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }
  
  @keyframes datetime-picker-tab-slide {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
