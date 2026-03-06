/**
 * Data Button Component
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
import type { IDataButtonProps, IDataState, DataFetchCallback } from './interfaces/IButton.data';

/**
 * Data Button Component State
 */
interface IDataButtonState extends IBaseComponentState {
  /** Internal loading state for button operations */
  isInternalLoading?: boolean;
}

/**
 * Data Button Component - Single Responsibility: Data-Aware Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Completely decoupled from data fetching logic
 * - Receives abstract callback functions from external services
 * - Displays data state provided by external services
 * - Maintains perfect separation of concerns
 */
export class DataButton extends BaseClassComponent<IDataButtonProps, IDataButtonState> {
  static displayName = 'DataButton';

  private refreshIntervalId: NodeJS.Timeout | null = null;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDataButtonState> {
    return {
      isInternalLoading: false
    };
  }

  /**
   * Component did mount
   */
  public componentDidMount(): void {
    if (this.props.fetchOnMount && this.props.onDataFetch) {
      this.executeDataFetch();
    }

    if (this.props.autoRefresh && this.props.refreshInterval) {
      this.setupAutoRefresh();
    }
  }

  /**
   * Component did update
   */
  public componentDidUpdate(prevProps: IDataButtonProps): void {
    if (prevProps.autoRefresh !== this.props.autoRefresh ||
      prevProps.refreshInterval !== this.props.refreshInterval) {
      this.clearAutoRefresh();
      if (this.props.autoRefresh && this.props.refreshInterval) {
        this.setupAutoRefresh();
      }
    }
  }

  /**
   * Component will unmount
   */
  public componentWillUnmount(): void {
    this.clearAutoRefresh();
  }

  /**
   * Setup auto refresh (triggers external callback)
   */
  private setupAutoRefresh = (): void => {
    if (this.refreshIntervalId) {
      clearInterval(this.refreshIntervalId);
    }

    this.refreshIntervalId = setInterval(() => {
      if (this.props.onDataFetch) {
        this.executeDataFetch();
      }
    }, this.props.refreshInterval);
  };

  /**
   * Clear auto refresh
   */
  private clearAutoRefresh = (): void => {
    if (this.refreshIntervalId) {
      clearInterval(this.refreshIntervalId);
      this.refreshIntervalId = null;
    }
  };

  /**
   * Execute data fetch using abstract callback
   */
  private executeDataFetch = async (): Promise<void> => {
    const {
      onDataFetch,
      onDataFetchStart,
      onDataFetchComplete,
      onDataSuccess,
      onDataError,
      onDataUpdate,
      showDataLoading,
      disableOnDataLoading
    } = this.props;

    if (!onDataFetch) {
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
      const result = await onDataFetch();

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
   * Handle click with optional data fetch
   */
  private handleClick = async (event: React.MouseEvent<HTMLButtonElement>): Promise<void> => {
    const { onClick, fetchOnClick, onDataFetch } = this.props;

    // Execute data fetch if configured
    if (fetchOnClick && onDataFetch) {
      await this.executeDataFetch();
    }

    // Call original onClick
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle retry using external callback
   */
  private handleRetry = (): void => {
    const { onRetry, onDataFetch } = this.props;

    if (onRetry) {
      onRetry();
    } else if (onDataFetch) {
      this.executeDataFetch();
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
      <span className="button-loading-indicator">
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

    const canRetry = showRetryButton &&
      (dataState?.retryCount ?? 0) < (this.props.maxRetries ?? 3);

    return (
      <div className="button-error-message">
        <span>{error}</span>
        {canRetry && (
          <button
            className="button-retry-button"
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
      children,
      buttonVariant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      type = 'button',
      disabled = false,
      className = '',
      testId = '',
      theme,
      disableOnDataLoading,
      dataState
    } = this.props;

    const isLoading = this.getLoadingState();
    const hasError = !!this.getErrorState();
    const isDisabled = disabled || (disableOnDataLoading && isLoading);

    const buttonClasses = [
      'button',
      `button-${buttonVariant}`,
      `button-${size}`,
      fullWidth && 'button-full-width',
      rounded && 'button-rounded',
      outlined && 'button-outlined',
      gradient && 'button-gradient',
      isLoading && 'button-loading',
      hasError && 'button-error',
      dataState?.isAutoRefreshing && 'button-auto-refreshing',
      className
    ].filter(Boolean).join(' ');

    return (
      <div className="button-wrapper">
        <button
          className={buttonClasses}
          type={type}
          disabled={isDisabled}
          onClick={this.handleClick}
          data-testid={testId || 'data-button'}
          aria-busy={isLoading}
          aria-invalid={hasError}
        >
          {children}
          {this.renderLoadingIndicator()}
        </button>
        {this.renderErrorMessage()}
      </div>
    );
  }
}

export default DataButton;
