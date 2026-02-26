/**
 * Date Range Picker Component - Pure UI Component
 * 
 * Pure date range picker component that renders UI without internal state management.
 * All business logic is handled by DateRangePickerContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createDateRangePickerContainerStyles,
  createDateRangePickerErrorStyles,
  createDateRangePickerInputsStyles,
  createDateRangePickerInputStyles,
  createDateRangePickerLabelStyles,
  createDateRangePickerPresetButtonStyles,
  createDateRangePickerPresetsStyles,
  createDateRangePickerSummaryStyles,
  createFlexContainerStyles,
  createMarginLeftStyles
} from './styles/DateRangePicker.styles';

/**
 * Date Range interface
 */
export interface IDateRange {
  startDate: Date;
  endDate: Date;
}

/**
 * Date Range Picker component props interface
 */
export interface IDateRangePickerProps {
  initialDateRange?: IDateRange;
  minDate?: Date;
  maxDate?: Date;
  onDateRangeChange?: (dateRange: IDateRange) => void;
  disabled?: boolean;
  className?: string;
  testId?: string;
  startLabel?: string;
  endLabel?: string;
  showPresets?: boolean;
  presets?: Array<{
    label: string;
    startDate: Date;
    endDate: Date;
  }>;
  /** Theme tokens object */
  theme?: ThemeTokens;
  
  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Current date range from container */
  dateRange?: IDateRange;
  /** Validation state from container */
  isValid?: boolean;
  /** Error message from container */
  errorMessage?: string | null;
  /** Start date change handler from container */
  onStartDateChange?: (date: Date) => void;
  /** End date change handler from container */
  onEndDateChange?: (date: Date) => void;
  /** Preset click handler from container */
  onPresetClick?: (preset: { label: string; startDate: Date; endDate: Date }) => void;
}

/**
 * Pure DateRangePicker Component
 * 
 * Renders date range picker UI without internal state management.
 * All business logic is handled by DateRangePickerContainer.
 */
class DateRangePicker extends PureComponent<IDateRangePickerProps> {

  static defaultProps: Partial<IDateRangePickerProps> = {
    startLabel: 'Start Date',
    endLabel: 'End Date',
    showPresets: false,
    presets: [],
    disabled: false,
    mounted: false,
    isValid: true,
    errorMessage: null,
  };

  /**
   * Handle start date change
   */
  private handleStartDateChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onStartDateChange } = this.props;
    
    if (onStartDateChange) {
      const date = new Date(event.target.value);
      onStartDateChange(date);
    }
  };

  /**
   * Handle end date change
   */
  private handleEndDateChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onEndDateChange } = this.props;
    
    if (onEndDateChange) {
      const date = new Date(event.target.value);
      onEndDateChange(date);
    }
  };

  /**
   * Handle preset click
   */
  private handlePresetClick = (preset: { label: string; startDate: Date; endDate: Date }): void => {
    const { onPresetClick } = this.props;
    
    if (onPresetClick) {
      onPresetClick(preset);
    }
  };

  /**
   * Format date for input
   */
  private formatDateForInput = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  /**
   * Render date inputs
   */
  private renderDateInputs = (): ReactNode => {
    const { theme, startLabel, endLabel, disabled, minDate, maxDate, dateRange, testId } = this.props;

    if (!theme) {
      throw new Error('DateRangePicker component requires a theme prop');
    }

    return (
      <div className={createDateRangePickerInputsStyles(theme)}>
        <div className={createDateRangePickerInputStyles(theme)}>
          <label className={createDateRangePickerLabelStyles(theme)}>
            {startLabel}
          </label>
          <input
            type="date"
            value={dateRange ? this.formatDateForInput(dateRange.startDate) : ''}
            min={minDate ? this.formatDateForInput(minDate) : undefined}
            max={maxDate ? this.formatDateForInput(maxDate) : undefined}
            disabled={disabled}
            onChange={this.handleStartDateChange}
            data-testid={`${testId}-start-date`}
            aria-label={startLabel}
          />
        </div>
        
        <div className={createMarginLeftStyles(theme)}>
          <div className={createDateRangePickerInputStyles(theme)}>
            <label className={createDateRangePickerLabelStyles(theme)}>
              {endLabel}
            </label>
            <input
              type="date"
              value={dateRange ? this.formatDateForInput(dateRange.endDate) : ''}
              min={minDate ? this.formatDateForInput(minDate) : undefined}
              max={maxDate ? this.formatDateForInput(maxDate) : undefined}
              disabled={disabled}
              onChange={this.handleEndDateChange}
              data-testid={`${testId}-end-date`}
              aria-label={endLabel}
            />
          </div>
        </div>
      </div>
    );
  };

  /**
   * Render preset buttons
   */
  private renderPresets = (): ReactNode => {
    const { theme, presets, disabled, testId } = this.props;

    if (!theme) {
      throw new Error('DateRangePicker component requires a theme prop');
    }

    if (!presets || presets.length === 0) {
      return null;
    }

    return (
      <div className={createDateRangePickerPresetsStyles(theme)}>
        <div className={createFlexContainerStyles(theme)}>
          {presets.map((preset, index) => (
            <button
              key={index}
              className={createDateRangePickerPresetButtonStyles(theme)}
              onClick={() => this.handlePresetClick(preset)}
              disabled={disabled}
              data-testid={`${testId}-preset-${index}`}
              type="button"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render date range summary
   */
  private renderSummary = (): ReactNode => {
    const { theme, dateRange } = this.props;

    if (!theme) {
      throw new Error('DateRangePicker component requires a theme prop');
    }

    if (!dateRange) {
      return null;
    }

    return (
      <div className={createDateRangePickerSummaryStyles(theme)}>
        <span className="summary-text">
          {dateRange.startDate.toLocaleDateString()} - {dateRange.endDate.toLocaleDateString()}
        </span>
        <span className="summary-days">
          ({Math.ceil((dateRange.endDate.getTime() - dateRange.startDate.getTime()) / (1000 * 60 * 60 * 24))} days)
        </span>
      </div>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      initialDateRange,
      minDate,
      maxDate,
      onDateRangeChange,
      disabled = false,
      className,
      testId,
      startLabel = 'Start Date',
      endLabel = 'End Date',
      showPresets = false,
      presets = [],
      theme,
      mounted,
      dateRange,
      isValid = true,
      errorMessage,
      onStartDateChange,
      onEndDateChange,
      onPresetClick,
      ...restProps
    } = this.props;

    if (!mounted) {
      return (
        <div className={cx('date-range-picker-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!theme) {
      throw new Error('DateRangePicker component requires a theme prop');
    }

    return (
      <div
        className={cx(
          'date-range-picker',
          {
            'date-range-picker--disabled': disabled,
            'date-range-picker--invalid': !isValid
          },
          className
        )}
        data-testid={testId}
        {...restProps}
      >
        <div className={createDateRangePickerContainerStyles(theme)}>
          {this.renderDateInputs()}
          
          {showPresets && this.renderPresets()}
          
          {dateRange && this.renderSummary()}
          
          {/* Error Display */}
          {!isValid && errorMessage && (
            <div className={createDateRangePickerErrorStyles(theme)}>
              <div className="error-message">
                {errorMessage}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default DateRangePicker;
