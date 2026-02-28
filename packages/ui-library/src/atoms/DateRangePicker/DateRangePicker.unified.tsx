/**
 * Unified DateRangePicker Component - Consolidated Implementation
 * 
 * Consolidates all date range picker implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - DateRangePicker.tsx (components/forms/DateRangePicker) - Pure component implementation
 * - DateRangePickerContainer.tsx (components/forms/DateRangePicker) - Container with state management
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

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
 * Enhanced DateRangePicker component props interface
 * Consolidated from all implementations
 */
export interface IDateRangePickerProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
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

  /** Whether validation is enabled */
  enableValidation?: boolean;

  /** Custom validation function */
  customValidation?: (dateRange: IDateRange) => { isValid: boolean; error?: string };

  /** Whether component is in loading state */
  loading?: boolean;

  /** Ref for component */
  ref?: RefObject<HTMLDivElement>;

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

  /** Validation change handler */
  onValidationChange?: (isValid: boolean, error?: string) => void;

  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;

  /** Form integration handler */
  onFormChange?: (name: string, value: IDateRange) => void;

  /** Field name for form integration */
  name?: string;

  /** Focus handlers */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

  /** Accessibility attributes */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * DateRangePicker component state interface
 */
export interface IDateRangePickerState {
  /** Whether component is mounted */
  mounted?: boolean;

  /** Current date range */
  dateRange?: IDateRange | null;

  /** Whether date range is valid */
  isValid?: boolean;

  /** Error message if validation fails */
  errorMessage?: string | null;

  /** Whether validation has been triggered */
  validationTriggered?: boolean;

  /** Whether component has error */
  hasError?: boolean;

  /** Whether component is focused */
  isFocused?: boolean;

  /** Loading state */
  isLoading?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified DateRangePicker Component - Forward Ref Wrapper
 */
const UnifiedDateRangePicker = React.forwardRef<HTMLDivElement, IDateRangePickerProps>(
  (
    {
      initialDateRange,
      dateRange,
      minDate,
      maxDate,
      variant = 'default',
      size = 'md',
      startLabel = 'Start Date',
      endLabel = 'End Date',
      showPresets = false,
      presets = [],
      disabled = false,
      enableValidation = true,
      customValidation,
      loading = false,
      className = '',
      testId = 'date-range-picker',
      onDateRangeChange,
      onStartDateChange,
      onEndDateChange,
      onPresetClick,
      onValidationChange,
      onAnalytics,
      onFormChange,
      name,
      onFocus,
      onBlur,
      ariaLabel,
      ariaDescribedBy,
      theme,
      ...rest
    },
    ref
  ) => {
    return (
      <DateRangePickerComponent
        ref={ref as any}
        initialDateRange={initialDateRange}
        dateRange={dateRange}
        minDate={minDate}
        maxDate={maxDate}
        variant={variant as DateRangePickerVariant}
        size={size as ComponentSize}
        startLabel={startLabel}
        endLabel={endLabel}
        showPresets={showPresets}
        presets={presets}
        disabled={disabled}
        enableValidation={enableValidation}
        customValidation={customValidation}
        loading={loading}
        className={className}
        testId={testId}
        onDateRangeChange={onDateRangeChange}
        onStartDateChange={onStartDateChange}
        onEndDateChange={onEndDateChange}
        onPresetClick={onPresetClick}
        onValidationChange={onValidationChange}
        onAnalytics={onAnalytics}
        onFormChange={onFormChange}
        name={name}
        onFocus={onFocus}
        onBlur={onBlur}
        ariaLabel={ariaLabel}
        ariaDescribedBy={ariaDescribedBy}
        theme={theme}
        {...rest}
      />
    );
  }
);

/**
 * Unified DateRangePicker Component Class
 * 
 * Enterprise-grade date range picker component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class DateRangePickerComponent extends PureComponent<IDateRangePickerProps, IDateRangePickerState> {
  static displayName = 'DateRangePicker';

  static defaultProps: Partial<IDateRangePickerProps> = {
    variant: 'default',
    size: 'md',
    startLabel: 'Start Date',
    endLabel: 'End Date',
    showPresets: false,
    presets: [],
    disabled: false,
    enableValidation: true,
    loading: false,
    className: '',
    testId: 'date-range-picker'
  };

  constructor(props: IDateRangePickerProps) {
    super(props);

    // Initialize with initial date range or current date range
    const initialRange = props.dateRange || props.initialDateRange || this.getDefaultDateRange();

    this.state = {
      mounted: false,
      dateRange: initialRange,
      isValid: true,
      errorMessage: null,
      validationTriggered: false,
      hasError: false,
      isFocused: false,
      isLoading: props.loading || false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle with validation
   */
  componentDidMount(): void {
    this.validateProps();
    this.setState({ mounted: true });
    this.validateDateRange(this.state.dateRange || null);
  }

