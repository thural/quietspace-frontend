import * as React from { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getShadow } from '../../../utils';

/**
 * Interface for CalendarHeader component props
 */
export interface ICalendarHeaderProps {
  /** The current month being displayed */
  currentMonth: Date;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Click handler for previous month */
  onPreviousMonth?: () => void;
  /** Click handler for next month */
  onNextMonth?: () => void;
  /** Click handler for month selection */
  onMonthSelect?: () => void;
  /** Click handler for year selection */
  onYearSelect?: () => void;
  /** Whether to show navigation buttons */
  showNavigation?: boolean;
  /** Whether to show month/year selector */
  showSelectors?: boolean;
  /** Custom month formatter */
  monthFormatter?: (date: Date) => string;
  /** Custom year formatter */
  yearFormatter?: (date: Date) => string;
  /** Previous button label */
  previousLabel?: string;
  /** Next button label */
  nextLabel?: string;
  /** Whether navigation is disabled */
  navigationDisabled?: boolean;
  /** Minimum date that can be navigated to */
  minDate?: Date;
  /** Maximum date that can be navigated to */
  maxDate?: Date;
  /** Accessibility label for the header */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom navigation icons */
  customIcons?: {
    previous?: ReactNode;
    next?: ReactNode;
  };
}

/**
 * Interface for CalendarHeader component state
 */
export interface ICalendarHeaderState {
  isHovered: {
    previous: boolean;
    next: boolean;
    month: boolean;
    year: boolean;
  };
  isFocused: {
    previous: boolean;
    next: boolean;
    month: boolean;
    year: boolean;
  };
}

/**
 * CalendarHeader - Month/year navigation with prev/next buttons
 * 
 * This atom component provides navigation controls for a calendar,
 * including month/year display and navigation buttons with comprehensive
 * accessibility support.
 */
class CalendarHeader extends PureComponent<ICalendarHeaderProps, ICalendarHeaderState> {
  constructor(props: ICalendarHeaderProps) {
    super(props);
    this.state = {
      isHovered: {
        previous: false,
        next: false,
        month: false,
        year: false
      },
      isFocused: {
        previous: false,
        next: false,
        month: false,
        year: false
      }
    };
  }

  /**
   * Check if previous month navigation should be disabled
   */
  private isPreviousDisabled = (): boolean => {
    const { minDate, currentMonth } = this.props;
    if (!minDate) return false;

    const firstDayOfCurrentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const firstDayOfMinDate = new Date(minDate.getFullYear(), minDate.getMonth(), 1);

    return firstDayOfCurrentMonth <= firstDayOfMinDate;
  };

  /**
   * Check if next month navigation should be disabled
   */
  private isNextDisabled = (): boolean => {
    const { maxDate, currentMonth } = this.props;
    if (!maxDate) return false;

    const lastDayOfCurrentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
    const lastDayOfMaxDate = new Date(maxDate.getFullYear(), maxDate.getMonth() + 1, 0);

    return lastDayOfCurrentMonth >= lastDayOfMaxDate;
  };

  /**
   * Handle previous month click
   */
  private handlePreviousMonth = (): void => {
    const { onPreviousMonth, navigationDisabled } = this.props;
    if (!navigationDisabled && onPreviousMonth && !this.isPreviousDisabled()) {
      onPreviousMonth();
    }
  };

  /**
   * Handle next month click
   */
  private handleNextMonth = (): void => {
    const { onNextMonth, navigationDisabled } = this.props;
    if (!navigationDisabled && onNextMonth && !this.isNextDisabled()) {
      onNextMonth();
    }
  };

  /**
   * Handle month click
   */
  private handleMonthClick = (): void => {
    const { onMonthSelect } = this.props;
    if (onMonthSelect) {
      onMonthSelect();
    }
  };

  /**
   * Handle year click
   */
  private handleYearClick = (): void => {
    const { onYearSelect } = this.props;
    if (onYearSelect) {
      onYearSelect();
    }
  };

  /**
   * Handle mouse enter for navigation elements
   */
  private handleMouseEnter = (element: keyof ICalendarHeaderState['isHovered']) => (): void => {
    this.setState(prevState => ({
      isHovered: {
        ...prevState.isHovered,
        [element]: true
      }
    }));
  };

