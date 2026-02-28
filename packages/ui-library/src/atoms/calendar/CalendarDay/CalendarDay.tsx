import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getRadius, getTypography, getTransition } from '../../../utils';

/**
 * Interface for CalendarDay component props
 */
export interface ICalendarDayProps {
  /** The date to display */
  date: Date;
  /** Whether the day is currently selected */
  isSelected?: boolean;
  /** Whether the day is today */
  isToday?: boolean;
  /** Whether the day is disabled */
  isDisabled?: boolean;
  /** Whether the day is in the selected range */
  isInRange?: boolean;
  /** Whether the day is the start of the range */
  isRangeStart?: boolean;
  /** Whether the day is the end of the range */
  isRangeEnd?: boolean;
  /** Whether the day is in a different month */
  isOtherMonth?: boolean;
  /** Theme tokens object */
  theme: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Click handler for day selection */
  onSelect?: (date: Date) => void;
  /** Hover handler */
  onHover?: (date: Date) => void;
  /** Keyboard navigation handler */
  onKeyDown?: (event: React.KeyboardEvent, date: Date) => void;
  /** Custom date formatter */
  dateFormatter?: (date: Date) => string;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for CalendarDay component state
 */
export interface ICalendarDayState {
  isHovered: boolean;
  isFocused: boolean;
}

/**
 * CalendarDay - Individual calendar day cell with date states and accessibility
 * 
 * This atom component represents a single day in a calendar grid. It handles
 * various visual states (selected, today, disabled, range) and provides
 * comprehensive accessibility support.
 */
class CalendarDay extends PureComponent<ICalendarDayProps, ICalendarDayState> {
  constructor(props: ICalendarDayProps) {
    super(props);
    this.state = {
      isHovered: false,
      isFocused: false
    };
  }

  /**
   * Handle click on the day
   */
  private handleClick = (): void => {
    const { date, onSelect, isDisabled } = this.props;
    if (!isDisabled && onSelect) {
      onSelect(date);
    }
  };

  /**
   * Handle keyboard interactions
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    const { date, onKeyDown } = this.props;

    // Handle Enter and Space for selection
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.handleClick();
    }

    // Handle arrow keys for navigation
    if (onKeyDown) {
      onKeyDown(event, date);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { date, onHover } = this.props;
    this.setState({ isHovered: true });

    if (onHover) {
      onHover(date);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Get the CSS classes for the day button
   */
  private getDayClasses = (): string => {
    const {
      isSelected,
      isToday,
      isDisabled,
      isInRange,
      isRangeStart,
      isRangeEnd,
      isOtherMonth,
      className
    } = this.props;
    const { isHovered, isFocused } = this.state;

    const classes = ['calendar-day'];

    if (isSelected) classes.push('calendar-day--selected');
    if (isToday) classes.push('calendar-day--today');
    if (isDisabled) classes.push('calendar-day--disabled');
    if (isInRange) classes.push('calendar-day--in-range');
    if (isRangeStart) classes.push('calendar-day--range-start');
    if (isRangeEnd) classes.push('calendar-day--range-end');
    if (isOtherMonth) classes.push('calendar-day--other-month');
    if (isHovered && !isDisabled) classes.push('calendar-day--hovered');
    if (isFocused) classes.push('calendar-day--focused');
    if (className) classes.push(className);

    return classes.join(' ');
  };

  /**
   * Get the CSS styles for the day button
   */
  private getDayStyles = (): React.CSSProperties => {
    const { theme, isSelected, isToday, isDisabled, isInRange, isRangeStart, isRangeEnd, isOtherMonth } = this.props;
    const { isHovered, isFocused } = this.state;

    const styles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: getSpacing(theme, 'xl') || '2rem',
      height: getSpacing(theme, 'xl') || '2rem',
      borderRadius: getRadius(theme, 'md') || '0.375rem',
      fontSize: getTypography(theme, 'fontSize.sm') || '0.875rem',
      fontWeight: getTypography(theme, 'fontWeight.medium') || '500',
      border: 'none',
      backgroundColor: 'transparent',
      color: getColor(theme, 'text.primary') || '#1a1a1a',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      transition: getTransition(theme, 'fast') || 'all 0.15s ease-in-out',
      outline: 'none',
      position: 'relative',
      margin: getSpacing(theme, 'xs') || '0.25rem'
    };

