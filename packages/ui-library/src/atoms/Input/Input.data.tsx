/**
 * Data Input Component - Data Extension
 * 
 * Following hybrid component architecture principles:
 * - Extends BaseInput for universal functionality
 * - Adds data-specific state and behavior
 * - Uses generic inheritance with zero type casting
 * - Reuses base functionality through super calls
 * - Enterprise data decoupling with abstract callbacks
 * - Perfect type safety throughout
 * 
 * Data Features Added:
 * - State: inputValue, debouncedValue, showSuggestions, selectedSuggestionIndex
 * - Logic: Debounced fetching, suggestion handling, retry logic
 * - UI: Suggestions dropdown, loading indicators, error messages
 * - Events: Data callbacks, suggestion selection, retry handling
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Final Hybrid Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseInput, type IBaseInputState } from './Input.base';
import type { IDataInputProps, IInputDataState, InputDataFetchCallback } from './interfaces/IInput.data';

/**
 * Data Input Component State - Extension
 * Following hybrid architecture: Extend base state with data-specific features
 */
export interface IDataInputState extends IBaseInputState {
  /** Current input value for data operations */
  inputValue: string | number;

  /** Debounced input value for data fetching */
  debouncedValue: string | number;

  /** Whether to show suggestions dropdown */
  showSuggestions: boolean;

  /** Selected suggestion index */
  selectedSuggestionIndex: number;

  /** Whether data fetching is in progress */
  isDataFetching: boolean;

  /** Data cache for performance */
  dataCache: Map<string | number, any>;

  /** Cache timestamps */
  cacheTimestamps: Map<string | number, number>;
}

/**
 * Data Input Component - Data Extension (Generic)
 * Following hybrid architecture: Generic inheritance with zero type casting
 */
export class DataInput extends BaseInput<IDataInputProps, IDataInputState> {
  static displayName = 'DataInput';

  private debounceTimeoutId: NodeJS.Timeout | null = null;

  /**
   * Extended state initialization
   * Following hybrid architecture: Merge with super.getInitialState()
   */
  protected getInitialState(): Partial<IDataInputState> {
    return {
      ...super.getInitialState(), // ✅ Reuse base state
      inputValue: '',
      debouncedValue: '',
      showSuggestions: false,
      selectedSuggestionIndex: -1,
      isDataFetching: false,
      dataCache: new Map(),
      cacheTimestamps: new Map()
    };
  }

