/**
 * Composed DateRangePicker Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (Input, Button, CalendarGrid, CalendarDay)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import { Input } from '../Input';
import Button from '../Button';
import CalendarGrid from '../../molecules/calendar/CalendarGrid';
import {
  createComposedDateRangePickerContainerStyles,
  createComposedDateRangePickerHeaderStyles,
  createComposedDateRangePickerPresetsStyles,
  createComposedDateRangePickerDateInputsStyles,
  createComposedDateRangePickerDateInputGroupStyles,
  createComposedDateRangePickerDateInputLabelStyles,
  createComposedDateRangePickerCalendarStyles,
  createComposedDateRangePickerActionsStyles,
  createComposedDateRangePickerApplyButtonStyles,
  createComposedDateRangePickerCancelButtonStyles
} from './DateRangePicker.composed.styles';

/**
 * Date Range interface
 */
export interface IDateRange {
  startDate: Date;
  endDate: Date;
}

/**
 * Date Range Picker variant type
 */
export type DateRangePickerVariant = 'default' | 'outlined' | 'filled' | 'minimal';

/**
 * Preset interface for quick date selection
 */
export interface IDateRangePreset {
  label: string;
  startDate: Date;
  endDate: Date;
}

/**
 * Composed DateRangePicker component props interface
 */
export interface IComposedDateRangePickerProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Initial date range */
  initialDateRange?: IDateRange;

  /** Current date range (controlled) */
  dateRange?: IDateRange;

  /** Minimum selectable date */
  minDate?: Date;

  /** Maximum selectable date */
  maxDate?: Date;

  /** Component variant */
  variant?: DateRangePickerVariant;

  /** Component size */
  size?: ComponentSize;

  /** Start date label */
  startLabel?: string;

  /** End date label */
  endLabel?: string;

  /** Whether to show preset buttons */
  showPresets?: boolean;

  /** Preset options for quick selection */
  presets?: IDateRangePreset[];

  /** Whether component is disabled */
  disabled?: boolean;

  /** Whether component is in loading state */
  loading?: boolean;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Date range change handler */
  onDateRangeChange?: (dateRange: IDateRange) => void;

  /** Start date change handler */
  onStartDateChange?: (date: Date) => void;

  /** End date change handler */
  onEndDateChange?: (date: Date) => void;

  /** Preset click handler */
  onPresetClick?: (preset: IDateRangePreset) => void;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Composed DateRangePicker Component State
 */
interface IComposedDateRangePickerState {
  /** Current date range */
  dateRange: IDateRange;

  /** Currently displayed month for start date */
  startMonth: Date;

  /** Currently displayed month for end date */
  endMonth: Date;

  /** Whether start date calendar is open */
  showStartCalendar: boolean;

  /** Whether end date calendar is open */
  showEndCalendar: boolean;
}

/**
 * Composed DateRangePicker Component - Forward Ref Wrapper
 */
