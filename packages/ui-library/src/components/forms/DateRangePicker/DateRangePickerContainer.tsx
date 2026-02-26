/**
 * Date Range Picker Container Component
 * 
 * Enterprise container component that manages date range picker state and business logic.
 * Handles date validation, range management, and user interactions while keeping the
 * DateRangePicker component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import DateRangePicker, { IDateRangePickerProps, IDateRange } from './DateRangePicker';

/**
 * Date Range Picker Container Props Interface
 */
export interface IDateRangePickerContainerProps extends Omit<IDateRangePickerProps, 'mounted' | 'dateRange' | 'isValid' | 'errorMessage' | 'onStartDateChange' | 'onEndDateChange' | 'onPresetClick'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable validation */
  enableValidation?: boolean;
  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;
  /** Form integration handler */
  onFormChange?: (name: string, value: IDateRange) => void;
  /** Field name for form integration */
  name?: string;
  /** Custom validation function */
  customValidation?: (dateRange: IDateRange) => { isValid: boolean; error?: string };
}

/**
 * Date Range Picker Container State Interface
 */
export interface IDateRangePickerContainerState {
  mounted: boolean;
  dateRange: IDateRange | null;
  isValid: boolean;
  errorMessage: string | null;
  validationTriggered: boolean;
  hasError: boolean;
}

/**
 * Date Range Picker Container Component
 * 
 * Enterprise container component that manages all date range picker business logic
 * including validation, date management, and user interactions.
 */
export class DateRangePickerContainer extends PureComponent<IDateRangePickerContainerProps, IDateRangePickerContainerState> {

  static defaultProps: Partial<IDateRangePickerContainerProps> = {
    startLabel: 'Start Date',
    endLabel: 'End Date',
    showPresets: false,
    presets: [],
    disabled: false,
    enableValidation: true,
    testId: 'date-range-picker-container',
    className: '',
  };

  constructor(props: IDateRangePickerContainerProps) {
    super(props);

    // Initialize with initial date range or current date range
    const initialRange = props.initialDateRange || this.getDefaultDateRange();

    this.state = {
      mounted: false,
      dateRange: initialRange,
      isValid: true,
      errorMessage: null,
      validationTriggered: false,
      hasError: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    this.validateDateRange(this.state.dateRange);
  }

  /**
   * Component did update lifecycle
   * @param {IDateRangePickerContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IDateRangePickerContainerProps): void {
    const { initialDateRange, customValidation } = this.props;
    const { initialDateRange: prevInitialDateRange } = prevProps;

    // Revalidate when initial date range changes
    if (initialDateRange !== prevInitialDateRange && initialDateRange) {
      this.setState({ dateRange: initialDateRange });
      this.validateDateRange(initialDateRange);
    }
  }

  /**
   * Get default date range (last 7 days)
   */
  private getDefaultDateRange = (): IDateRange => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 7);

