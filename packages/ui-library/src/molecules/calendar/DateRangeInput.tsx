/**
 * DateRangeInput Molecule - Two date inputs for range selection
 *
 * Composes two DateInput atoms with range validation and
 * coordinated behavior for start and end date selection.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import DateInput from '../../atoms/calendar/DateInput';
import FormGroup from '../../atoms/form/FormGroup';
import FormError from '../../atoms/form/FormError';
import FormHelp from '../../atoms/form/FormHelp';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Date range input props interface
 */
export interface IDateRangeInputProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Start date field ID */
  startId: string;

  /** End date field ID */
  endId: string;

  /** Start date label */
  startLabel?: string;

  /** End date label */
  endLabel?: string;

  /** Start date value */
  startValue?: string;

  /** End date value */
  endValue?: string;

  /** Default start date */
  defaultStartValue?: string;

  /** Default end date */
  defaultEndValue?: string;

  /** Minimum date */
  min?: string;

  /** Maximum date */
  max?: string;

  /** Component size */
  size?: ComponentSize;

  /** Whether inputs are disabled */
  disabled?: boolean;

  /** Whether inputs are required */
  required?: boolean;

  /** Whether to show calendar pickers */
  showPickers?: boolean;

  /** Layout direction */
  layout?: 'horizontal' | 'vertical';

  /** Separator text between inputs */
  separator?: string;

  /** Error message */
  error?: string;

  /** Help text */
  helpText?: string;

  /** Start date change handler */
  onStartChange?: (value: string) => void;

  /** End date change handler */
  onEndChange?: (value: string) => void;

  /** Range change handler */
  onRangeChange?: (start: string, end: string) => void;

  /** Validation handler */
  onValidate?: (start: string, end: string) => string | null;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Date range input state interface
 */
export interface IDateRangeInputState {
  /** Start date value */
  startValue: string;

  /** End date value */
  endValue: string;

  /** Whether fields are touched */
  touched: boolean;

  /** Validation error */
  validationError: string | null;

  /** Whether start picker is open */
  startPickerOpen: boolean;

  /** Whether end picker is open */
  endPickerOpen: boolean;
}

/**
 * Date Range Input Component - Molecule for date range selection
 */
class DateRangeInput extends PureComponent<IDateRangeInputProps, IDateRangeInputState> {
  constructor(props: IDateRangeInputProps) {
    super(props);

    this.state = {
      startValue: props.startValue || props.defaultStartValue || '',
      endValue: props.endValue || props.defaultEndValue || '',
      touched: false,
      validationError: null,
      startPickerOpen: false,
      endPickerOpen: false
    };
  }

  componentDidUpdate(prevProps: IDateRangeInputProps) {
    // Update values if props change
    const newState: Partial<IDateRangeInputState> = {};

    if (prevProps.startValue !== this.props.startValue && this.props.startValue !== undefined) {
      newState.startValue = this.props.startValue;
    }

    if (prevProps.endValue !== this.props.endValue && this.props.endValue !== undefined) {
      newState.endValue = this.props.endValue;
    }

    if (Object.keys(newState).length > 0) {
      this.setState(newState as IDateRangeInputState, () => {
        this.validateRange();
      });
    }
  }

  /**
   * Handle start date change
   */
  private handleStartChange = (value: string) => {
    this.setState({
      startValue: value,
      touched: true
    }, () => {
      this.validateRange();
    });

    if (this.props.onStartChange) {
      this.props.onStartChange(value);
    }

    if (this.props.onRangeChange) {
      this.props.onRangeChange(value, this.state.endValue);
    }
  };

  /**
   * Handle end date change
   */
  private handleEndChange = (value: string) => {
    this.setState({
      endValue: value,
      touched: true
    }, () => {
      this.validateRange();
    });

    if (this.props.onEndChange) {
      this.props.onEndChange(value);
    }

    if (this.props.onRangeChange) {
      this.props.onRangeChange(this.state.startValue, value);
    }
  };

  /**
   * Handle start picker toggle
   */
  private handleStartPickerClick = () => {
    this.setState({
      startPickerOpen: !this.state.startPickerOpen,
      endPickerOpen: false // Close end picker
    });
  };