const ComposedDateRangePicker = forwardRef<HTMLDivElement, IComposedDateRangePickerProps>(
  (props, ref) => {
    return <ComposedDateRangePickerComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Composed DateRangePicker Component Class
 * 
 * Demonstrates atomic composition by using smaller Input, Button, and CalendarGrid
 * components instead of implementing everything in one large component.
 */
class ComposedDateRangePickerComponent extends PureComponent<IComposedDateRangePickerProps, IComposedDateRangePickerState> {
  static displayName = 'ComposedDateRangePicker';

  static defaultProps: Partial<IComposedDateRangePickerProps> = {
    variant: 'default',
    size: 'md',
    startLabel: 'Start Date',
    endLabel: 'End Date',
    showPresets: false,
    presets: [],
    disabled: false,
    loading: false,
    className: '',
    testId: 'composed-date-range-picker'
  };

  constructor(props: IComposedDateRangePickerProps) {
    super(props);

    // Initialize state
    const initialDateRange = props.dateRange || props.initialDateRange || {
      startDate: new Date(),
      endDate: new Date()
    };

    this.state = {
      dateRange: initialDateRange,
      startMonth: new Date(initialDateRange.startDate),
      endMonth: new Date(initialDateRange.endDate),
      showStartCalendar: false,
      showEndCalendar: false
    };
  }

  /**
   * Handle start date change
   */
  private handleStartDateChange = (date: Date): void => {
    const newDateRange = {
      ...this.state.dateRange,
      startDate: date
    };

    this.setState({
      dateRange: newDateRange,
      startMonth: new Date(date)
    });

    this.props.onStartDateChange?.(date);
    this.props.onDateRangeChange?.(newDateRange);
  };

  /**
   * Handle end date change
   */
  private handleEndDateChange = (date: Date): void => {
    const newDateRange = {
      ...this.state.dateRange,
      endDate: date
    };

    this.setState({
      dateRange: newDateRange,
      endMonth: new Date(date)
    });

    this.props.onEndDateChange?.(date);
    this.props.onDateRangeChange?.(newDateRange);
  };

  /**
   * Handle preset click
   */
  private handlePresetClick = (preset: IDateRangePreset): void => {
    this.setState({
      dateRange: {
        startDate: preset.startDate,
        endDate: preset.endDate
      },
      startMonth: new Date(preset.startDate),
      endMonth: new Date(preset.endDate)
    });

    this.props.onPresetClick?.(preset);
    this.props.onDateRangeChange?.(preset);
  };

  /**
   * Toggle start date calendar
   */
  private toggleStartCalendar = (): void => {
    this.setState(prevState => ({
      showStartCalendar: !prevState.showStartCalendar,
      showEndCalendar: false
    }));
  };

  /**
   * Toggle end date calendar
   */
  private toggleEndCalendar = (): void => {
    this.setState(prevState => ({
      showStartCalendar: false,
      showEndCalendar: !prevState.showEndCalendar
    }));
  };

  /**
   * Format date for input
   */
  private formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0]; // YYYY-MM-DD format
  };

  /**
   * Render preset buttons
   */
  private renderPresets = (): ReactNode => {
    const { presets, theme } = this.props;

    if (!this.props.showPresets || !presets || presets.length === 0) {
      return null;
    }

    return (
      <div className={createComposedDateRangePickerPresetsStyles(theme)}>
        {presets.map(preset =>
          <Button
            key={preset.label}
            variant="secondary"
            size={this.props.size}
            onClick={() => this.handlePresetClick(preset)}
            theme={theme}
          >
            {preset.label}
          </Button>
        )}
      </div>
    );
  };

  /**
   * Render date inputs
   */
  private renderDateInputs = (): ReactNode => {
    const { startLabel, endLabel, disabled, theme } = this.props;
    const { dateRange } = this.state;

    return (
      <div className={createComposedDateRangePickerDateInputsStyles(theme)}>
        {/* Start Date Input */}
        <div key="start-input" className={createComposedDateRangePickerDateInputGroupStyles(theme)}>
          <label
            key="start-label"
            className={createComposedDateRangePickerDateInputLabelStyles(theme)}
          >
            {startLabel}
          </label>
          <Input
            key="start-input-field"
            type="text"
            value={this.formatDate(dateRange.startDate)}
            onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              const newDate = new Date((event.target as HTMLInputElement).value);
              if (!isNaN(newDate.getTime())) {
                this.handleStartDateChange(newDate);
              }
            }}
            onFocus={this.toggleStartCalendar}
            disabled={disabled}
            size={this.props.size}
            theme={theme}
          />
        </div>

        {/* End Date Input */}
        <div key="end-input" className={createComposedDateRangePickerDateInputGroupStyles(theme)}>
          <label
            key="end-label"
            className={createComposedDateRangePickerDateInputLabelStyles(theme)}
          >
            {endLabel}
          </label>
          <Input
            key="end-input-field"
            type="text"
            value={this.formatDate(dateRange.endDate)}
            onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              const newDate = new Date((event.target as HTMLInputElement).value);
              if (!isNaN(newDate.getTime())) {
                this.handleEndDateChange(newDate);
              }
            }}
            onFocus={this.toggleEndCalendar}
            disabled={disabled}
            size={this.props.size}
            theme={theme}
          />
        </div>
      </div>
    );
  };

  /**
   * Render calendar for date selection
   */
  private renderCalendar = (type: 'start' | 'end'): ReactNode => {
    const { theme, minDate, maxDate } = this.props;
    const { dateRange, startMonth, endMonth, showStartCalendar, showEndCalendar } = this.state;

    const isVisible = type === 'start' ? showStartCalendar : showEndCalendar;
    const currentMonth = type === 'start' ? startMonth : endMonth;
    const selectedDate = type === 'start' ? dateRange.startDate : dateRange.endDate;

    if (!isVisible) {
      return null;
    }

    return (
      <div
        key={`${type}-calendar`}
        className={createComposedDateRangePickerCalendarStyles(theme)}
      >
        <CalendarGrid
          key="calendar-grid"
          currentMonth={currentMonth}
          selectedDates={[selectedDate]}
          selectionType="single"
          minDate={minDate}
          maxDate={maxDate}
          onDayClick={(date: Date, event: React.MouseEvent<HTMLDivElement>) => {
            if (type === 'start') {
              this.handleStartDateChange(date);
              this.setState({ showStartCalendar: false });
            } else {
              this.handleEndDateChange(date);
              this.setState({ showEndCalendar: false });
            }
          }}
          onMonthChange={(month: Date) => {
            if (type === 'start') {
              this.setState({ startMonth: month });
            } else {
              this.setState({ endMonth: month });
            }
          }}
          theme={theme}
        />
      </div>
    );
  };


  /**
   * Render component
   */
  public render(): ReactNode {
    const {
      className = '',
      testId = 'composed-date-range-picker',
      forwardedRef,
      theme,
      variant = 'default',
      size = 'md',
      disabled = false
    } = this.props;

    return (
      <div
        ref={forwardedRef}
        className={cx('composed-date-range-picker', className, createComposedDateRangePickerContainerStyles(theme, size, disabled))}
        data-testid={testId}
      >
        {/* Preset buttons */}
        {this.renderPresets()}

        {/* Date inputs */}
        {this.renderDateInputs()}

        {/* Calendars (rendered as overlays) */}
        <div key="calendars" style={{ position: 'relative' }}>
          {this.renderCalendar('start')}
          {this.renderCalendar('end')}
        </div>
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedDateRangePicker.displayName = 'ComposedDateRangePicker';

export default ComposedDateRangePicker;
export { ComposedDateRangePickerComponent as DateRangePicker };
