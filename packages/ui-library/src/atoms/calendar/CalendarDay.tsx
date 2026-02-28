/**
 * Calendar Day Atom - Individual calendar day cell
 * 
 * Basic calendar day component that displays a single day in a calendar grid.
 * Can be used independently or as part of larger calendar molecules.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Calendar day state options
 */
export type CalendarDayState = 'default' | 'selected' | 'today' | 'disabled' | 'outside-range' | 'in-range';

/**
 * Calendar day props interface
 */
export interface ICalendarDayProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Day number */
  day: number;

  /** Full date object */
  date: Date;

  /** Whether day is selected */
  selected?: boolean;

  /** Whether day is today */
  isToday?: boolean;

  /** Whether day is disabled */
  disabled?: boolean;

  /** Whether day is outside current month range */
  outsideRange?: boolean;

  /** Whether day is in selected range */
  inRange?: boolean;

  /** Component size */
  size?: ComponentSize;

  /** Custom content to display */
  children?: ReactNode;

  /** Click handler */
  onClick?: (date: Date, event: MouseEvent<HTMLDivElement>) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Calendar Day Component - Pure atom for calendar day cells
 */
class CalendarDay extends PureComponent<ICalendarDayProps> {
  /**
   * Get day state
   */
  private getDayState = (): CalendarDayState => {
    const { selected, isToday, disabled, outsideRange, inRange } = this.props;

    if (disabled) return 'disabled';
    if (outsideRange) return 'outside-range';
    if (selected) return 'selected';
    if (isToday) return 'today';
    if (inRange) return 'in-range';
    return 'default';
  };

  /**
   * Handle day click
   */
  private handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const { date, onClick } = this.props;

    if (onClick && !this.props.disabled) {
      onClick(date, event);
    }
  };

  /**
   * Create calendar day styles
   */
  private createCalendarDayStyles = (): string => {
    const { size = 'md', className = '' } = this.props;
    const { theme } = this.props;
    const dayState = this.getDayState();

    const sizeMap = {
      xs: { width: '24px', height: '24px', fontSize: '10px' },
      sm: { width: '28px', height: '28px', fontSize: '11px' },
      md: { width: '32px', height: '32px', fontSize: '12px' },
      lg: { width: '36px', height: '36px', fontSize: '13px' },
      xl: { width: '40px', height: '40px', fontSize: '14px' }
    };

    const currentSize = sizeMap[size] || sizeMap.md;

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      width: ${currentSize.width};
      height: ${currentSize.height};
      font-size: ${currentSize.fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      border-radius: ${theme.radius.md};
      cursor: pointer;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      position: relative;
      user-select: none;

      /* Default state */
      color: ${theme.colors.text.primary};
      background-color: transparent;
      border: 1px solid transparent;

      /* Today state */
      ${dayState === 'today' && css`
        color: ${theme.colors.brand[500]};
        font-weight: ${theme.typography.fontWeight.bold};
        
        &::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          background-color: ${theme.colors.brand[500]};
          border-radius: 50%;
        }
      `}

      /* Selected state */
      ${dayState === 'selected' && css`
        color: ${theme.colors.text.inverse};
        background-color: ${theme.colors.brand[500]};
        border-color: ${theme.colors.brand[500]};
        
        &:hover {
          background-color: ${theme.colors.brand[600]};
          border-color: ${theme.colors.brand[600]};
        }
      `}

      /* In range state */
      ${dayState === 'in-range' && css`
        color: ${theme.colors.text.primary};
        background-color: ${theme.colors.brand[50]};
        border-color: ${theme.colors.brand[200]};
        
        &:hover {
          background-color: ${theme.colors.brand[100]};
        }
      `}

      /* Disabled state */
      ${dayState === 'disabled' && css`
        color: ${theme.colors.neutral[400]};
        background-color: transparent;
        cursor: not-allowed;
        pointer-events: none;
        opacity: 0.5;
      `}

      /* Outside range state */
      ${dayState === 'outside-range' && css`
        color: ${theme.colors.neutral[500]};
        background-color: transparent;
        cursor: not-allowed;
        pointer-events: none;
        opacity: 0.4;
      `}

      /* Hover states */
      ${dayState === 'default' && css`
        &:hover {
          background-color: ${theme.colors.background.secondary};
          border-color: ${theme.colors.border.medium};
        }
      `}

      /* Focus states */
      &:focus {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
      }

      /* Active states */
      &:active {
        transform: scale(0.95);
      }

      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border-width: 2px;
        
        ${dayState === 'today' && css`
          border-color: ${theme.colors.brand[500]};
        `}
      }

      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        &:active {
          transform: none;
        }
      }
    `;
  };

  public override render(): ReactNode {
    const { day, children, className = '', testId } = this.props;

    return (
      <div
        className={cx('calendar-day', this.createCalendarDayStyles(), className)}
        data-testid={testId}
        onClick={this.handleClick}
        role="button"
        tabIndex={this.props.disabled ? -1 : 0}
        aria-label={`Day ${day}`}
        aria-disabled={this.props.disabled}
        aria-selected={this.props.selected}
      >
        {children || day}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for CalendarDay
 */
const CalendarDayWithRef = forwardRef<HTMLDivElement, ICalendarDayProps>(
  (props, ref) => {
    return <CalendarDay {...props} ref={ref as any} />;
  }
);

CalendarDayWithRef.displayName = 'CalendarDay';

export default CalendarDayWithRef;
