/**
 * DateRangePicker Organism - Atomic Design Refactored
 *
 * Refactored DateRangePicker using atomic design principles with
 * composition of DateRangeInput and CalendarWithPresets molecules.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Refactored
 */

import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { PureComponent, ReactNode, RefObject, createRef } from 'react';
import type { BaseComponentProps, ComponentSize } from '../utils/types';

// Import atomic components and molecules
import FormError from '../atoms/form/FormError';
import FormHelp from '../atoms/form/FormHelp';
import Container from '../atoms/Container';
import CalendarWithPresets from '../molecules/calendar/CalendarWithPresets';
import DateRangeInput from '../molecules/calendar/DateRangeInput';

/**
 * Date range interface
 */
export interface IDateRange {
  startDate: Date;
  endDate: Date;
}

/**
 * Date range picker variant type
 */
export type DateRangePickerVariant = 'default' | 'outlined' | 'filled' | 'minimal';

/**
 * Preset interface for quick date selection
 */
export interface IDateRangePreset {
  id: string;
  label: string;
  getRange: () => { start: Date; end: Date };
  disabled?: boolean;
}

/**
 * DateRangePicker organism props interface
 */
export interface IDateRangePickerProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Initial date range */
  initialDateRange?: IDateRange;

  /** Current date range (controlled) */
  dateRange?: IDateRange;

  /** Minimum selectable date */
  minDate?: string;

  /** Maximum selectable date */
  maxDate?: string;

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

  /** Whether validation is enabled */
  enableValidation?: boolean;

  /** Custom validation function */
  customValidation?: (dateRange: IDateRange) => { isValid: boolean; error?: string };

  /** Whether component is in loading state */
  loading?: boolean;

  /** Error message */
  error?: string;

  /** Help text */
  helpText?: string;

  /** Theme tokens */
  theme: ThemeTokens;

  /** Date range change handler */
  onDateRangeChange?: (dateRange: IDateRange) => void;

  /** Start date change handler */
  onStartDateChange?: (date: string) => void;

  /** End date change handler */
  onEndDateChange?: (date: string) => void;

  /** Preset selection handler */
  onPresetSelect?: (preset: IDateRangePreset) => void;

  /** Validation change handler */
  onValidationChange?: (isValid: boolean, error?: string) => void;
}

/**
 * DateRangePicker organism state interface
 */
export interface IDateRangePickerState {
  /** Current date range */
  dateRange: IDateRange | null;

  /** Whether component is valid */
  isValid: boolean;

  /** Error message */
  errorMessage: string | null;

  /** Whether validation has been triggered */
  validationTriggered: boolean;

  /** Calendar visibility state */
  showCalendar: boolean;
}

/**
 * DateRangePicker Organism - Uses atomic design composition
 */
class DateRangePicker extends PureComponent<IDateRangePickerProps, IDateRangePickerState> {
  private containerRef: RefObject<HTMLDivElement | null> = createRef();

  constructor(props: IDateRangePickerProps) {
    super(props);

    this.state = {
      dateRange: props.dateRange || props.initialDateRange || null,
      isValid: true,
      errorMessage: null,
      validationTriggered: false,
      showCalendar: false
    };
  }

  componentDidUpdate(prevProps: IDateRangePickerProps) {
    // Update dateRange if prop changes
    if (prevProps.dateRange !== this.props.dateRange) {
      this.setState({
        dateRange: this.props.dateRange || null
      }, () => {
        if (this.props.enableValidation) {
          this.validateDateRange();
        }
      });
    }
  }

  /**
   * Handle date range change from DateRangeInput
   */
  private handleDateRangeChange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const dateRange: IDateRange = { startDate, endDate };

    this.setState({
      dateRange,
      validationTriggered: true
    }, () => {
      this.validateDateRange();
    });

    // Call prop handlers
    if (this.props.onDateRangeChange) {
      this.props.onDateRangeChange(dateRange);
    }

    if (this.props.onStartDateChange) {
      this.props.onStartDateChange(start);
    }

