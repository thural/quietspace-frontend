import * as React from { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition } from '../../../utils';
import CalendarDay from '../CalendarDay';
import type { ICalendarDayProps } from '../CalendarDay/interfaces/ICalendarDay';

/**
 * Interface for CalendarGrid component props
 */
export interface ICalendarGridProps {
  /** The current month being displayed */
  currentMonth: Date;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Click handler for day selection */
  onDaySelect?: (date: Date) => void;
  /** Hover handler for day hover */
  onDayHover?: (date: Date) => void;
  /** Keyboard navigation handler */
  onDayKeyDown?: (event: React.KeyboardEvent, date: Date) => void;
  /** Array of selected dates */
  selectedDates?: Date[];
  /** Start date for range selection */
  rangeStart?: Date;
  /** End date for range selection */
  rangeEnd?: Date;
  /** Minimum date that can be selected */
  minDate?: Date;
  /** Maximum date that can be selected */
  maxDate?: Date;
  /** Array of disabled dates */
  disabledDates?: Date[];
  /** Array of highlighted dates */
  highlightedDates?: Date[];
  /** Whether to show week numbers */
  showWeekNumbers?: boolean;
  /** Whether to show days from other months */
  showOtherMonthDays?: boolean;
  /** First day of the week (0 = Sunday, 1 = Monday, etc.) */
  firstDayOfWeek?: number;
  /** Custom day formatter */
  dayFormatter?: (date: Date) => string;
  /** Custom week number formatter */
  weekNumberFormatter?: (weekNumber: number) => string;
  /** Custom accessibility labels */
  accessibilityLabels?: {
    previousMonth?: string;
    nextMonth?: string;
    today?: string;
    selected?: string;
    disabled?: string;
    weekNumber?: string;
  };
  /** Test ID for testing */
  testId?: string;
  /** Custom day component */
  customDayComponent?: React.ComponentType<ICalendarDayProps>;
}

/**
 * Interface for CalendarGrid component state
 */
export interface ICalendarGridState {
  focusedDate: Date | null;
  hoveredDate: Date | null;
}

/**
 * CalendarGrid - Month grid layout container
 * 
 * This atom component provides a grid layout for calendar days,
 * handling week generation, day positioning, and comprehensive
 * accessibility support.
 */
class CalendarGrid extends PureComponent<ICalendarGridProps, ICalendarGridState> {
  constructor(props: ICalendarGridProps) {
    super(props);
    this.state = {
      focusedDate: null,
      hoveredDate: null
    };
  }

  /**
   * Get the first day of the month
   */
  private getFirstDayOfMonth = (date: Date): Date => {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  };