  /**
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: IDateRangePickerProps): void {
    // Update date range if prop changed
    if (prevProps.dateRange !== this.props.dateRange) {
      this.setState({ dateRange: this.props.dateRange || null });
      this.validateDateRange(this.props.dateRange || null);
    }

    // Update loading state if prop changed
    if (prevProps.loading !== this.props.loading) {
      this.setState({ isLoading: this.props.loading || false });
    }

    // Revalidate when initial date range changes
    if (prevProps.initialDateRange !== this.props.initialDateRange && this.props.initialDateRange) {
      this.setState({ dateRange: this.props.initialDateRange });
      this.validateDateRange(this.props.initialDateRange);
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('DateRangePicker component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('DateRangePicker component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets default date range (last 7 days)
   * @returns {IDateRange} Default date range
   */
  private getDefaultDateRange = (): IDateRange => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 7);

    return { startDate, endDate };
  };

  /**
   * Validates date range
   * @param {IDateRange | null} dateRange - Date range to validate
   */
  private validateDateRange = (dateRange: IDateRange | null): void => {
    const { enableValidation, minDate, maxDate, customValidation, onValidationChange } = this.props;

    if (!enableValidation || !dateRange) {
      const newState = {
        isValid: true,
        errorMessage: null,
        hasError: false,
        validationTriggered: true
      };
      this.setState(newState);
      onValidationChange?.(true);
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

    const newState = {
      isValid,
      errorMessage,
      hasError: !isValid,
      validationTriggered: true
    };

    this.setState(newState);
    onValidationChange?.(isValid, errorMessage || undefined);
  };

  /**
   * Gets size value from ComponentSize
   * @param {ComponentSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ComponentSize): string => {
    const sizeMap: Record<ComponentSize, string> = {
      xs: '16px',
      sm: '20px',
      md: '24px',
      lg: '28px',
      xl: '32px'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Gets container styles
   * @returns {string} CSS styles for container
   */
  private getContainerStyles = (): string => {
    const theme = this.getTheme();
    const { variant = 'default', size = 'md', disabled } = this.props;
    const { isFocused, hasError } = this.state;

    return css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.md};
      position: relative;
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};
      
      ${hasError && css`
        color: ${theme.colors.semantic.error};
      `}
      
      ${isFocused && !disabled && css`
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
        border-radius: ${theme.radius.md};
      `}
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border: 2px solid currentColor;
      }
    `;
  };

  /**
   * Gets input container styles
   * @returns {string} CSS styles for input container
   */
  private getInputContainerStyles = (): string => {
    const theme = this.getTheme();

    return css`
      display: flex;
      gap: ${theme.spacing.md};
      align-items: flex-start;
      flex-wrap: wrap;
    `;
  };

  /**
   * Gets input wrapper styles
   * @returns {string} CSS styles for input wrapper
   */
  private getInputWrapperStyles = (): string => {
    const theme = this.getTheme();
    const { variant = 'default' } = this.props;
    const { hasError } = this.state;

    const variantMap: Record<DateRangePickerVariant, string> = {
      default: css`
        border: 1px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background.primary};
        
        &:focus-within {
          border-color: ${theme.colors.brand[500]};
          box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
        }
      `,

      outlined: css`
        border: 2px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        background-color: transparent;
        
        &:focus-within {
          border-color: ${theme.colors.brand[500]};
          box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
        }
      `,

      filled: css`
        border: 1px solid transparent;
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background.secondary};
        
        &:focus-within {
          border-color: ${theme.colors.brand[500]};
          background-color: ${theme.colors.background.primary};
        }
      `,

      minimal: css`
        border: none;
        border-radius: ${theme.radius.sm};
        background-color: transparent;
        
        &:focus-within {
          background-color: ${theme.colors.background.secondary};
        }
      `
    };

    return css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
      flex: 1;
      ${variantMap[variant]}
      ${hasError && css`
        border-color: ${theme.colors.semantic.error} !important;
        
        &:focus-within {
          border-color: ${theme.colors.semantic.error} !important;
          box-shadow: 0 0 0 2px ${theme.colors.semantic.error} !important;
        }
      `}
      
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    `;
  };

  /**
   * Gets label styles
   * @returns {string} CSS styles for labels
   */
  private getLabelStyles = (): string => {
    const theme = this.getTheme();
    const { disabled } = this.props;

    return css`
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${disabled ? theme.colors.text.secondary : theme.colors.text.primary};
      margin-bottom: ${theme.spacing.xs};
      
      &:not(:first-child) {
        margin-top: ${theme.spacing.sm};
      }
    `;
  };

  /**
   * Gets input styles
   * @returns {string} CSS styles for inputs
   */
  private getInputStyles = (): string => {
    const theme = this.getTheme();
    const { disabled } = this.props;

    return css`
      width: 100%;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      border: none;
      background: transparent;
      font-size: ${theme.typography.fontSize.base};
      color: ${theme.colors.text.primary};
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      
      &:focus {
        outline: none;
      }
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
      
      &::-webkit-calendar-picker-indicator {
        cursor: ${disabled ? 'not-allowed' : 'pointer'};
      }
    `;
  };

  /**
   * Gets preset container styles
   * @returns {string} CSS styles for preset container
   */
  private getPresetContainerStyles = (): string => {
    const theme = this.getTheme();

    return css`
      display: flex;
      flex-wrap: wrap;
      gap: ${theme.spacing.sm};
      margin-top: ${theme.spacing.md};
    `;
  };

  /**
   * Gets preset button styles
   * @returns {string} CSS styles for preset buttons
   */
  private getPresetButtonStyles = (): string => {
    const theme = this.getTheme();
    const { disabled } = this.props;

    return css`
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.sm};
      background-color: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.sm};
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.brand[500]};
        color: ${theme.colors.text.inverse};
        border-color: ${theme.colors.brand[500]};
      }
      
      &:active:not(:disabled) {
        transform: translateY(1px);
      }
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
    `;
  };

  /**
   * Gets summary styles
   * @returns {string} CSS styles for summary
   */
  private getSummaryStyles = (): string => {
    const theme = this.getTheme();

    return css`
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      background-color: ${theme.colors.background.secondary};
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      margin-top: ${theme.spacing.md};
    `;
  };

  /**
   * Gets error styles
   * @returns {string} CSS styles for error
   */
  private getErrorStyles = (): string => {
    const theme = this.getTheme();

    return css`
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      background-color: ${theme.colors.semantic.error}20;
      border: 1px solid ${theme.colors.semantic.error};
      border-radius: ${theme.radius.sm};
      color: ${theme.colors.semantic.error};
      font-size: ${theme.typography.fontSize.sm};
      margin-top: ${theme.spacing.sm};
    `;
  };

  /**
   * Gets loading styles
   * @returns {string} CSS styles for loading state
   */
  private getLoadingStyles = (): string => {
    if (!this.state.isLoading) return '';

    return css`
      opacity: 0.6;
      pointer-events: none;
      
      &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        border: 2px solid ${this.getTheme().colors.text.secondary};
        border-top-color: transparent;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: spin 1s linear infinite;
      }
      
      @keyframes spin {
        to {
          transform: translate(-50%, -50%) rotate(360deg);
        }
      }
    `;
  };

  /**
   * Format date for input
   * @param {Date} date - Date to format
   * @returns {string} Formatted date string
   */
  private formatDateForInput = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  /**
   * Handle start date change
   * @param {ChangeEvent} event - Change event
   */
  private handleStartDateChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onStartDateChange, onDateRangeChange, onAnalytics, onFormChange, name } = this.props;
    const { dateRange: currentRange } = this.state;

    const date = new Date(event.target.value);
    const newDateRange: IDateRange = {
      startDate: date,
      endDate: currentRange ? currentRange.endDate : date
    };

    this.setState({ dateRange: newDateRange });
    this.validateDateRange(newDateRange);

    // Call handlers
    onStartDateChange?.(date);
    onDateRangeChange?.(newDateRange);

    if (onAnalytics) {
      onAnalytics('date_range_start_change', {
        timestamp: new Date(),
        startDate: date,
        endDate: newDateRange.endDate,
        fieldName: name
      });
    }

    if (onFormChange && name) {
      onFormChange(name, newDateRange);
    }
  };

  /**
   * Handle end date change
   * @param {ChangeEvent} event - Change event
   */
  private handleEndDateChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onEndDateChange, onDateRangeChange, onAnalytics, onFormChange, name } = this.props;
    const { dateRange: currentRange } = this.state;

    const date = new Date(event.target.value);
    const newDateRange: IDateRange = {
      startDate: currentRange ? currentRange.startDate : date,
      endDate: date
    };

    this.setState({ dateRange: newDateRange });
    this.validateDateRange(newDateRange);

    // Call handlers
    onEndDateChange?.(date);
    onDateRangeChange?.(newDateRange);

    if (onAnalytics) {
      onAnalytics('date_range_end_change', {
        timestamp: new Date(),
        startDate: newDateRange.startDate,
        endDate: date,
        fieldName: name
      });
    }

    if (onFormChange && name) {
      onFormChange(name, newDateRange);
    }
  };

  /**
   * Handle preset click
   * @param {IDateRangePreset} preset - Preset to apply
   */
  private handlePresetClick = (preset: IDateRangePreset): void => {
    const { onPresetClick, onDateRangeChange, onAnalytics, onFormChange, name } = this.props;

    this.setState({ dateRange: preset });
    this.validateDateRange(preset);

    // Call handlers
    onPresetClick?.(preset);
    onDateRangeChange?.(preset);

    if (onAnalytics) {
      onAnalytics('date_range_preset_click', {
        timestamp: new Date(),
        presetLabel: preset.label,
        startDate: preset.startDate,
        endDate: preset.endDate,
        fieldName: name
      });
    }

    if (onFormChange && name) {
      onFormChange(name, preset);
    }
  };

  /**
   * Handle focus events
   * @param {React.FocusEvent} event - Focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.setState({ isFocused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handle blur events
   * @param {React.FocusEvent} event - Blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.setState({ isFocused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Renders date inputs
   * @returns {ReactNode} Date input elements
   */
  private renderDateInputs = (): ReactNode => {
    const { startLabel, endLabel, disabled, minDate, maxDate } = this.props;
    const { dateRange } = this.state;

    return (
      <div className={this.getInputContainerStyles()}>
        <div className={this.getInputWrapperStyles()}>
          <label className={this.getLabelStyles()}>
            {startLabel}
          </label>
          <input
            type="date"
            className={this.getInputStyles()}
            value={dateRange ? this.formatDateForInput(dateRange.startDate) : ''}
            min={minDate ? this.formatDateForInput(minDate) : undefined}
            max={maxDate ? this.formatDateForInput(maxDate) : undefined}
            disabled={disabled}
            onChange={this.handleStartDateChange}
            aria-label={startLabel}
          />
        </div>

        <div className={this.getInputWrapperStyles()}>
          <label className={this.getLabelStyles()}>
            {endLabel}
          </label>
          <input
            type="date"
            className={this.getInputStyles()}
            value={dateRange ? this.formatDateForInput(dateRange.endDate) : ''}
            min={minDate ? this.formatDateForInput(minDate) : undefined}
            max={maxDate ? this.formatDateForInput(maxDate) : undefined}
            disabled={disabled}
            onChange={this.handleEndDateChange}
            aria-label={endLabel}
          />
        </div>
      </div>
    );
  };

  /**
   * Renders preset buttons
   * @returns {ReactNode} Preset button elements
   */
  private renderPresets = (): ReactNode => {
    const { presets, disabled } = this.props;

    if (!presets || presets.length === 0) {
      return null;
    }

    return (
      <div className={this.getPresetContainerStyles()}>
        {presets.map((preset, index) => (
          <button
            key={index}
            className={this.getPresetButtonStyles()}
            onClick={() => this.handlePresetClick(preset)}
            disabled={disabled}
            type="button"
          >
            {preset.label}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Renders date range summary
   * @returns {ReactNode} Summary element
   */
  private renderSummary = (): ReactNode => {
    const { dateRange } = this.state;

    if (!dateRange) {
      return null;
    }

    const duration = Math.ceil((dateRange.endDate.getTime() - dateRange.startDate.getTime()) / (1000 * 60 * 60 * 24));

    return (
      <div className={this.getSummaryStyles()}>
        <span>
          {dateRange.startDate.toLocaleDateString()} - {dateRange.endDate.toLocaleDateString()}
        </span>
        <span>
          ({duration} days)
        </span>
      </div>
    );
  };

  /**
   * Renders error message
   * @returns {ReactNode} Error element
   */
  private renderError = (): ReactNode => {
    const { errorMessage, hasError } = this.state;

    if (!hasError || !errorMessage) {
      return null;
    }

    return (
      <div className={this.getErrorStyles()}>
        {errorMessage}
      </div>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered date range picker element
   */
  render(): React.ReactNode {
    const {
      className = '',
      testId = 'date-range-picker',
      theme,
      showPresets,
      disabled,
      ...rest
    } = this.props;

    const { mounted, isLoading } = this.state;

    // Get theme for styling
    const dateRangeTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      containerStyles,
      this.getLoadingStyles(),
      className
    ].filter(Boolean).join(' ');

    if (!mounted) {
      return (
        <div
          className={combinedClassName}
          data-testid={testId}
          {...rest}
        >
          <div className="loading-placeholder">Loading...</div>
        </div>
      );
    }

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        {...rest}
      >
        {this.renderDateInputs()}

        {showPresets && this.renderPresets()}

        {this.renderSummary()}

        {this.renderError()}
      </div>
    );
  }
}

// Set display names for debugging
UnifiedDateRangePicker.displayName = 'DateRangePicker';
DateRangePickerComponent.displayName = 'DateRangePicker';

export default UnifiedDateRangePicker;
export { UnifiedDateRangePicker as DateRangePicker };
