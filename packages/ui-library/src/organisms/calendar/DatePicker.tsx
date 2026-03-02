/**
 * DatePicker Organism - Complete date picker system composed of CalendarGrid molecule
 * 
 * Composes CalendarGrid molecule with input integration, date selection,
 * and comprehensive date picker functionality.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent, FocusEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import CalendarGrid from '../../molecules/calendar/CalendarGrid';
import InputWithAdornment from '../../molecules/form/InputWithAdornment';
import Icon from '../../atoms/icon/Icon';
import type { ICalendarGridProps } from '../../molecules/calendar/CalendarGrid';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Date picker props interface
 */
export interface IDatePickerProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Selected date */
  value?: Date;

  /** Default selected date */
  defaultValue?: Date;

  /** Currently displayed month */
  currentMonth?: Date;

  /** Minimum selectable date */
  minDate?: Date;

  /** Maximum selectable date */
  maxDate?: Date;

  /** Disabled dates */
  disabledDates?: Date[];

  /** Whether to show calendar */
  showCalendar?: boolean;

  /** Date format */
  format?: string;

  /** Component size */
  size?: ComponentSize;

  /** Whether input is disabled */
  disabled?: boolean;

  /** Whether input is readonly */
  readonly?: boolean;

  /** Whether to show clear button */
  showClearButton?: boolean;

  /** Placeholder text */
  placeholder?: string;

  /** Calendar position */
  calendarPosition?: 'bottom' | 'top' | 'left' | 'right';

  /** Selection type */
  selectionType?: 'single' | 'range' | 'multiple';

  /** Week start day */
  weekStartDay?: 0 | 1 | 2 | 3 | 4 | 5 | 6;

  /** Show week numbers */
  showWeekNumbers?: boolean;

  /** Show outside days */
  showOutsideDays?: boolean;

  /** Change handler */
  onChange?: (date: Date | Date[] | null) => void;

  /** Month change handler */
  onMonthChange?: (month: Date) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Date picker state interface
 */
export interface IDatePickerState {
  /** Currently displayed month */
  currentMonth: Date;
  /** Whether calendar is visible */
  calendarVisible: boolean;
  /** Input value */
  inputValue: string;
  /** Selected date */
  selectedDate: Date | null;
}

/**
 * DatePicker Component - Organism for complete date selection
 */
class DatePicker extends PureComponent<IDatePickerProps, IDatePickerState> {
  private inputRef = React.createRef<HTMLInputElement>();
  private calendarRef = React.createRef<HTMLDivElement>();

  constructor(props: IDatePickerProps) {
    super(props);

    const today = new Date();
    const defaultDate = props.defaultValue || props.value || today;

    this.state = {
      currentMonth: props.currentMonth || defaultDate,
      calendarVisible: props.showCalendar || false,
      inputValue: this.formatDate(props.value || props.defaultValue || null, props.format),
      selectedDate: props.value || props.defaultValue || null
    };
  }

  /**
   * Format date to string
   */
  private formatDate = (date: Date | null, format?: string): string => {
    if (!date) return '';

    const dateFormat = format || 'MM/dd/yyyy';

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return dateFormat
      .replace('yyyy', String(year))
      .replace('MM', month)
      .replace('dd', day);
  };

  /**
   * Parse date from string
   */
  private parseDate = (dateString: string): Date | null => {
    if (!dateString) return null;

    const format = this.props.format || 'MM/dd/yyyy';

    // Simple MM/dd/yyyy parser
    if (format === 'MM/dd/yyyy') {
      const parts = dateString.split('/');
      if (parts.length === 3) {
        const month = parseInt(parts[0], 10);
        const day = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);

        if (!isNaN(month) && !isNaN(day) && !isNaN(year)) {
          const date = new Date(year, month - 1, day);
          return date.getMonth() === month - 1 && date.getDate() === day ? date : null;
        }
      }
    }

