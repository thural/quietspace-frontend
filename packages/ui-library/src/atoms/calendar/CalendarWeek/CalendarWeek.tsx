import * as React from { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition } from '../../../utils';
import CalendarDay from '../CalendarDay/CalendarDay';
import type { ICalendarDayProps } from '../CalendarDay/interfaces/ICalendarDay';

/**
 * Interface for CalendarWeek component props
 */
export interface ICalendarWeekProps {
  /** Array of dates for the week */
  dates: Date[];
  /** Theme tokens object */
  theme: ThemeTokens;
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
  /** Whether to show week number */
  showWeekNumber?: boolean;
  /** Week number for this week */
  weekNumber?: number;
  /** Custom week number formatter */
  weekNumberFormatter?: (weekNumber: number) => string;
  /** Whether to show days from other months */
  showOtherMonthDays?: boolean;
  /** Current month for determining other month days */
  currentMonth?: Date;
  /** Custom accessibility labels */
  accessibilityLabels?: {
    weekNumber?: string;
    selected?: string;
    disabled?: string;
    today?: string;
  };
  /** Test ID for testing */
  testId?: string;
  /** Custom day component */
  customDayComponent?: React.ComponentType<ICalendarDayProps>;
}

/**
 * Interface for CalendarWeek component state
 */
export interface ICalendarWeekState {
  focusedDate: Date | null;
  hoveredDate: Date | null;
}

/**
 * CalendarWeek - Week row container
 * 
 * This atom component provides a row container for calendar days,
 * handling week-specific functionality like week numbers and
 * comprehensive accessibility support.
 */
class CalendarWeek extends PureComponent<ICalendarWeekProps, ICalendarWeekState> {
  constructor(props: ICalendarWeekProps) {
    super(props);
    this.state = {
      focusedDate: null,
      hoveredDate: null
    };
  }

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
    if (!currentMonth) return false;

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
   * Get the CSS classes for the week
   */
  private getWeekClasses = (): string => {
    const { className } = this.props;
    const classes = ['calendar-week'];

    if (className) classes.push(className);

    return classes.join(' ');
  };

  /**
   * Get the CSS styles for the week
   */
  private getWeekStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem',
      alignItems: 'center',
      padding: theme ? getSpacing(theme, 'xs') : '0.25rem',
      minHeight: theme ? getSpacing(theme, 'lg') : '1.5rem'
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
      opacity: '0.7',
      gridColumn: '1',
      gridRow: '1'
    };
  };

  /**
   * Get the CSS styles for week days container
   */
  private getWeekDaysStyles = (): React.CSSProperties => {
    const { showWeekNumber } = this.props;

    return {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: this.props.theme ? getSpacing(this.props.theme, 'xs') : '0.25rem',
      gridColumn: showWeekNumber ? '2 / -1' : '1 / -1',
      gridRow: '1'
    };
  };

  /**
   * Render week number
   */
  private renderWeekNumber = (): ReactNode => {
    const { showWeekNumber, weekNumber, weekNumberFormatter, accessibilityLabels } = this.props;

    if (!showWeekNumber || weekNumber === undefined) return null;

    const formattedWeekNumber = weekNumberFormatter ? weekNumberFormatter(weekNumber) : weekNumber.toString();

    return (
      <div
        style={this.getWeekNumberStyles()}
        aria-label={accessibilityLabels?.weekNumber ? `${accessibilityLabels.weekNumber} ${formattedWeekNumber}` : `Week ${formattedWeekNumber}`}
        role="cell"
      >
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
        theme={this.props.theme}
        onSelect={this.handleDaySelect}
        onHover={this.handleDayHover}
        onKeyDown={this.handleDayKeyDown}
        ariaLabel={accessibilityLabels?.selected && this.isSelected(date) ? accessibilityLabels.selected : undefined}
      />
    );
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const { dates, testId } = this.props;

    return (
      <div
        className={this.getWeekClasses()}
        style={this.getWeekStyles()}
        role="row"
        aria-label={`Week with ${dates.length} days`}
        data-testid={testId || 'calendar-week'}
      >
        {this.renderWeekNumber()}
        <div style={this.getWeekDaysStyles()}>
          {dates.map((date, index) => this.renderDay(date, index))}
        </div>
      </div>
    );
  }
}

export default CalendarWeek;
