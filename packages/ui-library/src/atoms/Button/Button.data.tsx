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
import type { IDataButtonProps } from './interfaces/IButton.data';

/**
 * Data Button Component State
 */
interface IDataButtonState extends IBaseComponentState {
  /** Current data */
  data?: any;
  
  /** Loading state */
  isLoading?: boolean;
  
  /** Data error state (different from base error) */
  dataError?: string | null;
  
  /** Retry count */
  retryCount?: number;
}

/**
 * Data Button Component - Single Responsibility: Data-Driven Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 */
export class DataButton extends BaseClassComponent<IDataButtonProps, IDataButtonState> {
  static displayName = 'DataButton';

  private retryTimeoutId: NodeJS.Timeout | null = null;
  private refreshIntervalId: NodeJS.Timeout | null = null;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDataButtonState> {
    return {
      data: null,
      isLoading: false,
      dataError: null,
      retryCount: 0
    };
  }

  /**
   * Component did mount
   */
  public componentDidMount(): void {
    if (this.props.fetchOnMount !== false) {
      this.fetchData();
    }

    if (this.props.autoRefresh && this.props.refreshInterval) {
      this.setupAutoRefresh();
    }
  }

  /**
   * Component did update
   */
  public componentDidUpdate(prevProps: IDataButtonProps): void {
    if (prevProps.dataSource !== this.props.dataSource) {
      this.fetchData();
    }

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
    this.clearRetryTimeout();
  }

  /**
   * Setup auto refresh
   */
  private setupAutoRefresh = (): void => {
    if (this.refreshIntervalId) {
      clearInterval(this.refreshIntervalId);
    }

    this.refreshIntervalId = setInterval(() => {
      this.fetchData();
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
   * Clear retry timeout
   */
  private clearRetryTimeout = (): void => {
    if (this.retryTimeoutId) {
      clearTimeout(this.retryTimeoutId);
      this.retryTimeoutId = null;
    }
  };

  /**
   * Fetch data
   */
  private fetchData = async (): Promise<void> => {
    const { 
      dataSource, 
      fetchMethod = 'GET', 
      headers = {}, 
      body,
      transformData,
      showDataLoading,
      disableOnDataLoading,
      onDataFetchStart,
      onDataSuccess,
      onDataError,
      onDataFetchComplete,
      onDataUpdate,
      retryOnError = false,
      maxRetries = 3,
      retryDelay = 1000
    } = this.props;

    if (!dataSource) {
      return;
    }

    // Call fetch start callback
    if (onDataFetchStart) {
      onDataFetchStart();
    }

    // Update loading state
    if (showDataLoading) {
      this.setState({ isLoading: true, dataError: null });
    }

    // Disable button if configured
    if (disableOnDataLoading) {
      this.setState({ isLoading: true });
    }

    try {
      const fetchOptions: RequestInit = {
        method: fetchMethod,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      };

      if (body && (fetchMethod === 'POST' || fetchMethod === 'PUT' || fetchMethod === 'PATCH')) {
        fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
      }

      const response = await fetch(dataSource, fetchOptions);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      let rawData = await response.json();
      
      // Transform data if needed
      const data = transformData ? transformData(rawData) : rawData;

      // Update state
      this.setState({
        data,
        isLoading: false,
        dataError: null,
        retryCount: 0
      });

      // Call callbacks
      if (onDataSuccess) {
        onDataSuccess(data);
      }
      if (onDataUpdate) {
        onDataUpdate(data);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      
      this.setState({
        dataError: errorMessage,
        isLoading: false,
        data: null
      });

      // Call error callback
      if (onDataError) {
        onDataError(error as Error);
      }

      // Retry logic
      if (retryOnError && this.state.retryCount! < maxRetries) {
        this.clearRetryTimeout();
        this.retryTimeoutId = setTimeout(() => {
          this.setState({ retryCount: this.state.retryCount! + 1 });
          this.fetchData();
        }, retryDelay);
      }
    } finally {
      // Call complete callback
      if (onDataFetchComplete) {
        onDataFetchComplete();
      }
    }
  };

  /**
   * Handle click with data fetch
   */
  private handleClick = async (event: React.MouseEvent<HTMLButtonElement>): Promise<void> => {
    const { onClick } = this.props;

    // Fetch data if data source is provided
    if (this.props.dataSource) {
      await this.fetchData();
    }

    // Call original onClick
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle retry
   */
  private handleRetry = (): void => {
    this.setState({ retryCount: 0 });
    this.fetchData();
  };

  /**
   * Render loading indicator
   */
  private renderLoadingIndicator = (): ReactNode => {
    const { isLoading, loadingIndicator = 'spinner' } = this.props;

    if (!isLoading) {
      return null;
    }

    return (
      <span className="button-loading-indicator">
        {loadingIndicator === 'spinner' && '⟳'}
        {loadingIndicator === 'dots' && '...'}
        {loadingIndicator === 'pulse' && '◉'}
        {loadingIndicator === 'skeleton' && '▬'}
      </span>
    );
  };

  /**
   * Render error message
   */
  private renderErrorMessage = (): ReactNode => {
    const { dataError } = this.state;
    const { retryOnError, maxRetries = 3 } = this.props;

    if (!dataError) {
      return null;
    }

    return (
      <div className="button-error-message">
        <span>{dataError}</span>
        {retryOnError && this.state.retryCount! < maxRetries && (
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
      disableOnDataLoading
    } = this.props;

    const { isLoading, dataError } = this.state;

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
      dataError && 'button-error',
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
