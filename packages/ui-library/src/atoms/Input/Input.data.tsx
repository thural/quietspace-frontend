/**
 * Data Input Component
 * 
 * Revolutionary atomic component with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IDataInputProps, IInputDataState, InputDataFetchCallback } from './interfaces/IInput.data';

/**
 * Data Input Component State
 */
interface IDataInputState extends IBaseComponentState {
  /** Internal loading state for input operations */
  isInternalLoading?: boolean;

  /** Current input value */
  inputValue?: string | number;

  /** Debounced input value */
  debouncedValue?: string | number;

  /** Show suggestions dropdown */
  showSuggestions?: boolean;

  /** Selected suggestion index */
  selectedSuggestionIndex?: number;
}

/**
 * Data Input Component - Single Responsibility: Data-Aware Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Completely decoupled from data fetching logic
 * - Receives abstract callback functions from external services
 * - Displays data state provided by external services
 * - Maintains perfect separation of concerns
 */
export class DataInput extends BaseClassComponent<IDataInputProps, IDataInputState> {
  static displayName = 'DataInput';

  private debounceTimeoutId: NodeJS.Timeout | null = null;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDataInputState> {
    return {
      isInternalLoading: false,
      inputValue: '',
      debouncedValue: '',
      showSuggestions: false,
      selectedSuggestionIndex: -1
    };
  }

  /**
   * Component did update
   */
  public componentDidUpdate(prevProps: IDataInputProps, prevState: IDataInputState): void {
    const { value } = this.props;
    const { inputValue } = this.state;

    // Update internal value when prop changes
    if (value !== prevProps.value && value !== inputValue) {
      this.setState({ inputValue: value || '' });
    }

    // Trigger data fetch on debounced value change
    if (this.state.debouncedValue !== prevState.debouncedValue && this.props.autoFetch) {
      const currentValue = this.state.debouncedValue;
      if (currentValue !== undefined) {
        this.executeDataFetch(currentValue);
      }
    }
  }

  /**
   * Component will unmount
   */
  public componentWillUnmount(): void {
    if (this.debounceTimeoutId) {
      clearTimeout(this.debounceTimeoutId);
      this.debounceTimeoutId = null;
    }
  }

  /**
   * Execute data fetch using abstract callback
   */
  private executeDataFetch = async (value: string | number): Promise<void> => {
    const {
      onDataFetch,
      onDataFetchStart,
      onDataFetchComplete,
      onDataSuccess,
      onDataError,
      onDataUpdate,
      showDataLoading,
      disableOnDataLoading,
      minFetchLength = 3
    } = this.props;

    if (!onDataFetch || (typeof value === 'string' && value.length < minFetchLength)) {
      return;
    }

    // Call fetch start callback
    if (onDataFetchStart) {
      onDataFetchStart();
    }

    // Update internal loading state
    if (showDataLoading) {
      this.setState({ isInternalLoading: true });
    }

    try {
      // Execute abstract callback - completely decoupled
      const result = await onDataFetch(value);

      // Handle successful fetch
      if (onDataSuccess && result !== undefined) {
        onDataSuccess(result);
      }

      if (onDataUpdate && result !== undefined) {
        onDataUpdate(result);
      }

    } catch (error) {
      // Handle error from external service
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

      if (onDataError) {
        onDataError(errorMessage);
      }
    } finally {
      // Reset internal loading state
      if (showDataLoading) {
        this.setState({ isInternalLoading: false });
      }

      // Call complete callback
      if (onDataFetchComplete) {
        onDataFetchComplete();
      }
    }
  };

  /**
   * Handle input change with debouncing
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { value } = event.target;
    const { autoFetchDebounce = 300 } = this.props;

    // Update internal value
    this.setState({ inputValue: value, showSuggestions: true });

    // Debounce data fetch
    if (this.debounceTimeoutId) {
      clearTimeout(this.debounceTimeoutId);
    }

    this.debounceTimeoutId = setTimeout(() => {
      this.setState({ debouncedValue: value });
    }, autoFetchDebounce);
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { fetchOnFocus, onDataFetch } = this.props;

    // Fetch data on focus if configured
    if (fetchOnFocus && onDataFetch && this.state.inputValue) {
      this.executeDataFetch(this.state.inputValue);
    }
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { fetchOnBlur, onDataFetch } = this.props;

    // Hide suggestions on blur
    this.setState({ showSuggestions: false });

    // Fetch data on blur if configured
    if (fetchOnBlur && onDataFetch && this.state.inputValue) {
      this.executeDataFetch(this.state.inputValue);
    }
  };

  /**
   * Handle suggestion selection
   */
  private handleSuggestionSelect = (suggestion: string): void => {
    const { onSuggestionSelect } = this.props;

    // Update input value
    this.setState({
      inputValue: suggestion,
      debouncedValue: suggestion,
      showSuggestions: false
    });

    // Call suggestion select handler
    if (onSuggestionSelect) {
      onSuggestionSelect(suggestion);
    }
  };