    return { startDate, endDate };
  };

  /**
   * Validate date range
   */
  private validateDateRange = (dateRange: IDateRange | null): void => {
    const { enableValidation, minDate, maxDate, customValidation } = this.props;

    if (!enableValidation || !dateRange) {
      this.setState({
        isValid: true,
        errorMessage: null,
        hasError: false
      });
      return;
    }

    let isValid = true;
    let errorMessage: string | null = null;

    // Check if start date is before end date
    if (dateRange.startDate > dateRange.endDate) {
      isValid = false;
      errorMessage = 'Start date must be before end date';
    }

    // Check minimum date constraint
    if (minDate && dateRange.startDate < minDate) {
      isValid = false;
      errorMessage = `Start date must be after ${minDate.toLocaleDateString()}`;
    }

    // Check maximum date constraint
    if (maxDate && dateRange.endDate > maxDate) {
      isValid = false;
      errorMessage = `End date must be before ${maxDate.toLocaleDateString()}`;
    }

    // Apply custom validation
    if (isValid && customValidation) {
      const customResult = customValidation(dateRange);
      isValid = customResult.isValid;
      errorMessage = customResult.error || null;
    }

    this.setState({
      isValid,
      errorMessage,
      hasError: !isValid,
      validationTriggered: true
    });
  };

  /**
   * Handle start date change
   */
  private handleStartDateChange = (date: Date): void => {
    const { onDateRangeChange, onAnalytics, onFormChange, name } = this.props;
    const { dateRange: currentRange } = this.state;

    const newDateRange: IDateRange = {
      startDate: date,
      endDate: currentRange ? currentRange.endDate : date
    };

    this.setState({ dateRange: newDateRange });
    this.validateDateRange(newDateRange);

    if (onDateRangeChange) {
      onDateRangeChange(newDateRange);
    }

    if (onAnalytics) {
      onAnalytics('date_range_start_change', {
        timestamp: new Date(),
        startDate: date,
        endDate: newDateRange.endDate,
        fieldName: name
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, newDateRange);
    }
  };

  /**
   * Handle end date change
   */
  private handleEndDateChange = (date: Date): void => {
    const { onDateRangeChange, onAnalytics, onFormChange, name } = this.props;
    const { dateRange: currentRange } = this.state;

    const newDateRange: IDateRange = {
      startDate: currentRange ? currentRange.startDate : date,
      endDate: date
    };

    this.setState({ dateRange: newDateRange });
    this.validateDateRange(newDateRange);

    if (onDateRangeChange) {
      onDateRangeChange(newDateRange);
    }

    if (onAnalytics) {
      onAnalytics('date_range_end_change', {
        timestamp: new Date(),
        startDate: newDateRange.startDate,
        endDate: date,
        fieldName: name
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, newDateRange);
    }
  };

  /**
   * Handle preset click
   */
  private handlePresetClick = (preset: { label: string; startDate: Date; endDate: Date }): void => {
    const { onDateRangeChange, onAnalytics, onFormChange, name } = this.props;

    this.setState({ dateRange: preset });
    this.validateDateRange(preset);

    if (onDateRangeChange) {
      onDateRangeChange(preset);
    }

    if (onAnalytics) {
      onAnalytics('date_range_preset_click', {
        timestamp: new Date(),
        presetLabel: preset.label,
        startDate: preset.startDate,
        endDate: preset.endDate,
        fieldName: name
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, preset);
    }
  };

  /**
   * Get current date range
   */
  public getDateRange = (): IDateRange | null => {
    return this.state.dateRange;
  };

  /**
   * Set date range
   */
  public setDateRange = (dateRange: IDateRange): void => {
    this.setState({ dateRange });
    this.validateDateRange(dateRange);
  };

  /**
   * Get validation state
   */
  public getValidationState = (): { isValid: boolean; hasError: boolean; errorMessage?: string } => {
    return {
      isValid: this.state.isValid,
      hasError: this.state.hasError,
      errorMessage: this.state.errorMessage || undefined
    };
  };

  /**
   * Reset to default date range
   */
  public reset = (): void => {
    const defaultRange = this.getDefaultDateRange();
    this.setState({
      dateRange: defaultRange,
      hasError: false,
      errorMessage: null,
      isValid: true
    });
    this.validateDateRange(defaultRange);
  };

  /**
   * Clear date range
   */
  public clear = (): void => {
    this.setState({
      dateRange: null,
      hasError: false,
      errorMessage: null,
      isValid: true
    });
  };

  /**
   * Get date range duration in days
   */
  public getDuration = (): number | null => {
    const { dateRange } = this.state;

    if (!dateRange) {
      return null;
    }

    return Math.ceil((dateRange.endDate.getTime() - dateRange.startDate.getTime()) / (1000 * 60 * 60 * 24));
  };

  /**
   * Check if date range is valid
   */
  public isValid = (): boolean => {
    return this.state.isValid;
  };

  /**
   * Get accessibility label
   */
  public getAccessibilityLabel = (): string => {
    const { startLabel, endLabel } = this.props;
    const { dateRange, hasError, errorMessage } = this.state;

    let accessibilityLabel = `${startLabel} to ${endLabel}`;

    if (dateRange) {
      accessibilityLabel += `, currently selected: ${dateRange.startDate.toLocaleDateString()} to ${dateRange.endDate.toLocaleDateString()}`;
    }

    if (hasError && errorMessage) {
      accessibilityLabel += `, error: ${errorMessage}`;
    }

    return accessibilityLabel;
  };

  /**
   * Render DateRangePicker container
   */
  override render(): ReactNode {
    const { theme, testId, className, enableValidation, onAnalytics, onFormChange, name, customValidation, ...dateRangePickerProps } = this.props;
    const { mounted, dateRange, isValid, errorMessage } = this.state;

    if (!theme) {
      throw new Error('DateRangePickerContainer component requires a theme prop');
    }

    return (
      <div className="date-range-picker-container-wrapper">
        <DateRangePicker
          {...dateRangePickerProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          dateRange={dateRange || undefined}
          isValid={isValid}
          errorMessage={errorMessage}
          onStartDateChange={this.handleStartDateChange}
          onEndDateChange={this.handleEndDateChange}
          onPresetClick={this.handlePresetClick}
        />

        {/* Validation Status */}
        {enableValidation && (
          <div className="validation-status">
            <div className="validation-indicator">
              <span className={`status-badge ${isValid ? 'valid' : 'invalid'}`}>
                {isValid ? '✅ Valid' : '❌ Invalid'}
              </span>
              {dateRange && (
                <span className="duration-info">
                  Duration: {this.getDuration()} days
                </span>
              )}
            </div>
          </div>
        )}

        {/* Accessibility Announcements */}
        <div className="sr-only" role="status" aria-live="polite">
          {!isValid && errorMessage && `Error: ${errorMessage}`}
          {dateRange && `Date range selected: ${dateRange.startDate.toLocaleDateString()} to ${dateRange.endDate.toLocaleDateString()}`}
        </div>

        {/* Form Integration Status */}
        {name && onFormChange && (
          <div className="form-integration-status">
            <span className="field-name">Field: {name}</span>
            <span className="integration-status">Form integrated</span>
          </div>
        )}
      </div>
    );
  }
}

export default DateRangePickerContainer;
