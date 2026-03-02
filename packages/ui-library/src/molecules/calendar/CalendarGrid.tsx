/**
 * Calendar Grid Molecule - Calendar grid composed of CalendarDay atoms
 * 
 * Composes CalendarDay atoms into a complete calendar grid with week
 * headers, navigation, and date selection functionality.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import CalendarDay from '../../atoms/calendar/CalendarDay';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Calendar view type
 */
export type CalendarView = 'month' | 'year' | 'decade';

/**
 * Calendar week start day
 */
export type WeekStartDay = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday, 1 = Monday, etc.

/**
 * Calendar selection type
 */
export type SelectionType = 'single' | 'range' | 'multiple';

/**
 * Calendar grid props interface
 */
export interface ICalendarGridProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Currently displayed month */
  currentMonth: Date;

  /** Selected dates */
  selectedDates?: Date[];

  /** Selection type */
  selectionType?: SelectionType;

  /** Minimum selectable date */
  minDate?: Date;

  /** Maximum selectable date */
  maxDate?: Date;

  /** Disabled dates */
  disabledDates?: Date[];

  /** Week start day */
  weekStartDay?: WeekStartDay;

  /** Show week numbers */
  showWeekNumbers?: boolean;

  /** Show outside days */
  showOutsideDays?: boolean;

  /** Component size */
  size?: ComponentSize;

  /** Day click handler */
  onDayClick?: (date: Date, event: React.MouseEvent<HTMLDivElement>) => void;

  /** Month change handler */
  onMonthChange?: (month: Date) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Calendar Grid Component - Molecule for calendar grids
 */
class CalendarGrid extends PureComponent<ICalendarGridProps> {
  /**
   * Get days in month
   */
  private getDaysInMonth = (date: Date): Date[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    const days: Date[] = [];
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  /**
   * Get days outside month (padding)
   */
  private getOutsideDays = (date: Date): Date[] => {
    const { weekStartDay = 0, showOutsideDays = true } = this.props;

    if (!showOutsideDays) return [];

    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const firstDayOfWeek = firstDay.getDay();
    const lastDayOfWeek = lastDay.getDay();

    const outsideDays: Date[] = [];

    // Previous month padding
    const prevMonthPadding = (firstDayOfWeek - weekStartDay + 7) % 7;
    for (let i = prevMonthPadding - 1; i >= 0; i--) {
      outsideDays.push(new Date(year, month, -i));
    }

    // Next month padding
    const nextMonthPadding = (weekStartDay - lastDayOfWeek + 6) % 7;
    for (let i = 1; i <= nextMonthPadding; i++) {
      outsideDays.push(new Date(year, month + 1, i));
    }

    return outsideDays;
  };

  /**
   * Get week days headers
   */
  private getWeekDays = (): string[] => {
    const { weekStartDay = 0 } = this.props;
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Rotate based on week start day
    const rotatedDays = [...weekDays];
    for (let i = 0; i < weekStartDay; i++) {
      rotatedDays.push(rotatedDays.shift()!);
    }

    return rotatedDays;
  };

  /**
   * Check if date is today
   */
  private isToday = (date: Date): boolean => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  };