  /**
   * Handle end picker toggle
   */
  private handleEndPickerClick = () => {
    this.setState({
      endPickerOpen: !this.state.endPickerOpen,
      startPickerOpen: false // Close start picker
    });
  };

  /**
   * Validate date range
   */
  private validateRange = () => {
    const { required, onValidate } = this.props;
    const { startValue, endValue, touched } = this.state;

    if (!touched) return;

    let error: string | null = null;

    // Required validation
    if (required && (!startValue || !endValue)) {
      error = 'Both start and end dates are required';
    }

    // Logical validation - start should be before end
    if (startValue && endValue && new Date(startValue) > new Date(endValue)) {
      error = 'Start date must be before end date';
    }

    // Custom validation
    if (onValidate && !error) {
      error = onValidate(startValue, endValue);
    }

    this.setState({ validationError: error });
  };

  /**
   * Create date range input styles
   */
  private createDateRangeInputStyles = (): string => {
    const { theme, layout = 'horizontal', size = 'md' } = this.props;

    return css`
      display: flex;
      align-items: center;
      gap: 0.5rem;

      /* Layout variations */
      ${layout === 'vertical' && css`
        flex-direction: column;
        align-items: stretch;
        gap: 0.75rem;
      `}

      ${layout === 'horizontal' && css`
        flex-direction: row;
        align-items: center;
      `}

      /* Size variations */
      ${size === 'sm' && css`
        gap: 0.375rem;

        ${layout === 'vertical' && css`
          gap: 0.5rem;
        `}
      `}

      ${size === 'lg' && css`
        gap: 0.625rem;

        ${layout === 'vertical' && css`
          gap: 0.875rem;
        `}
      `}

      ${size === 'xl' && css`
        gap: 0.75rem;

        ${layout === 'vertical' && css`
          gap: 1rem;
        `}
      `}

      .date-range-separator {
        font-weight: 500;
        color: ${theme.colors.text.secondary};
        user-select: none;

        ${layout === 'vertical' && css`
          align-self: center;
          transform: rotate(90deg);
        `}
      }

      .date-input-wrapper {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;

        .date-input-label {
          font-size: ${theme.typography.fontSize.sm};
          font-weight: 500;
          color: ${theme.colors.text};
          margin-bottom: 0.125rem;
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      startId,
      endId,
      startLabel = 'Start Date',
      endLabel = 'End Date',
      min,
      max,
      size,
      disabled,
      required,
      showPickers = true,
      separator = 'to',
      error,
      helpText,
      className = '',
      testId
    } = this.props;

    const { startValue, endValue, validationError } = this.state;
    const displayError = error || validationError;

    return (
      <Container variant="default"
        className={cx('date-range-input', this.createDateRangeInputStyles(), className)}
        data-testid={testId}
      >
        <FormGroup layout="horizontal" theme={this.props.theme}>
          <Container variant="default" className="date-input-wrapper">
            <label
              htmlFor={startId}
              className="date-input-label"
            >
              <Text variant="body2">{startLabel}</Text>
              {required && <Text variant="caption" style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</Text>}
            </label>
            <DateInput
              id={startId}
              value={startValue}
              placeholder="Select start date"
              min={min}
              max={max}
              size={size}
              disabled={disabled}
              required={required}
              showPicker={showPickers}
              onChange={this.handleStartChange}
              onPickerClick={this.handleStartPickerClick}
              theme={this.props.theme}
            />
          </Container>

          <Container variant="default" className="date-range-separator">
            <Text variant="body2">{separator}</Text>
          </Container>

          <Container variant="default" className="date-input-wrapper">
            <label
              htmlFor={endId}
              className="date-input-label"
            >
              <Text variant="body2">{endLabel}</Text>
              {required && <Text variant="caption" style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</Text>}
            </label>
            <DateInput
              id={endId}
              value={endValue}
              placeholder="Select end date"
              min={min}
              max={max}
              size={size}
              disabled={disabled}
              required={required}
              showPicker={showPickers}
              onChange={this.handleEndChange}
              onPickerClick={this.handleEndPickerClick}
              theme={this.props.theme}
            />
          </Container>
        </FormGroup>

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

export default DateRangeInput;