  /**
   * Component did update for prop changes
   * Following hybrid architecture: Handle external data changes
   */
  public componentDidUpdate(prevProps: IDataInputProps, prevState: IDataInputState): void {
    const { value, dataState } = this.props; // ✅ Properly typed!
    const { inputValue } = this.state; // ✅ Properly typed!

    // Update internal value when prop changes
    if (value !== prevProps.value && value !== inputValue) {
      this.setState({ inputValue: value || '' }); // ✅ Automatically typed!
    }

    // Handle external data state changes
    if (dataState !== prevProps.dataState) {
      this.handleExternalDataStateChange(dataState);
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
   * Component will unmount cleanup
   * Following hybrid architecture: Proper cleanup
   */
  public componentWillUnmount(): void {
    if (this.debounceTimeoutId) {
      clearTimeout(this.debounceTimeoutId);
      this.debounceTimeoutId = null;
    }
    super.componentWillUnmount?.();
  }

  /**
   * Handle external data state changes
   * Following hybrid architecture: External state management
   */
  private handleExternalDataStateChange = (dataState: IInputDataState | undefined): void => {
    if (!dataState) return;

    const { isLoading, error, data, retryCount } = dataState; // ✅ Properly typed!

    // Update internal state based on external state
    this.setState({
      isDataFetching: isLoading ?? false,
      // Note: We don't update inputValue here as it's controlled by the input itself
    }); // ✅ Automatically typed!

    // Call appropriate callbacks
    if (error && this.props.onDataError) {
      this.props.onDataError(error);
    }

    if (data && this.props.onDataSuccess) {
      this.props.onDataSuccess(data);
    }

    if (data && this.props.onDataUpdate) {
      this.props.onDataUpdate(data);
    }
  };

  /**
   * Execute data fetch using abstract callback
   * Following hybrid architecture: Enterprise data decoupling
   */
  private executeDataFetch = async (value: string | number): Promise<void> => {
    const {
      onDataFetch,
      onDataFetchStart,
      onDataFetchComplete,
      onDataSuccess,
      onDataError,
      onDataUpdate,
      showDataLoading = true,
      disableOnDataLoading = false,
      minFetchLength = 3,
      cacheData = false,
      cacheTimeout = 300000 // 5 minutes default
    } = this.props; // ✅ Properly typed!

    if (!onDataFetch || (typeof value === 'string' && value.length < minFetchLength)) {
      return;
    }

    // Check cache first
    if (cacheData) {
      const cachedData = this.getCachedData(value, cacheTimeout);
      if (cachedData !== null) {
        if (onDataSuccess) {
          onDataSuccess(cachedData);
        }
        if (onDataUpdate) {
          onDataUpdate(cachedData);
        }
        return;
      }
    }

    // Call fetch start callback
    if (onDataFetchStart) {
      onDataFetchStart();
    }

    // Update internal loading state
    if (showDataLoading) {
      this.setState({
        isDataFetching: true,
        isDisabled: disableOnDataLoading ? true : this.state.isDisabled
      }); // ✅ Automatically typed!
    }

    try {
      // Execute abstract callback - completely decoupled
      const result = await onDataFetch(value);

      // Cache the result
      if (cacheData) {
        this.setCachedData(value, result);
      }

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
        this.setState({
          isDataFetching: false,
          isDisabled: disableOnDataLoading ? false : this.state.isDisabled
        }); // ✅ Automatically typed!
      }

      // Call complete callback
      if (onDataFetchComplete) {
        onDataFetchComplete();
      }
    }
  };

  /**
   * Get cached data if valid
   * Following hybrid architecture: Performance optimization
   */
  private getCachedData = (key: string | number, timeout: number): any => {
    const { dataCache, cacheTimestamps } = this.state; // ✅ Properly typed!

    const cachedData = dataCache.get(key);
    const timestamp = cacheTimestamps.get(key);

    if (cachedData !== undefined && timestamp !== undefined) {
      const now = Date.now();
      if (now - timestamp < timeout) {
        return cachedData;
      } else {
        // Cache expired, remove it
        dataCache.delete(key);
        cacheTimestamps.delete(key);
      }
    }

    return null;
  };

  /**
   * Set cached data with timestamp
   * Following hybrid architecture: Performance optimization
   */
  private setCachedData = (key: string | number, data: any): void => {
    const { dataCache, cacheTimestamps } = this.state; // ✅ Properly typed!

    dataCache.set(key, data);
    cacheTimestamps.set(key, Date.now());

    this.setState({ dataCache, cacheTimestamps }); // ✅ Automatically typed!
  };

  /**
   * Handle change event with debouncing
   * Following hybrid architecture: Add data logic before base change
   */
  protected handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const value = event.target.value;
    const {
      autoFetchDebounce = 300,
      fetchOnChange,
      clearCacheOnNewInput = false
    } = this.props; // ✅ Properly typed!

    // Update internal value
    this.setState({
      inputValue: value,
      showSuggestions: true
    }); // ✅ Automatically typed!

    // Clear cache if configured
    if (clearCacheOnNewInput) {
      this.setState({
        dataCache: new Map(),
        cacheTimestamps: new Map()
      }); // ✅ Automatically typed!
    }

    // Debounce data fetch
    if (this.debounceTimeoutId) {
      clearTimeout(this.debounceTimeoutId);
    }

    this.debounceTimeoutId = setTimeout(() => {
      this.setState({ debouncedValue: value }); // ✅ Automatically typed!
    }, autoFetchDebounce);

    // Immediate fetch if configured
    if (fetchOnChange && this.props.onDataFetch) {
      this.executeDataFetch(value);
    }

    // Reuse base change handling - call public base method
    this.baseHandleChange(event); // ✅ Works with generic inheritance!
  };

  /**
   * Handle focus event with data fetching
   * Following hybrid architecture: Add data logic before base focus
   */
  protected handleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { fetchOnFocus, onDataFetch } = this.props; // ✅ Properly typed!

    // Fetch data on focus if configured
    if (fetchOnFocus && onDataFetch && this.state.inputValue) {
      this.executeDataFetch(this.state.inputValue);
    }