    if (this.props.onEndDateChange) {
      this.props.onEndDateChange(end);
    }
  };

  /**
   * Handle preset selection from CalendarWithPresets
   */
  private handlePresetSelect = (preset: IDateRangePreset) => {
    const range = preset.getRange();
    const dateRange: IDateRange = {
      startDate: range.start,
      endDate: range.end
    };

    this.setState({
      dateRange,
      validationTriggered: true,
      showCalendar: false
    }, () => {
      this.validateDateRange();
    });

    if (this.props.onPresetSelect) {
      this.props.onPresetSelect(preset);
    }

    if (this.props.onDateRangeChange) {
      this.props.onDateRangeChange(dateRange);
    }
  };

  /**
   * Handle calendar date selection
   */
  private handleCalendarDateSelect = (start: Date, end: Date) => {
    const dateRange: IDateRange = { startDate: start, endDate: end };

    this.setState({
      dateRange,
      validationTriggered: true,
      showCalendar: false
    }, () => {
      this.validateDateRange();
    });

    if (this.props.onDateRangeChange) {
      this.props.onDateRangeChange(dateRange);
    }
  };

  /**
   * Validate the current date range
   */
  private validateDateRange = () => {
    const { dateRange } = this.state;
    const { enableValidation, customValidation, minDate, maxDate } = this.props;

    if (!enableValidation || !dateRange) return;

    let isValid = true;
    let errorMessage: string | null = null;

    // Basic validation - start date before end date
    if (dateRange.startDate >= dateRange.endDate) {
      isValid = false;
      errorMessage = 'Start date must be before end date';
    }

    // Min date validation
    if (minDate && dateRange.startDate < new Date(minDate)) {
      isValid = false;
      errorMessage = 'Start date is before minimum allowed date';
    }

    // Max date validation
    if (maxDate && dateRange.endDate > new Date(maxDate)) {
      isValid = false;
      errorMessage = 'End date is after maximum allowed date';
    }

    // Custom validation
    if (isValid && customValidation) {
      const customResult = customValidation(dateRange);
      if (!customResult.isValid) {
        isValid = false;
        errorMessage = customResult.error || 'Invalid date range';
      }
    }

    this.setState({
      isValid,
      errorMessage
    });

    if (this.props.onValidationChange) {
      this.props.onValidationChange(isValid, errorMessage || undefined);
    }
  };

  /**
   * Toggle calendar visibility
   */
  private toggleCalendar = () => {
    this.setState(prevState => ({
      showCalendar: !prevState.showCalendar
    }));
  };

  /**
   * Create date range picker styles
   */
  private createDateRangePickerStyles = (): string => {
    const { theme, variant = 'default', disabled } = this.props;

    return css`
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      position: relative;
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};

      /* Variant styles */
      ${variant === 'outlined' && css`
        padding: 1rem;
        border: 1px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background.primary};
      `}

      ${variant === 'filled' && css`
        padding: 1rem;
        background-color: ${theme.colors.background.secondary};
        border-radius: ${theme.radius.md};
      `}

      ${variant === 'minimal' && css`
        gap: 0.5rem;
      `}
    `;
  };

  /**
   * Convert presets to CalendarWithPresets format
   */
  private convertPresets(): IDateRangePreset[] {
    return this.props.presets?.map(preset => ({
      id: preset.label.toLowerCase().replace(/\s+/g, '-'),
      label: preset.label,
      getRange: () => ({ start: new Date(), end: new Date() }), // Default implementation
      disabled: false
    })) || [];
  }

  public override render(): ReactNode {
    const {
      startLabel = 'Start Date',
      endLabel = 'End Date',
      minDate,
      maxDate,
      size,
      disabled,
      loading,
      showPresets = false,
      error,
      helpText,
      className = '',
      testId
    } = this.props;

    const { dateRange, showCalendar, errorMessage } = this.state;
    const displayError = error || errorMessage;

    return (
      <Container
        ref={this.containerRef}
        variant="default"
        className={cx('date-range-picker-organism', this.createDateRangePickerStyles(), className)}
        testId={testId}
      >
        <DateRangeInput
          startId="start-date"
          endId="end-date"
          startLabel={startLabel}
          endLabel={endLabel}
          startValue={dateRange ? dateRange.startDate.toISOString().split('T')[0] : ''}
          endValue={dateRange ? dateRange.endDate.toISOString().split('T')[0] : ''}
          min={minDate}
          max={maxDate}
          size={size}
          disabled={disabled}
          required={false}
          layout="horizontal"
          separator="to"
          error={displayError || undefined}
          helpText={helpText}
          onRangeChange={this.handleDateRangeChange}
          theme={this.props.theme}
        />

        {showPresets && (
          <CalendarWithPresets
            month={dateRange ? dateRange.startDate.getMonth() : new Date().getMonth()}
            year={dateRange ? dateRange.startDate.getFullYear() : new Date().getFullYear()}
            startDate={dateRange?.startDate}
            endDate={dateRange?.endDate}
            presets={this.convertPresets()}
            onDateSelect={this.handleCalendarDateSelect}
            onPresetSelect={this.handlePresetSelect}
            theme={this.props.theme}
          />
        )}

        {displayError && (
          <FormError theme={this.props.theme}>
            {displayError}
          </FormError>
        )}

        {helpText && !displayError && (
          <FormHelp theme={this.props.theme}>
            {helpText}
          </FormHelp>
        )}
      </Container>
    );
  }
}

export default DateRangePicker;