    // Today state
    if (isToday && !isSelected) {
      styles.backgroundColor = getColor(theme, 'primary.100') || '#e3f2fd';
      styles.color = getColor(theme, 'primary.700') || '#1976d2';
      styles.fontWeight = getTypography(theme, 'fontWeight.semibold') || '600';
    }

    // Selected state
    if (isSelected) {
      styles.backgroundColor = getColor(theme, 'primary.500') || '#2196f3';
      styles.color = getColor(theme, 'neutral.white') || '#ffffff';
      styles.fontWeight = getTypography(theme, 'fontWeight.semibold') || '600';
      styles.boxShadow = `0 0 0 2px ${getColor(theme, 'primary.200') || '#bbdefb'}`;
    }

    // Range states
    if (isInRange && !isSelected) {
      styles.backgroundColor = getColor(theme, 'primary.50') || '#f3f8ff';
      styles.color = getColor(theme, 'text.primary') || '#1a1a1a';
    }

    if (isRangeStart && !isSelected) {
      styles.borderTopLeftRadius = getRadius(theme, 'full') || '9999px';
      styles.borderBottomLeftRadius = getRadius(theme, 'full') || '9999px';
    }

    if (isRangeEnd && !isSelected) {
      styles.borderTopRightRadius = getRadius(theme, 'full') || '9999px';
      styles.borderBottomRightRadius = getRadius(theme, 'full') || '9999px';
    }

    // Disabled state
    if (isDisabled) {
      styles.color = getColor(theme, 'neutral.300') || '#d0d0d0';
      styles.cursor = 'not-allowed';
      styles.opacity = '0.5';
    }

    // Other month state
    if (isOtherMonth) {
      styles.color = getColor(theme, 'neutral.400') || '#a0a0a0';
      styles.opacity = '0.7';
    }

    // Hover state
    if (isHovered && !isDisabled && !isSelected) {
      styles.backgroundColor = getColor(theme, 'neutral.100') || '#f5f5f5';
    }

    // Focus state
    if (isFocused) {
      styles.boxShadow = `0 0 0 2px ${getColor(theme, 'primary.300') || '#90caf9'}`;
    }

    return styles;
  };

  /**
   * Get the accessibility label for the day
   */
  private getAriaLabel = (): string => {
    const { date, ariaLabel, isToday, isSelected, isDisabled } = this.props;

    if (ariaLabel) return ariaLabel;

    const dateOptions: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };

    let label = date.toLocaleDateString('en-US', dateOptions);

    if (isToday) label += ', Today';
    if (isSelected) label += ', Selected';
    if (isDisabled) label += ', Disabled';

    return label;
  };

  /**
   * Get the day number to display
   */
  private getDayNumber = (): string => {
    const { date, dateFormatter } = this.props;

    if (dateFormatter) {
      return dateFormatter(date);
    }

    return date.getDate().toString();
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const { isDisabled, testId } = this.props;

    return (
      <button
        type="button"
        className={this.getDayClasses()}
        style={this.getDayStyles()}
        onClick={this.handleClick}
        onKeyDown={this.handleKeyDown}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={isDisabled}
        aria-label={this.getAriaLabel()}
        aria-pressed={this.props.isSelected}
        aria-disabled={isDisabled}
        role="gridcell"
        tabIndex={isDisabled ? -1 : 0}
        data-testid={testId || 'calendar-day'}
      >
        {this.getDayNumber()}

        {/* Today indicator */}
        {this.props.isToday && !this.props.isSelected && (
          <span
            style={{
              position: 'absolute',
              bottom: '2px',
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              backgroundColor: getColor(this.props.theme, 'primary.500') || '#2196f3'
            }}
            aria-hidden="true"
          />
        )}
      </button>
    );
  }
}

export default CalendarDay;