    return null;
  };

  /**
   * Handle input change
   */
  private handleInputChange = (value: string | number) => {
    const stringValue = String(value);
    this.setState({ inputValue: stringValue });

    const parsedDate = this.parseDate(stringValue);
    if (parsedDate) {
      this.setState({ selectedDate: parsedDate });
      if (this.props.onChange) {
        this.props.onChange(parsedDate);
      }
    }
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = () => {
    if (!this.props.disabled && !this.props.readonly) {
      this.setState({ calendarVisible: true });
    }
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = () => {
    // Delay hiding calendar to allow calendar click events
    setTimeout(() => {
      this.setState({ calendarVisible: false });
    }, 200);
  };

  /**
   * Handle calendar date click
   */
  private handleDateClick = (date: Date) => {
    this.setState({
      selectedDate: date,
      inputValue: this.formatDate(date, this.props.format),
      calendarVisible: false
    });

    if (this.props.onChange) {
      this.props.onChange(date);
    }
  };

  /**
   * Handle calendar month change
   */
  private handleMonthChange = (month: Date) => {
    this.setState({ currentMonth: month });

    if (this.props.onMonthChange) {
      this.props.onMonthChange(month);
    }
  };

  /**
   * Handle clear button click
   */
  private handleClear = () => {
    this.setState({
      selectedDate: null,
      inputValue: '',
      calendarVisible: false
    });

    if (this.props.onChange) {
      this.props.onChange(null);
    }
  };

  /**
   * Toggle calendar visibility
   */
  private toggleCalendar = () => {
    if (!this.props.disabled && !this.props.readonly) {
      this.setState(prevState => ({ calendarVisible: !prevState.calendarVisible }));
    }
  };

  /**
   * Handle click outside
   */
  private handleClickOutside = (event: MouseEvent) => {
    if (
      this.calendarRef.current &&
      !this.calendarRef.current.contains(event.target as Node) &&
      this.inputRef.current &&
      !this.inputRef.current.contains(event.target as Node)
    ) {
      this.setState({ calendarVisible: false });
    }
  };

  public override componentDidMount(): void {
    document.addEventListener('mousedown', this.handleClickOutside);
  }

  public override componentWillUnmount(): void {
    document.removeEventListener('mousedown', this.handleClickOutside);
  }

  public override componentDidUpdate(prevProps: IDatePickerProps): void {
    // Update selected date if value prop changes
    if (prevProps.value !== this.props.value) {
      const newDate = this.props.value || null;
      this.setState({
        selectedDate: newDate,
        inputValue: this.formatDate(newDate, this.props.format)
      });
    }

    // Update current month if currentMonth prop changes
    if (prevProps.currentMonth !== this.props.currentMonth && this.props.currentMonth) {
      this.setState({ currentMonth: this.props.currentMonth });
    }
  }

  /**
   * Create date picker styles
   */
  private createDatePickerStyles = (): string => {
    const { theme, size = 'md', disabled, calendarPosition = 'bottom', className = '' } = this.props;
    const { calendarVisible } = this.state;

    return css`
      .date-picker {
        position: relative;
        display: inline-block;
        width: 100%;
        
        /* Calendar positioning */
        .calendar-wrapper {
          position: absolute;
          z-index: 1000;
          background-color: ${theme.colors.background.primary};
          border: 1px solid ${theme.colors.border.medium};
          border-radius: ${theme.radius.lg};
          box-shadow: ${theme.shadows.xl};
          padding: ${theme.spacing.sm};
          min-width: 320px;
          
          ${calendarPosition === 'bottom' && css`
            top: 100%;
            left: 0;
            margin-top: ${theme.spacing.xs};
          `}
          
          ${calendarPosition === 'top' && css`
            bottom: 100%;
            left: 0;
            margin-bottom: ${theme.spacing.xs};
          `}
          
          ${calendarPosition === 'left' && css`
            top: 0;
            right: 100%;
            margin-right: ${theme.spacing.xs};
          `}
          
          ${calendarPosition === 'right' && css`
            top: 0;
            left: 100%;
            margin-left: ${theme.spacing.xs};
          `}
          
          /* Animation */
          opacity: ${calendarVisible ? 1 : 0};
          visibility: ${calendarVisible ? 'visible' : 'hidden'};
          transform: ${calendarVisible ? 'translateY(0)' : 'translateY(-10px)'};
          transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
          
          ${!calendarVisible && css`
            pointer-events: none;
          `}
        }
        
        /* Disabled state */
        ${disabled && css`
          opacity: 0.6;
          pointer-events: none;
        `}
        
        /* Responsive design */
        @media (max-width: 768px) {
          .calendar-wrapper {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            margin: 0;
            width: 90vw;
            max-width: 320px;
            max-height: 80vh;
            overflow-y: auto;
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      size = 'md',
      disabled = false,
      readonly = false,
      showClearButton = true,
      placeholder = 'Select date',
      minDate,
      maxDate,
      disabledDates = [],
      selectionType = 'single',
      weekStartDay = 0,
      showWeekNumbers = false,
      showOutsideDays = true,
      className = '',
      testId
    } = this.props;

    const { calendarVisible, selectedDate, currentMonth } = this.state;

    return (
      <Container
        variant="default"
        className={cx('date-picker', this.createDatePickerStyles(), className)}
        testId={testId}
      >
        {/* Input with calendar button */}
        <InputWithAdornment
          id={`date-picker-${testId}`}
          value={this.state.inputValue}
          placeholder={placeholder}
          type="text"
          size={size}
          disabled={disabled}
          readonly={readonly}
          showClearButton={showClearButton && !!selectedDate}
          adornments={[
            {
              content: <Icon size="sm" color="primary" theme={this.props.theme}>📅</Icon>,
              position: 'end',
              variant: 'button',
              onClick: this.toggleCalendar
            }
          ]}
          onChange={this.handleInputChange}
          onFocus={this.handleInputFocus}
          onBlur={this.handleInputBlur}
          onClear={this.handleClear}
          theme={this.props.theme}
        />

        {/* Calendar */}
        {calendarVisible && (
          <div
            ref={this.calendarRef}
            className="calendar-wrapper"
            role="dialog"
            aria-modal="true"
            aria-label="Date picker calendar"
          >
            <CalendarGrid
              currentMonth={currentMonth}
              selectedDates={selectedDate ? [selectedDate] : []}
              selectionType={selectionType}
              minDate={minDate}
              maxDate={maxDate}
              disabledDates={disabledDates}
              weekStartDay={weekStartDay}
              showWeekNumbers={showWeekNumbers}
              showOutsideDays={showOutsideDays}
              onDayClick={this.handleDateClick}
              onMonthChange={this.handleMonthChange}
              theme={this.props.theme}
            />
          </div>
        )}
      </Container>
    );
  }
}

/**
 * Forward ref wrapper for DatePicker
 */
const DatePickerWithRef = forwardRef<HTMLInputElement, IDatePickerProps>(
  (props, ref) => {
    return <DatePicker {...props} ref={ref as any} />;
  }
);

DatePickerWithRef.displayName = 'DatePicker';

export default DatePickerWithRef;