    // Reuse base focus handling - call public base method
    this.baseHandleFocus(event); // ✅ Works with generic inheritance!
  };

  /**
   * Handle blur event with data fetching
   * Following hybrid architecture: Add data logic before base blur
   */
  protected handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { fetchOnBlur, onDataFetch } = this.props; // ✅ Properly typed!

    // Hide suggestions on blur
    this.setState({ showSuggestions: false }); // ✅ Automatically typed!

    // Fetch data on blur if configured
    if (fetchOnBlur && onDataFetch && this.state.inputValue) {
      this.executeDataFetch(this.state.inputValue);
    }

    // Reuse base blur handling - call public base method
    this.baseHandleBlur(event); // ✅ Works with generic inheritance!
  };

  /**
   * Handle suggestion selection
   * Following hybrid architecture: Suggestion-specific logic
   */
  private handleSuggestionSelect = (suggestion: string): void => {
    const { onSuggestionSelect } = this.props; // ✅ Properly typed!

    // Update input value
    this.setState({
      inputValue: suggestion,
      debouncedValue: suggestion,
      showSuggestions: false
    }); // ✅ Automatically typed!

    // Call suggestion select handler
    if (onSuggestionSelect) {
      onSuggestionSelect(suggestion);
    }
  };

  /**
   * Handle retry using external callback
   * Following hybrid architecture: Retry logic
   */
  private handleRetry = (): void => {
    const { onRetry, onDataFetch } = this.props; // ✅ Properly typed!

    if (onRetry) {
      onRetry();
    } else if (onDataFetch && this.state.inputValue) {
      this.executeDataFetch(this.state.inputValue);
    }
  };

  /**
   * Get current loading state
   * Following hybrid architecture: Combined loading state
   */
  private getLoadingState = (): boolean => {
    const { dataState, isLoading } = this.props; // ✅ Properly typed!
    const { isDataFetching, isLoading: baseLoading } = this.state; // ✅ Properly typed!

    return (
      isLoading ||
      baseLoading ||
      isDataFetching ||
      (dataState?.isLoading ?? false)
    );
  };

  /**
   * Get current error state
   * Following hybrid architecture: Combined error state
   */
  private getErrorState = (): string | null => {
    const { error } = this.props; // ✅ Properly typed!
    const { dataState } = this.props; // ✅ Properly typed!

    return error ?? dataState?.error ?? null;
  };

  /**
   * Render suggestions dropdown
   * Following hybrid architecture: Suggestions UI
   */
  private renderSuggestions = (): ReactNode => {
    const { showSuggestions, suggestions } = this.props; // ✅ Properly typed!
    const { showSuggestions: shouldShow, inputValue, selectedSuggestionIndex } = this.state; // ✅ Properly typed!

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
            className={`input-suggestion-item ${index === selectedSuggestionIndex ? 'selected' : ''}`}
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
   * Following hybrid architecture: Loading UI
   */
  private renderLoadingIndicator = (): ReactNode => {
    const { dataLoadingIndicator = 'spinner' } = this.props; // ✅ Properly typed!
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
   * Following hybrid architecture: Error UI
   */
  private renderErrorMessage = (): ReactNode => {
    const error = this.getErrorState();
    const { showRetryButton = true, showDataError = true, dataState } = this.props; // ✅ Properly typed!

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
   * Get base classes with data styling
   * Following hybrid architecture: Extend base classes with data
   */
  protected getBaseClasses(): string {
    const baseClasses = super.getBaseClasses(); // ✅ Reuse base classes
    const { dataState } = this.props; // ✅ Properly typed!
    const { isDataFetching } = this.state; // ✅ Properly typed!

    const dataClasses = [
      isDataFetching && 'input-data-fetching',
      this.getErrorState() && 'input-data-error',
      dataState?.isAutoRefreshing && 'input-auto-refreshing'
    ].filter(Boolean).join(' ');

    return `${baseClasses} ${dataClasses}`.trim();
  }

  /**
   * Render data input content
   * Following hybrid architecture: Reuse base render with data additions
   */
  protected renderContent(): ReactNode {
    const baseRender = super.renderContent(); // Reuse base render
    const { disableOnDataLoading = false } = this.props; // Properly typed!
    const { isDataFetching } = this.state; // Properly typed!

    const isLoading = this.getLoadingState();
    const isDisabled = this.state.isDisabled || (disableOnDataLoading && isLoading);

    // Simplified approach - wrap base render with data-specific container
    return (
      <div className="input-data-container">
        <div className={`input-data-wrapper ${isDisabled ? 'disabled' : ''} ${isLoading ? 'loading' : ''}`}>
          {baseRender}
        </div>
        
        {this.renderSuggestions()}
        {this.renderErrorMessage()}
        {this.renderLoadingIndicator()}
      </div>
    );
  }
}

export default DataInput;