  /**
   * Get the last day of the month
   */
  private getLastDayOfMonth = (date: Date): Date => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0);
  };

  /**
   * Get the start of the week for a given date
   */
  private getStartOfWeek = (date: Date, firstDayOfWeek: number): Date => {
    const day = date.getDay();
    const diff = (day - firstDayOfWeek + 7) % 7;
    return new Date(date.getTime() - diff * 24 * 60 * 60 * 1000);
  };

  /**
   * Get the end of the week for a given date
   */
  private getEndOfWeek = (date: Date, firstDayOfWeek: number): Date => {
    const startOfWeek = this.getStartOfWeek(date, firstDayOfWeek);
    return new Date(startOfWeek.getTime() + 6 * 24 * 60 * 60 * 1000);
  };

  /**
   * Generate all weeks for the current month
   */
  private generateWeeks = (): Date[][] => {
    const { currentMonth, firstDayOfWeek = 0, showOtherMonthDays = true } = this.props;
    const weeks: Date[][] = [];

    const firstDay = this.getFirstDayOfMonth(currentMonth);
    const lastDay = this.getLastDayOfMonth(currentMonth);

    const startOfGrid = this.getStartOfWeek(firstDay, firstDayOfWeek);
    const endOfGrid = this.getEndOfWeek(lastDay, firstDayOfWeek);

    let currentDate = new Date(startOfGrid);

    while (currentDate <= endOfGrid) {
      const week: Date[] = [];

      for (let i = 0; i < 7; i++) {
        week.push(new Date(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
      }

      weeks.push(week);
    }

    return weeks;
  };

  /**
   * Get week number for a given date
   */
  private getWeekNumber = (date: Date): number => {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  };

  /**
   * Check if a date is today
   */
  private isToday = (date: Date): boolean => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  /**
   * Check if a date is in another month
   */
  private isOtherMonth = (date: Date): boolean => {
    const { currentMonth } = this.props;
    return date.getMonth() !== currentMonth.getMonth() || date.getFullYear() !== currentMonth.getFullYear();
  };

  /**
   * Check if a date is selected
   */
  private isSelected = (date: Date): boolean => {
    const { selectedDates = [], rangeStart, rangeEnd } = this.props;

    if (selectedDates.length > 0) {
      return selectedDates.some(selectedDate => selectedDate.toDateString() === date.toDateString());
    }

    if (rangeStart && rangeEnd) {
      return date >= rangeStart && date <= rangeEnd;
    }

    if (rangeStart) {
      return rangeStart.toDateString() === date.toDateString();
    }

    return false;
  };

  /**
   * Check if a date is the start of a range
   */
  private isRangeStart = (date: Date): boolean => {
    const { rangeStart } = this.props;
    return rangeStart ? rangeStart.toDateString() === date.toDateString() : false;
  };

  /**
   * Check if a date is the end of a range
   */
  private isRangeEnd = (date: Date): boolean => {
    const { rangeEnd } = this.props;
    return rangeEnd ? rangeEnd.toDateString() === date.toDateString() : false;
  };

  /**
   * Check if a date is in a range
   */
  private isInRange = (date: Date): boolean => {
    const { rangeStart, rangeEnd } = this.props;
    if (!rangeStart || !rangeEnd) return false;
    return date > rangeStart && date < rangeEnd;
  };

  /**
   * Check if a date is disabled
   */
  private isDisabled = (date: Date): boolean => {
    const { minDate, maxDate, disabledDates = [] } = this.props;

    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;

    return disabledDates.some(disabledDate => disabledDate.toDateString() === date.toDateString());
  };

  /**
   * Check if a date is highlighted
   */
  private isHighlighted = (date: Date): boolean => {
    const { highlightedDates = [] } = this.props;
    return highlightedDates.some(highlightedDate => highlightedDate.toDateString() === date.toDateString());
  };

  /**
   * Handle day selection
   */
  private handleDaySelect = (date: Date): void => {
    const { onDaySelect } = this.props;
    if (onDaySelect && !this.isDisabled(date)) {
      onDaySelect(date);
    }
  };

  /**
   * Handle day hover
   */
  private handleDayHover = (date: Date): void => {
    const { onDayHover } = this.props;
    this.setState({ hoveredDate: date });
    if (onDayHover) {
      onDayHover(date);
    }
  };

  /**
   * Handle day keyboard navigation
   */
  private handleDayKeyDown = (event: React.KeyboardEvent, date: Date): void => {
    const { onDayKeyDown } = this.props;
    this.setState({ focusedDate: date });
    if (onDayKeyDown) {
      onDayKeyDown(event, date);
    }
  };

  /**
   * Get the CSS classes for the grid
   */
  private getGridClasses = (): string => {
    const { className } = this.props;
    const classes = ['calendar-grid'];

    if (className) classes.push(className);

    return classes.join(' ');
  };

  /**
   * Get the CSS styles for the grid
   */
  private getGridStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem',
      padding: theme ? getSpacing(theme, 'sm') : '0.5rem',
      backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
      borderRadius: theme ? getRadius(theme, 'md') : '0.375rem'
    };
  };

  /**
   * Get the CSS styles for weekday headers
   */
  private getWeekdayStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      textAlign: 'center',
      fontSize: theme ? getTypography(theme, 'fontSize.xs') : '0.75rem',
      fontWeight: theme ? getTypography(theme, 'fontWeight.semibold') : '600',
      color: theme ? getColor(theme, 'text.secondary') : '#666666',
      padding: theme ? getSpacing(theme, 'xs') : '0.25rem',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    };
  };

  /**
   * Get the CSS styles for week number
   */
  private getWeekNumberStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: theme ? getTypography(theme, 'fontSize.xs') : '0.75rem',
      fontWeight: theme ? getTypography(theme, 'fontWeight.medium') : '500',
      color: theme ? getColor(theme, 'text.tertiary') : '#999999',
      padding: theme ? getSpacing(theme, 'xs') : '0.25rem',
      opacity: '0.7'
    };
  };

  /**
   * Get weekday names
   */
  private getWeekdayNames = (): string[] => {
    const { firstDayOfWeek = 0 } = this.props;
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Adjust based on first day of week
    for (let i = 0; i < firstDayOfWeek; i++) {
      weekdays.push(weekdays.shift()!);
    }

    return weekdays;
  };

  /**
   * Render weekday headers
   */
  private renderWeekdayHeaders = (): ReactNode => {
    const weekdayNames = this.getWeekdayNames();

    return weekdayNames.map((weekday, index) => (
      <div
        key={`weekday-${index}`}
        style={this.getWeekdayStyles()}
        role="columnheader"
        aria-label={weekday}
      >
        {weekday}
      </div>
    ));
  };

  /**
   * Render week number
   */
  private renderWeekNumber = (week: Date[]): ReactNode => {
    const { showWeekNumbers, weekNumberFormatter } = this.props;

    if (!showWeekNumbers) return null;

    const weekNumber = this.getWeekNumber(week[0]);
    const formattedWeekNumber = weekNumberFormatter ? weekNumberFormatter(weekNumber) : weekNumber.toString();

    return (
      <div style={this.getWeekNumberStyles()}>
        {formattedWeekNumber}
      </div>
    );
  };

  /**
   * Render a single day
   */
  private renderDay = (date: Date, index: number): ReactNode => {
    const { showOtherMonthDays = true, customDayComponent, accessibilityLabels } = this.props;

    const isOtherMonth = this.isOtherMonth(date);

    // Skip other month days if not showing them
    if (isOtherMonth && !showOtherMonthDays) {
      return <div key={`day-${index}`} style={{ visibility: 'hidden' }} />;
    }

    const DayComponent = customDayComponent || CalendarDay;

    return (
      <DayComponent
        key={`day-${index}`}
        date={date}
        isSelected={this.isSelected(date)}
        isToday={this.isToday(date)}
        isDisabled={this.isDisabled(date)}
        isInRange={this.isInRange(date)}
        isRangeStart={this.isRangeStart(date)}
        isRangeEnd={this.isRangeEnd(date)}
        isOtherMonth={isOtherMonth}
        theme={this.props.theme || undefined}
        onSelect={this.handleDaySelect}
        onHover={this.handleDayHover}
        onKeyDown={this.handleDayKeyDown}
        ariaLabel={accessibilityLabels?.selected && this.isSelected(date) ? accessibilityLabels.selected : undefined}
      />
    );
  };

  /**
   * Render a week
   */
  private renderWeek = (week: Date[], weekIndex: number): ReactNode => {
    const { showWeekNumbers } = this.props;

    return (
      <React.Fragment key={`week-${weekIndex}`}>
        {showWeekNumbers && this.renderWeekNumber(week)}
        {week.map((date, dayIndex) => this.renderDay(date, dayIndex))}
      </React.Fragment>
    );
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const { testId } = this.props;
    const weeks = this.generateWeeks();

    return (
      <div
        className={this.getGridClasses()}
        style={this.getGridStyles()}
        role="grid"
        aria-label="Calendar grid"
        data-testid={testId || 'calendar-grid'}
      >
        {/* Weekday headers */}
        {this.renderWeekdayHeaders()}

        {/* Calendar weeks */}
        {weeks.map((week, index) => this.renderWeek(week, index))}
      </div>
    );
  }
}

export default CalendarGrid;