  /**
   * Handle retry using external callback
   */
  private handleRetry = (): void => {
    const { onRetry, onDataFetch } = this.props;

    if (onRetry) {
      onRetry();
    } else if (onDataFetch && this.state.inputValue) {
      this.executeDataFetch(this.state.inputValue);
    }
  };

  /**
   * Get current loading state
   */
  private getLoadingState = (): boolean => {
    const { dataState, isLoading } = this.props;
    const { isInternalLoading } = this.state;

    return (
      isLoading ||
      isInternalLoading ||
      (dataState?.isLoading ?? false)
    );
  };

  /**
   * Get current error state
   */
  private getErrorState = (): string | null => {
    const { error } = this.props;
    const { dataState } = this.props;

    return error ?? dataState?.error ?? null;
  };

  /**
   * Render suggestions dropdown
   */
  private renderSuggestions = (): ReactNode => {
    const { showSuggestions, suggestions } = this.props;
    const { showSuggestions: shouldShow, inputValue } = this.state;

    if (!showSuggestions || !shouldShow || !suggestions || suggestions.length === 0) {
      return null;
    }

    // Filter suggestions based on input value
    const filteredSuggestions = suggestions.filter(suggestion =>
      typeof inputValue === 'string' &&
      suggestion.toLowerCase().includes(inputValue.toLowerCase())
    );

    if (filteredSuggestions.length === 0) {
      return null;
    }

    return (
      <div className="input-suggestions">
        {filteredSuggestions.map((suggestion, index) => (
          <div
            key={index}
            className="input-suggestion-item"
            onClick={() => this.handleSuggestionSelect(suggestion)}
          >
            {suggestion}
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render loading indicator
   */
  private renderLoadingIndicator = (): ReactNode => {
    const { dataLoadingIndicator = 'spinner' } = this.props;
    const isLoading = this.getLoadingState();

    if (!isLoading) {
      return null;
    }

    const indicators = {
      spinner: '⟳',
      dots: '...',
      pulse: '◉',
      skeleton: '▬',
      custom: null
    };

    return (
      <span className="input-loading-indicator">
        {dataLoadingIndicator === 'custom' ? null : indicators[dataLoadingIndicator]}
      </span>
    );
  };

  /**
   * Render error message
   */
  private renderErrorMessage = (): ReactNode => {
    const error = this.getErrorState();
    const { showRetryButton, showDataError, dataState } = this.props;

    if (!error || showDataError === false) {
      return null;
    }

    const canRetry = showRetryButton && (dataState?.retryCount ?? 0) < 3;

    return (
      <div className="input-error-message">
        <span>{error}</span>
        {canRetry && (
          <button
            className="input-retry-button"
            onClick={this.handleRetry}
            type="button"
          >
            Retry
          </button>
        )}
      </div>
    );
  };

  /**
   * Render content
   */
  protected renderContent(): ReactNode {
    const {
      inputVariant = 'outlined',
      inputType = 'text',
      placeholder,
      name,
      required = false,
      readOnly = false,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      autoFocus = false,
      multiline = false,
      rows,
      minHeight,
      startAdornment,
      endAdornment,
      disabled = false,
      className = '',
      testId = '',
      theme,
      disableOnDataLoading,
      dataState
    } = this.props;

    const { inputValue } = this.state;
    const isLoading = this.getLoadingState();
    const hasError = !!this.getErrorState();
    const isDisabled = disabled || (disableOnDataLoading && isLoading);

    const inputClasses = [
      'input',
      `input-${inputVariant}`,
      isLoading && 'input-loading',
      hasError && 'input-error',
      dataState?.isAutoRefreshing && 'input-auto-refreshing',
      className
    ].filter(Boolean).join(' ');

    const InputElement = multiline ? 'textarea' : 'input';

    return (
      <div className="input-wrapper">
        <div className="input-container">
          {startAdornment && (
            <div className="input-start-adornment">
              {startAdornment}
            </div>
          )}

          <InputElement
            className={inputClasses}
            type={multiline ? undefined : inputType}
            placeholder={placeholder}
            name={name}
            value={inputValue}
            required={required}
            readOnly={readOnly}
            maxLength={maxLength}
            minLength={minLength}
            pattern={pattern}
            autoComplete={autoComplete}
            autoFocus={autoFocus}
            rows={multiline ? rows : undefined}
            disabled={isDisabled}
            onChange={this.handleInputChange}
            onFocus={this.handleInputFocus}
            onBlur={this.handleInputBlur}
            data-testid={testId || 'data-input'}
            aria-busy={isLoading}
            aria-invalid={hasError}
            style={multiline && minHeight ? { minHeight } : undefined}
          />

          {endAdornment && (
            <div className="input-end-adornment">
              {endAdornment}
              {this.renderLoadingIndicator()}
            </div>
          )}
        </div>

        {this.renderSuggestions()}
        {this.renderErrorMessage()}
      </div>
    );
  }
}

export default DataInput;