  /**
   * Handle mouse leave for navigation elements
   */
  private handleMouseLeave = (element: keyof ICalendarHeaderState['isHovered']) => (): void => {
    this.setState(prevState => ({
      isHovered: {
        ...prevState.isHovered,
        [element]: false
      }
    }));
  };

  /**
   * Handle focus for navigation elements
   */
  private handleFocus = (element: keyof ICalendarHeaderState['isFocused']) => (): void => {
    this.setState(prevState => ({
      isFocused: {
        ...prevState.isFocused,
        [element]: true
      }
    }));
  };

  /**
   * Handle blur for navigation elements
   */
  private handleBlur = (element: keyof ICalendarHeaderState['isFocused']) => (): void => {
    this.setState(prevState => ({
      isFocused: {
        ...prevState.isFocused,
        [element]: false
      }
    }));
  };

  /**
   * Get the CSS classes for the header
   */
  private getHeaderClasses = (): string => {
    const { className } = this.props;
    const classes = ['calendar-header'];

    if (className) classes.push(className);

    return classes.join(' ');
  };

  /**
   * Get the CSS styles for the header
   */
  private getHeaderStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: theme ? getSpacing(theme, 'md') : '1rem',
      backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
      borderBottom: `1px solid ${theme ? getColor(theme, 'neutral.200') : '#e0e0e0'}`,
      borderRadius: theme ? getRadius(theme, 'lg') : '0.5rem',
      marginBottom: theme ? getSpacing(theme, 'sm') : '0.5rem'
    };
  };

  /**
   * Get the CSS styles for the navigation section
   */
  private getNavigationStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'flex',
      alignItems: 'center',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem'
    };
  };

  /**
   * Get the CSS styles for navigation buttons
   */
  private getButtonStyles = (isDisabled: boolean, isHovered: boolean, isFocused: boolean): React.CSSProperties => {
    const { theme } = this.props;

    const styles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: theme ? getSpacing(theme, 'lg') : '1.5rem',
      height: theme ? getSpacing(theme, 'lg') : '1.5rem',
      borderRadius: theme ? getRadius(theme, 'md') : '0.375rem',
      border: 'none',
      backgroundColor: 'transparent',
      color: theme ? getColor(theme, 'text.secondary') : '#666666',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none'
    };

    if (isDisabled) {
      styles.color = theme ? getColor(theme, 'neutral.300') : '#d0d0d0';
      styles.cursor = 'not-allowed';
      styles.opacity = '0.5';
    } else if (isHovered) {
      styles.backgroundColor = theme ? getColor(theme, 'neutral.100') : '#f5f5f5';
      styles.color = theme ? getColor(theme, 'text.primary') : '#1a1a1a';
    } else if (isFocused) {
      styles.backgroundColor = theme ? getColor(theme, 'primary.50') : '#f3f8ff';
      styles.color = theme ? getColor(theme, 'primary.600') : '#1976d2';
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    }

    return styles;
  };

  /**
   * Get the CSS styles for the title section
   */
  private getTitleStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'flex',
      alignItems: 'center',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem',
      fontSize: theme ? getTypography(theme, 'fontSize.lg') : '1.125rem',
      fontWeight: theme ? getTypography(theme, 'fontWeight.semibold') : '600',
      color: theme ? getColor(theme, 'text.primary') : '#1a1a1a'
    };
  };

  /**
   * Get the CSS styles for month/year selectors
   */
  private getSelectorStyles = (isHovered: boolean, isFocused: boolean): React.CSSProperties => {
    const { theme } = this.props;

    const styles: React.CSSProperties = {
      padding: theme ? getSpacing(theme, 'xs') : '0.25rem',
      borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
      border: 'none',
      backgroundColor: 'transparent',
      color: theme ? getColor(theme, 'text.primary') : '#1a1a1a',
      cursor: 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none',
      fontSize: 'inherit',
      fontWeight: 'inherit'
    };

    if (isHovered) {
      styles.backgroundColor = theme ? getColor(theme, 'neutral.100') : '#f5f5f5';
    } else if (isFocused) {
      styles.backgroundColor = theme ? getColor(theme, 'primary.50') : '#f3f8ff';
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    }

    return styles;
  };

  /**
   * Get the formatted month name
   */
  private getFormattedMonth = (): string => {
    const { currentMonth, monthFormatter } = this.props;

    if (monthFormatter) {
      return monthFormatter(currentMonth);
    }

    return currentMonth.toLocaleDateString('en-US', { month: 'long' });
  };

  /**
   * Get the formatted year
   */
  private getFormattedYear = (): string => {
    const { currentMonth, yearFormatter } = this.props;

    if (yearFormatter) {
      return yearFormatter(currentMonth);
    }

    return currentMonth.getFullYear().toString();
  };

  /**
   * Get the accessibility label for the header
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, currentMonth } = this.props;

    if (ariaLabel) return ariaLabel;

    const month = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    return `Calendar for ${month}`;
  };

  /**
   * Render navigation buttons
   */
  private renderNavigation = (): ReactNode => {
    const { showNavigation, customIcons, previousLabel, nextLabel } = this.props;
    const { isHovered, isFocused } = this.state;

    if (!showNavigation) return null;

    const isPreviousDisabled = this.isPreviousDisabled();
    const isNextDisabled = this.isNextDisabled();

    return (
      <div style={this.getNavigationStyles()}>
        <button
          type="button"
          style={this.getButtonStyles(isPreviousDisabled, isHovered.previous, isFocused.previous)}
          onClick={this.handlePreviousMonth}
          onMouseEnter={this.handleMouseEnter('previous')}
          onMouseLeave={this.handleMouseLeave('previous')}
          onFocus={this.handleFocus('previous')}
          onBlur={this.handleBlur('previous')}
          disabled={isPreviousDisabled}
          aria-label={previousLabel || 'Previous month'}
          title={previousLabel || 'Previous month'}
        >
          {customIcons?.previous || (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          )}
        </button>

        <button
          type="button"
          style={this.getButtonStyles(isNextDisabled, isHovered.next, isFocused.next)}
          onClick={this.handleNextMonth}
          onMouseEnter={this.handleMouseEnter('next')}
          onMouseLeave={this.handleMouseLeave('next')}
          onFocus={this.handleFocus('next')}
          onBlur={this.handleBlur('next')}
          disabled={isNextDisabled}
          aria-label={nextLabel || 'Next month'}
          title={nextLabel || 'Next month'}
        >
          {customIcons?.next || (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          )}
        </button>
      </div>
    );
  };

  /**
   * Render the title section
   */
  private renderTitle = (): ReactNode => {
    const { showSelectors } = this.props;
    const { isHovered, isFocused } = this.state;

    const month = this.getFormattedMonth();
    const year = this.getFormattedYear();

    if (showSelectors) {
      return (
        <div style={this.getTitleStyles()}>
          <button
            type="button"
            style={this.getSelectorStyles(isHovered.month, isFocused.month)}
            onClick={this.handleMonthClick}
            onMouseEnter={this.handleMouseEnter('month')}
            onMouseLeave={this.handleMouseLeave('month')}
            onFocus={this.handleFocus('month')}
            onBlur={this.handleBlur('month')}
            aria-label={`Select month: ${month}`}
          >
            {month}
          </button>
          <button
            type="button"
            style={this.getSelectorStyles(isHovered.year, isFocused.year)}
            onClick={this.handleYearClick}
            onMouseEnter={this.handleMouseEnter('year')}
            onMouseLeave={this.handleMouseLeave('year')}
            onFocus={this.handleFocus('year')}
            onBlur={this.handleBlur('year')}
            aria-label={`Select year: ${year}`}
          >
            {year}
          </button>
        </div>
      );
    }

    return (
      <div style={this.getTitleStyles()}>
        {month} {year}
      </div>
    );
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const { testId } = this.props;

    return (
      <header
        className={this.getHeaderClasses()}
        style={this.getHeaderStyles()}
        aria-label={this.getAriaLabel()}
        data-testid={testId || 'calendar-header'}
      >
        {this.renderNavigation()}
        {this.renderTitle()}
        <div style={{ width: this.props.theme ? getSpacing(this.props.theme, 'lg') : '1.5rem' }} />
      </header>
    );
  }
}

export default CalendarHeader;
