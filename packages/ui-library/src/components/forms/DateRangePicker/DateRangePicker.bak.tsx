/**
 * Date Range Picker Component
 *
 * A reusable date range selection component with start and end date inputs.
 * Provides flexible date selection with validation and callback support.
 * Refactored to use enterprise @emotion/css styling patterns.
 * Uses prop injection pattern with className composition.
 */

import React from 'react';
import { css, cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../base/BaseClassComponent';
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
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * Date Range interface
 */
export interface IDateRange {
  startDate: Date;
  endDate: Date;
}

/**
 * Date Range Picker Props
 */
export interface IDateRangePickerProps extends IBaseComponentProps {
  initialDateRange?: IDateRange;
  minDate?: Date;
  maxDate?: Date;
  onDateRangeChange?: (dateRange: IDateRange) => void;
  disabled?: boolean;
  className?: string;
  startLabel?: string;
  endLabel?: string;
  showPresets?: boolean;
  presets?: Array<{
    label: string;
    startDate: Date;
    endDate: Date;
  }>;
  /** Theme tokens injection - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
}

/**
 * Date Range Picker State
 */
export interface IDateRangePickerState extends IBaseComponentState {
  dateRange: IDateRange;
  isValid: boolean;
  errorMessage: string | null;
}

/**
 * Date Range Picker Component
 *
 * Provides date range selection with:
 * - Start and end date inputs
 * - Date validation and error handling
 * - Preset date ranges for quick selection
 * - Flexible callback support for date changes
 * - Accessibility features and keyboard navigation
 *
 * Built using enterprise BaseClassComponent pattern with lifecycle management.
 */
export class DateRangePicker extends BaseClassComponent<IDateRangePickerProps, IDateRangePickerState> {

  protected override getInitialState(): Partial<IDateRangePickerState> {
    const { initialDateRange } = this.props;

    return {
      dateRange: initialDateRange || {
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        endDate: new Date()
      },
      isValid: true,
      errorMessage: null
    };
  }

  /**
   * Validate date range
   */
  private validateDateRange = (startDate: Date, endDate: Date): { isValid: boolean; errorMessage: string | null } => {
    const { minDate, maxDate } = this.props;

    // Check if start date is after end date
    if (startDate > endDate) {
      return {
        isValid: false,
        errorMessage: 'Start date must be before or equal to end date'
      };
    }

    // Check minimum date constraint
    if (minDate && startDate < minDate) {
      return {
        isValid: false,
        errorMessage: `Start date must be after ${minDate.toLocaleDateString()}`
      };
    }

    // Check maximum date constraint
    if (maxDate && endDate > maxDate) {
      return {
        isValid: false,
        errorMessage: `End date must be before ${maxDate.toLocaleDateString()}`
      };
    }

    return { isValid: true, errorMessage: null };
  };

  /**
   * Handle start date change
   */
  private handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const newStartDate = new Date(e.target.value);
    const newDateRange = {
      ...this.state.dateRange,
      startDate: newStartDate
    };

    const validation = this.validateDateRange(newStartDate, newDateRange.endDate);

    this.safeSetState({
      dateRange: newDateRange,
      isValid: validation.isValid,
      errorMessage: validation.errorMessage
    });

    if (validation.isValid && this.props.onDateRangeChange) {
      this.props.onDateRangeChange(newDateRange);
    }
  };

  /**
   * Handle end date change
   */
  private handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const newEndDate = new Date(e.target.value);
    const newDateRange = {
      ...this.state.dateRange,
      endDate: newEndDate
    };

    const validation = this.validateDateRange(this.state.dateRange.startDate, newEndDate);

    this.safeSetState({
      dateRange: newDateRange,
      isValid: validation.isValid,
      errorMessage: validation.errorMessage
    });

    if (validation.isValid && this.props.onDateRangeChange) {
      this.props.onDateRangeChange(newDateRange);
    }
  };

  /**
   * Apply preset date range
   */
  private applyPreset = (preset: { label: string; startDate: Date; endDate: Date }): void => {
    const validation = this.validateDateRange(preset.startDate, preset.endDate);

    this.safeSetState({
      dateRange: {
        startDate: preset.startDate,
        endDate: preset.endDate
      },
      isValid: validation.isValid,
      errorMessage: validation.errorMessage
    });

    if (validation.isValid && this.props.onDateRangeChange) {
      this.props.onDateRangeChange({
        startDate: preset.startDate,
        endDate: preset.endDate
      });
    }
  };

  /**
   * Format date for input
   */
  private formatDateForInput = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  /**
   * Render preset buttons
   */
  private renderPresets(): React.ReactNode {
    const { presets = [], theme } = this.props;

    if (!this.props.showPresets || presets.length === 0) {
      return null;
    }

    return (
      <div className={createDateRangePickerPresetsStyles(theme)}>
        {presets.map((preset, index) => (
          <button
            key={index}
            onClick={() => this.applyPreset(preset)}
            className={createDateRangePickerPresetButtonStyles(theme)}
          >
            {preset.label}
          </button>
        ))}
      </div>
    );
  }

  protected override renderContent(): React.ReactNode {
    const {
      disabled = false,
      className = '',
      startLabel = 'Start Date',
      endLabel = 'End Date',
      theme
    } = this.props;

    const { dateRange, isValid, errorMessage } = this.state;

    return (
      <div className={createDateRangePickerContainerStyles(theme, className)}>
        {/* Presets */}
        {this.renderPresets()}

        {/* Date Inputs */}
        <div className={createDateRangePickerInputsStyles(theme)}>
          {/* Start Date */}
          <div className={createFlexContainerStyles(theme)}>
            <label className={createDateRangePickerLabelStyles(theme)}>
              {startLabel}
            </label>
            <input
              type="date"
              value={this.formatDateForInput(dateRange.startDate)}
              onChange={this.handleStartDateChange}
              disabled={disabled}
              className={createDateRangePickerInputStyles(theme, !isValid, disabled)}
              aria-label={startLabel}
            />
          </div>

          {/* End Date */}
          <div className={createFlexContainerStyles(theme)}>
            <label className={createDateRangePickerLabelStyles(theme)}>
              {endLabel}
            </label>
            <input
              type="date"
              value={this.formatDateForInput(dateRange.endDate)}
              onChange={this.handleEndDateChange}
              disabled={disabled}
              className={createDateRangePickerInputStyles(theme, !isValid, disabled)}
              aria-label={endLabel}
            />
          </div>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className={createDateRangePickerErrorStyles(theme)} role="alert">
            {errorMessage}
          </div>
        )}

        {/* Date Range Summary */}
        {isValid && (
          <div className={createDateRangePickerSummaryStyles(theme)}>
            Selected: {dateRange.startDate.toLocaleDateString()} - {dateRange.endDate.toLocaleDateString()}
            <span className={createMarginLeftStyles(theme)}>
              ({Math.ceil((dateRange.endDate.getTime() - dateRange.startDate.getTime()) / (1000 * 60 * 60 * 24))} days)
            </span>
          </div>
        )}
      </div>
    );
  }
}

export default DateRangePicker;
