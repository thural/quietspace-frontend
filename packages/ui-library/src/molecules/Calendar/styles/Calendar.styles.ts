/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICalendarStyleConfig, CalendarVariant, CalendarMode, CalendarSelection } from '../interfaces/ICalendar';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Calendar component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ICalendarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createCalendarStyles = (theme: ThemeTokens, config: ICalendarStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; cellSize: string; headerHeight: string }> = {
    xs: { padding: '8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, cellSize: '24px', headerHeight: '32px' },
    sm: { padding: '12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, cellSize: '32px', headerHeight: '40px' },
    md: { padding: '16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, cellSize: '40px', headerHeight: '48px' },
    lg: { padding: '20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, cellSize: '48px', headerHeight: '56px' },
    xl: { padding: '24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, cellSize: '56px', headerHeight: '64px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      today: theme.colors.brand[500],
      todayColor: theme.colors.text.inverse,
      weekend: theme.colors.text.secondary,
      disabled: theme.colors.text.disabled,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      event: theme.colors.semantic.success
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      selected: theme.colors.brand[200],
      selectedColor: theme.colors.brand[800],
      today: theme.colors.brand[600],
      todayColor: theme.colors.text.inverse,
      weekend: theme.colors.text.secondary,
      disabled: theme.colors.text.disabled,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      event: theme.colors.semantic.success
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      selected: theme.colors.semantic.success + '20',
      selectedColor: theme.colors.semantic.success,
      today: theme.colors.semantic.success,
      todayColor: theme.colors.text.inverse,
      weekend: theme.colors.text.secondary,
      disabled: theme.colors.text.disabled,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      event: theme.colors.brand[500]
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      today: theme.colors.brand[500],
      todayColor: theme.colors.text.inverse,
      weekend: theme.colors.text.secondary,
      disabled: theme.colors.text.disabled,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      event: theme.colors.semantic.success
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      today: theme.colors.brand[500],
      todayColor: theme.colors.text.inverse,
      weekend: theme.colors.text.secondary,
      disabled: theme.colors.text.disabled,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      event: theme.colors.semantic.success
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    background: ${colors.background};
    border: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
    border-radius: ${theme.radius.md};
    padding: ${size.padding};
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
    
    .calendar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: ${size.gap};
      height: ${size.headerHeight};
      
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
          width: 32px;
          height: 32px;
          background: transparent;
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          color: ${colors.text};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
            border-color: ${colors.border};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          
          &:focus-visible {
            outline: 2px solid ${theme.colors.brand[500]};
            outline-offset: 1px;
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
        height: ${size.cellSize};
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
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: ${size.cellSize};
        font-size: ${size.fontSize};
        color: ${colors.text};
        background: ${colors.background};
        border: 1px solid ${colors.border};
        border-radius: ${theme.radius.sm};
        cursor: pointer;
        transition: all 0.2s ease;
        position: relative;
        
        &:hover:not(.disabled) {
          background: ${colors.hover};
          border-color: ${colors.border};
        }
        
        &.selected {
          background: ${colors.selected};
          color: ${colors.selectedColor};
          border-color: ${theme.colors.brand[500]};
          font-weight: ${theme.typography.fontWeight.semibold};
        }
        
        &.today {
          background: ${colors.today};
          color: ${colors.todayColor};
          border-color: ${colors.today};
          font-weight: ${theme.typography.fontWeight.semibold};
        }
        
        &.weekend {
          color: ${colors.weekend};
        }
        
        &.disabled {
          color: ${colors.disabled};
          cursor: not-allowed;
          pointer-events: none;
        }
        
        &.other-month {
          color: ${colors.disabled};
        }
        
        &.range-start,
        &.range-end {
          background: ${colors.selected};
          color: ${colors.selectedColor};
          border-color: ${theme.colors.brand[500]};
        }
        
        &.in-range {
          background: ${colors.selected};
          color: ${colors.selectedColor};
        }
        
        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 1px;
        }
        
        .calendar-day-number {
          line-height: 1;
        }
        
        .calendar-day-content {
          font-size: ${theme.typography.fontSize.xs};
          line-height: 1;
          margin-top: 2px;
        }
        
        .calendar-events {
          position: absolute;
          bottom: 2px;
          left: 2px;
          right: 2px;
          display: flex;
          gap: 1px;
          justify-content: center;
          
          .calendar-event {
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: ${colors.event};
          }
        }
      }
    }
    
    .calendar-week-numbers {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 1px;
      margin-top: ${theme.spacing.xs};
      
      .calendar-week-number {
        display: flex;
        align-items: center;
        justify-content: center;
        height: ${size.cellSize};
        font-size: ${theme.typography.fontSize.xs};
        color: ${colors.textSecondary};
        background: ${colors.hover};
        border: 1px solid ${colors.border};
        border-radius: ${theme.radius.sm};
      }
    }
    
    .calendar-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: ${size.gap};
      padding-top: ${size.gap};
      border-top: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
      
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
          border-color: ${colors.border};
        }
        
        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 1px;
        }
      }
    }
    
    .calendar-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .calendar-year-view,
    .calendar-decade-view {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: ${size.gap};
      
      .calendar-year,
      .calendar-decade {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 60px;
        font-size: ${size.fontSize};
        color: ${colors.text};
        background: ${colors.background};
        border: 1px solid ${colors.border};
        border-radius: ${theme.radius.sm};
        cursor: pointer;
        transition: all 0.2s ease;
        
        &:hover:not(.disabled) {
          background: ${colors.hover};
          border-color: ${colors.border};
        }
        
        &.selected {
          background: ${colors.selected};
          color: ${colors.selectedColor};
          border-color: ${theme.colors.brand[500]};
          font-weight: ${theme.typography.fontWeight.semibold};
        }
        
        &.disabled {
          color: ${colors.disabled};
          cursor: not-allowed;
          pointer-events: none;
        }
        
        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 1px;
        }
      }
    }
  `;
};

/**
 * Creates responsive styles for Calendar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .calendar-days,
    .calendar-weekdays {
      grid-template-columns: repeat(7, 1fr);
      gap: 1px;
    }
    
    .calendar-day {
      height: 32px;
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .calendar-header {
      flex-direction: column;
      gap: ${theme.spacing.sm};
      height: auto;
      
      .calendar-navigation {
        order: -1;
      }
    }
    
    .calendar-year-view,
    .calendar-decade-view {
      grid-template-columns: repeat(3, 1fr);
      gap: ${theme.spacing.sm};
      
      .calendar-year,
      .calendar-decade {
        height: 50px;
        font-size: ${theme.typography.fontSize.sm};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .calendar-day {
      height: 28px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .calendar-weekday {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .calendar-title {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .calendar-year-view,
    .calendar-decade-view {
      grid-template-columns: repeat(2, 1fr);
      gap: ${theme.spacing.xs};
      
      .calendar-year,
      .calendar-decade {
        height: 40px;
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
`;

/**
 * Creates animation keyframes for calendar
 * @returns {string} CSS string for animations
 */
export const createCalendarAnimations = (): string => css`
  @keyframes calendar-day-in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes calendar-day-out {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }
  
  @keyframes calendar-panel-slide {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes calendar-event-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.2);
    }
  }
  
  @keyframes calendar-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;
