import { css } from '@emotion/css';
import type { ReactNode } from 'react';
import * as React from 'react';
import type { ICalendarDate, ICalendarEvent, ICalendarProps, ICalendarState } from './interfaces/ICalendar';
import {
  createCalendarAnimations,
  createCalendarStyles,
  createResponsiveStyles
} from './styles/Calendar.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';

/**
 * Calendar Component
 * 
 * Enterprise-grade calendar component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Calendar extends React.PureComponent<ICalendarProps, ICalendarState> {
  static defaultProps: Partial<ICalendarProps> = {
    variant: 'default',
    size: 'md',
    mode: 'month',
    selection: 'single',
    bordered: false,
    disabled: false,
    loading: false,
    loadingMessage: 'Loading calendar...',
    showWeekNumbers: false,
    showToday: true,
    showNavigation: true,
    showHeader: true,
    showFooter: false,
    ariaLive: 'polite'
  };

  constructor(props: ICalendarProps) {
    super(props);

    this.state = {
      isMounted: false,
      currentDate: props.currentDate || props.defaultDate || new Date(),
      selectedDate: props.selectedDate || props.defaultSelectedDate || null,
      mode: props.mode || 'month',
      loading: false
    };
  }

  /**
   * Component did mount - set up calendar
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ICalendarProps): void {
    const { currentDate, selectedDate, mode } = this.props;
    const { currentDate: stateCurrentDate, selectedDate: stateSelectedDate, mode: stateMode } = this.state;

    if (prevProps.currentDate !== currentDate) {
      this.setState({ currentDate: currentDate || new Date() });
    }

    if (prevProps.selectedDate !== selectedDate) {
      this.setState({ selectedDate: selectedDate || null });
    }

    if (prevProps.mode !== mode) {
      this.setState({ mode: mode || 'month' });
    }
  }

  /**
   * Component will unmount - clean up calendar
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Navigate to previous month/year
   */
  private navigatePrevious = (): void => {
    const { disabled, onPanelChange } = this.props;
    const { currentDate, mode } = this.state;

    if (disabled) return;

    let newDate: Date;
    switch (mode) {
      case 'month':
        newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
        break;
      case 'year':
        newDate = new Date(currentDate.getFullYear() - 1, 0, 1);
        break;
      case 'decade':
        newDate = new Date(currentDate.getFullYear() - 10, 0, 1);
        break;
      default:
        return;
    }

    this.setState({ currentDate: newDate });
    onPanelChange?.(newDate, mode);
  };

  /**
   * Navigate to next month/year
   */
  private navigateNext = (): void => {
    const { disabled, onPanelChange } = this.props;
    const { currentDate, mode } = this.state;

    if (disabled) return;

    let newDate: Date;
    switch (mode) {
      case 'month':
        newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
        break;
      case 'year':
        newDate = new Date(currentDate.getFullYear() + 1, 0, 1);
        break;
      case 'decade':
        newDate = new Date(currentDate.getFullYear() + 10, 0, 1);
        break;
      default:
        return;
    }

    this.setState({ currentDate: newDate });
    onPanelChange?.(newDate, mode);
  };

  /**
   * Go to today
   */
  private goToToday = (): void => {
    const { disabled, onPanelChange } = this.props;
    const { mode } = this.state;

    if (disabled) return;

    const today = new Date();
    this.setState({ currentDate: today });
    onPanelChange?.(today, mode);
  };

  /**
   * Handle date click
   */
  private handleDateClick = (date: Date): void => {
    const { disabled, selection, onSelect, onDeselect, onDateChange } = this.props;
    const { selectedDate } = this.state;

    if (disabled) return;

    let newSelectedDate: Date | Date[] | [Date, Date] | null = date;

    switch (selection) {
      case 'single':
        newSelectedDate = date;
        onSelect?.(date);
        break;
      case 'multiple':
        const currentArray = Array.isArray(selectedDate) ? selectedDate : [];
        const existingIndex = currentArray.findIndex(d => this.isSameDay(d, date));

        if (existingIndex >= 0) {
          const newArray = [...currentArray];
          newArray.splice(existingIndex, 1);
          newSelectedDate = newArray;
          onDeselect?.(date);
        } else {
          newSelectedDate = [...currentArray, date];
          onSelect?.(date);
        }
        break;
      case 'range':
        if (Array.isArray(selectedDate) && selectedDate.length === 2) {
          newSelectedDate = [date];
          onSelect?.(date);
        } else if (Array.isArray(selectedDate) && selectedDate.length === 1) {
          const start = selectedDate[0];
          if (date < start) {
            newSelectedDate = [date, start];
          } else {
            newSelectedDate = [start, date];
          }
          onSelect?.(date);
        } else {
          newSelectedDate = [date];
          onSelect?.(date);
        }
        break;
    }

    this.setState({ selectedDate: newSelectedDate });
    onDateChange?.(newSelectedDate);
  };

  /**
   * Handle event click
   */
  private handleEventClick = (event: ICalendarEvent): void => {
    const { disabled, onEventClick } = this.props;

    if (disabled || event.disabled) return;

    event.onClick?.(event);
    onEventClick?.(event);
  };

  /**
   * Check if two dates are the same day
   */
  private isSameDay = (date1: Date, date2: Date): boolean => {
    return date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate();
  };

  /**
   * Check if date is today
   */
  private isToday = (date: Date): boolean => {
    const today = new Date();
    return this.isSameDay(date, today);
  };

  /**
   * Check if date is weekend
   */
  private isWeekend = (date: Date): boolean => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  /**
   * Check if date is disabled
   */
  private isDisabled = (date: Date): boolean => {
    const { disabledDates, minDate, maxDate } = this.props;

    if (disabledDates && disabledDates.some(d => this.isSameDay(d, date))) {
      return true;
    }

    if (minDate && date < minDate) {
      return true;
    }

    if (maxDate && date > maxDate) {
      return true;
    }

    return false;
  };

  /**
   * Check if date is selected
   */
  private isSelected = (date: Date): boolean => {
    const { selectedDate } = this.state;

    if (!selectedDate) return false;

    if (selectedDate instanceof Date) {
      return this.isSameDay(selectedDate, date);
    }

    if (Array.isArray(selectedDate)) {
      return selectedDate.some(d => this.isSameDay(d, date));
    }

    return false;
  };

  /**
   * Check if date is in range
   */
  private isInRange = (date: Date): boolean => {
    const { selectedDate } = this.state;

    if (!Array.isArray(selectedDate) || selectedDate.length !== 2) {
      return false;
    }

    const [start, end] = selectedDate;
    return date > start && date < end;
  };

  /**
   * Check if date is range start
   */
  private isRangeStart = (date: Date): boolean => {
    const { selectedDate } = this.state;

    if (!Array.isArray(selectedDate) || selectedDate.length !== 2) {
      return false;
    }

    return this.isSameDay(selectedDate[0], date);
  };

  /**
   * Check if date is range end
   */
  private isRangeEnd = (date: Date): boolean => {
    const { selectedDate } = this.state;

    if (!Array.isArray(selectedDate) || selectedDate.length !== 2) {
      return false;
    }

    return this.isSameDay(selectedDate[1], date);
  };

  /**
   * Get events for date
   */
  private getEventsForDate = (date: Date): ICalendarEvent[] => {
    const { events } = this.props;

    if (!events) return [];

    return events.filter(event => this.isSameDay(event.date, date));
  };

  /**
   * Generate calendar days
   */
  private generateCalendarDays = (): ICalendarDate[] => {
    const { currentDate } = this.state;
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days: ICalendarDate[] = [];

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      days.push({
        date,
        isToday: this.isToday(date),
        isSelected: this.isSelected(date),
        isDisabled: this.isDisabled(date),
        isInRange: this.isInRange(date),
        isRangeStart: this.isRangeStart(date),
        isRangeEnd: this.isRangeEnd(date),
        isWeekend: this.isWeekend(date),
        isOtherMonth: date.getMonth() !== month
      });
    }

    return days;
  };

  /**
   * Generate calendar years
   */
  private generateCalendarYears = (): Date[] => {
    const { currentDate } = this.state;
    const year = currentDate.getFullYear();
    const startYear = Math.floor(year / 10) * 10 - 1;

    const years: Date[] = [];

    for (let i = 0; i < 12; i++) {
      years.push(new Date(startYear + i, 0, 1));
    }

    return years;
  };

  /**
   * Generate calendar decades
   */
  private generateCalendarDecades = (): Date[] => {
    const { currentDate } = this.state;
    const year = currentDate.getFullYear();
    const startDecade = Math.floor(year / 100) * 100 - 10;

    const decades: Date[] = [];

    for (let i = 0; i < 12; i++) {
      decades.push(new Date(startDecade + i * 10, 0, 1));
    }

    return decades;
  };

  /**
   * Render date
   */
  private renderDate = (dateInfo: ICalendarDate): ReactNode => {
    const { dateRender, events, theme } = this.props;
    const dateEvents = this.getEventsForDate(dateInfo.date);

    if (dateRender) {
      return dateRender(dateInfo);
    }

    return (
      <Container variant="default"
        className={`calendar-day ${dateInfo.className || ''} ${dateInfo.isSelected ? 'selected' : ''} ${dateInfo.isToday ? 'today' : ''} ${dateInfo.isDisabled ? 'disabled' : ''} ${dateInfo.isWeekend ? 'weekend' : ''} ${dateInfo.isOtherMonth ? 'other-month' : ''} ${dateInfo.isInRange ? 'in-range' : ''} ${dateInfo.isRangeStart ? 'range-start' : ''} ${dateInfo.isRangeEnd ? 'range-end' : ''}`}
        onClick={() => !dateInfo.isDisabled && this.handleDateClick(dateInfo.date)}
      >
        <Container variant="default" className="calendar-day-number">
          <Text variant="body1">{dateInfo.date.getDate()}</Text>
        </Container>

        {dateInfo.content && (
          <Container variant="default" className="calendar-day-content">
            {dateInfo.content}
          </Container>
        )}

        {dateEvents.length > 0 && (
          <Container variant="default" className="calendar-events">
            {dateEvents.slice(0, 3).map((event, index) => (
              <Button
                key={event.id}
                variant="ghost"
                size="xs"
                theme={theme}
                className="calendar-event"
                style={{ backgroundColor: event.color }}
                onClick={(e) => {
                  e.stopPropagation();
                  this.handleEventClick(event);
                }}
              />
            ))}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render header
   */
  private renderHeader = (): ReactNode => {
    const { headerRender, showNavigation, theme } = this.props;
    const { currentDate, mode } = this.state;

    if (headerRender) {
      return headerRender(currentDate, mode);
    }

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];

    let title = '';
    switch (mode) {
      case 'month':
        title = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
        break;
      case 'year':
        title = `${currentDate.getFullYear()}`;
        break;
      case 'decade':
        const startDecade = Math.floor(currentDate.getFullYear() / 10) * 10;
        title = `${startDecade} - ${startDecade + 9}`;
        break;
    }

    return (
      <Container variant="default" className="calendar-header">
        <Container variant="default" className="calendar-title">
          <Text variant="h3">{title}</Text>
        </Container>

        {showNavigation && (
          <Container variant="default" className="calendar-navigation">
            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              className="calendar-nav-button"
              onClick={this.navigatePrevious}
            >
              <Text variant="body1">‹</Text>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              className="calendar-nav-button"
              onClick={this.navigateNext}
            >
              <Text variant="body1">›</Text>
            </Button>
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render weekdays
   */
  private renderWeekdays = (): ReactNode => {
    const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <Container variant="default" className="calendar-weekdays">
        {weekdayNames.map(day => (
          <Container variant="default" key={day} className="calendar-weekday">
            <Text variant="caption">{day}</Text>
          </Container>
        ))}
      </Container>
    );
  };

  /**
   * Render month view
   */
  private renderMonthView = (): ReactNode => {
    const days = this.generateCalendarDays();

    return (
      <Container variant="default">
        {this.renderWeekdays()}
        <Container variant="default" className="calendar-days">
          {days.map((dateInfo, index) => (
            <React.Fragment key={index}>
              {this.renderDate(dateInfo)}
            </React.Fragment>
          ))}
        </Container>
      </Container>
    );
  };

  /**
   * Render year view
   */
  private renderYearView = (): ReactNode => {
    const years = this.generateCalendarYears();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const { theme } = this.props;

    return (
      <Container variant="default" className="calendar-year-view">
        {years.map((year, index) => (
          <Button
            key={index}
            variant="ghost"
            size="sm"
            theme={theme}
            className={`calendar-year ${this.isSelected(year) ? 'selected' : ''}`}
            onClick={() => this.handleDateClick(year)}
          >
            <Text variant="body2">{monthNames[index % 12]}</Text>
          </Button>
        ))}
      </Container>
    );
  };

  /**
   * Render decade view
   */
  private renderDecadeView = (): ReactNode => {
    const decades = this.generateCalendarDecades();
    const { theme } = this.props;

    return (
      <Container variant="default" className="calendar-decade-view">
        {decades.map((decade, index) => {
          const startYear = decade.getFullYear();
          const endYear = startYear + 9;
          return (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              theme={theme}
              className={`calendar-decade ${this.isSelected(decade) ? 'selected' : ''}`}
              onClick={() => this.handleDateClick(decade)}
            >
              <Text variant="body2">{startYear} - {endYear}</Text>
            </Button>
          );
        })}
      </Container>
    );
  };

  /**
   * Render footer
   */
  private renderFooter = (): ReactNode => {
    const { footerRender, showToday, theme } = this.props;

    if (footerRender) {
      return footerRender(this.state.currentDate);
    }

    if (!showToday) return null;

    return (
      <Container variant="default" className="calendar-footer">
        <Button
          variant="ghost"
          size="sm"
          theme={theme}
          className="calendar-today-button"
          onClick={this.goToToday}
        >
          <Text variant="body2">Today</Text>
        </Button>
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="calendar-loading">
        <Container variant="default" className="calendar-spinner">⏳</Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Calendar Error
        </Text>

        <Text variant="body2" className={css`margin: 0 0 ${theme.spacing.md} 0; font-size: ${theme.typography.fontSize.base};`}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      mode = 'month',
      selection = 'single',
      bordered = false,
      disabled = false,
      loading = false,
      showHeader = true,
      showFooter = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, mode: currentMode } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const calendarStyles = createCalendarStyles(theme, {
      variant,
      size,
      mode: currentMode,
      selection,
      bordered,
      disabled,
      loading,
      showWeekNumbers: this.props.showWeekNumbers,
      showToday: this.props.showToday,
      showNavigation: this.props.showNavigation,
      showHeader,
      showFooter
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createCalendarAnimations();

    return (
      <div
        className={css`${calendarStyles} ${responsiveStyles} ${animations}`}
        role="grid"
        aria-label={ariaLabel || 'Calendar'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {showHeader && this.renderHeader()}

        {currentMode === 'month' && this.renderMonthView()}
        {currentMode === 'year' && this.renderYearView()}
        {currentMode === 'decade' && this.renderDecadeView()}

        {showFooter && this.renderFooter()}
      </div>
    );
  }
}

export default Calendar;