  /**
   * Check if date is selected
   */
  private isSelected = (date: Date): boolean => {
    const { selectedDates = [] } = this.props;
    return selectedDates.some(selectedDate =>
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  /**
   * Check if date is disabled
   */
  private isDisabled = (date: Date): boolean => {
    const { minDate, maxDate, disabledDates = [] } = this.props;

    // Check min/max dates
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;

    // Check disabled dates
    return disabledDates.some(disabledDate =>
      date.getDate() === disabledDate.getDate() &&
      date.getMonth() === disabledDate.getMonth() &&
      date.getFullYear() === disabledDate.getFullYear()
    );
  };

  /**
   * Check if date is outside current month
   */
  private isOutsideMonth = (date: Date): boolean => {
    const { currentMonth } = this.props;
    return date.getMonth() !== currentMonth.getMonth() ||
      date.getFullYear() !== currentMonth.getFullYear();
  };

  /**
   * Check if date is in range (for range selection)
   */
  private isInRange = (date: Date): boolean => {
    const { selectedDates = [], selectionType } = this.props;

    if (selectionType !== 'range' || selectedDates.length < 2) {
      return false;
    }

    const [start, end] = selectedDates.sort((a, b) => a.getTime() - b.getTime());
    return date >= start && date <= end;
  };

  /**
   * Handle day click
   */
  private handleDayClick = (date: Date, event: React.MouseEvent<HTMLDivElement>) => {
    if (this.isDisabled(date)) return;

    if (this.props.onDayClick) {
      this.props.onDayClick(date, event);
    }
  };

  /**
   * Create calendar grid styles
   */
  private createCalendarGridStyles = (): string => {
    const { theme, size = 'md', className = '' } = this.props;

    const sizeMap = {
      xs: { cellSize: '24px', fontSize: '10px', gap: '2px' },
      sm: { cellSize: '28px', fontSize: '11px', gap: '4px' },
      md: { cellSize: '32px', fontSize: '12px', gap: '6px' },
      lg: { cellSize: '36px', fontSize: '13px', gap: '8px' },
      xl: { cellSize: '40px', fontSize: '14px', gap: '10px' }
    };

    const currentSize = sizeMap[size] || sizeMap.md;

    return css`
      .calendar-grid {
        display: flex;
        flex-direction: column;
        gap: ${theme.spacing.sm};
        
        /* Week header */
        .calendar-week-header {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: ${currentSize.gap};
          margin-bottom: ${theme.spacing.xs};
        }
        
        .calendar-weekday {
          display: flex;
          align-items: center;
          justify-content: center;
          height: ${currentSize.cellSize};
          font-size: ${currentSize.fontSize};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${theme.colors.neutral[600]};
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .calendar-weekday.weekend {
          color: ${theme.colors.neutral[500]};
        }
        
        /* Calendar grid */
        .calendar-days-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: ${currentSize.gap};
        }
        
        /* Week row */
        .calendar-week-row {
          display: contents;
        }
        
        /* Week number */
        .calendar-week-number {
          display: flex;
          align-items: center;
          justify-content: center;
          height: ${currentSize.cellSize};
          font-size: ${currentSize.fontSize};
          font-weight: ${theme.typography.fontWeight.medium};
          color: ${theme.colors.neutral[400]};
          background-color: ${theme.colors.background.secondary};
          border-radius: ${theme.radius.sm};
          margin-right: ${theme.spacing.xs};
        }
        
        /* Navigation */
        .calendar-navigation {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} 0;
          border-bottom: 1px solid ${theme.colors.border.light};
          margin-bottom: ${theme.spacing.md};
        }
        
        .calendar-nav-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: none;
          border: 1px solid ${theme.colors.border.medium};
          border-radius: ${theme.radius.sm};
          color: ${theme.colors.text.primary};
          cursor: pointer;
          transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
          
          &:hover {
            background-color: ${theme.colors.background.secondary};
            border-color: ${theme.colors.border.dark};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
        
        .calendar-nav-label {
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${theme.colors.text.primary};
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          .calendar-weekday {
            font-size: ${theme.typography.fontSize.xs};
          }
          
          .calendar-nav-button {
            width: 28px;
            height: 28px;
          }
          
          .calendar-nav-label {
            font-size: ${theme.typography.fontSize.base};
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      currentMonth,
      showWeekNumbers = false,
      showOutsideDays = true,
      className = '',
      testId
    } = this.props;

    const daysInMonth = this.getDaysInMonth(currentMonth);
    const outsideDays = showOutsideDays ? this.getOutsideDays(currentMonth) : [];
    const weekDays = this.getWeekDays();

    // Combine all days for grid layout
    const allDays = [...outsideDays, ...daysInMonth];

    // Group days into weeks
    const weeks: Date[][] = [];
    for (let i = 0; i < allDays.length; i += 7) {
      weeks.push(allDays.slice(i, i + 7));
    }

    return (
      <div
        className={cx('calendar-grid', this.createCalendarGridStyles(), className)}
        data-testid={testId}
        role="grid"
        aria-label="Calendar"
      >
        {/* Week header */}
        <div className="calendar-week-header" role="rowgroup">
          {weekDays.map((day, index) => (
            <Container variant="default"
              key={index}
              className={cx(
                'calendar-weekday',
                (index === 0 || index === 6) && 'weekend'
              )}
              aria-label={day}
            >
              <Text variant="caption">{day}</Text>
            </Container>
          ))}
        </div>

        {/* Calendar days grid */}
        <div className="calendar-days-grid" role="rowgroup">
          {weeks.map((week, weekIndex) => (
            <React.Fragment key={weekIndex}>
              {showWeekNumbers && (
                <Container variant="default" className="calendar-week-number">
                  <Text variant="caption">{this.getWeekNumber(week[0])}</Text>
                </Container>
              )}

              {week.map((date, dayIndex) => (
                <CalendarDay
                  key={`${weekIndex}-${dayIndex}`}
                  day={date.getDate()}
                  date={date}
                  selected={this.isSelected(date)}
                  isToday={this.isToday(date)}
                  disabled={this.isDisabled(date)}
                  outsideRange={this.isOutsideMonth(date)}
                  inRange={this.isInRange(date)}
                  size={this.props.size}
                  onClick={this.handleDayClick}
                  theme={this.props.theme}
                />
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  /**
   * Get week number for a given date
   */
  private getWeekNumber = (date: Date): number => {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  };
}

/**
 * Forward ref wrapper for CalendarGrid
 */
const CalendarGridWithRef = forwardRef<HTMLDivElement, ICalendarGridProps>(
  (props, ref) => {
    return <CalendarGrid {...props} ref={ref as any} />;
  }
);

CalendarGridWithRef.displayName = 'CalendarGrid';

export default CalendarGridWithRef;
