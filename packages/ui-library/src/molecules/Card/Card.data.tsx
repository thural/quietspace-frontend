/**
 * Data Card Component
 * 
 * Revolutionary atomic component with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IDataCardProps, ICardDataState, CardDataFetchCallback } from './interfaces/ICard.data';

/**
 * Data Card Component State
 */
interface IDataCardState extends IBaseComponentState {
  /** Internal loading state for card operations */
  isInternalLoading?: boolean;
}

/**
 * Data Card Component - Single Responsibility: Data-Aware Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Completely decoupled from data fetching logic
 * - Receives abstract callback functions from external services
 * - Displays data state provided by external services
 * - Maintains perfect separation of concerns
 */
export class DataCard extends BaseClassComponent<IDataCardProps, IDataCardState> {
  static displayName = 'DataCard';

  private refreshIntervalId: NodeJS.Timeout | null = null;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDataCardState> {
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
  public componentDidUpdate(prevProps: IDataCardProps): void {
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
      disableOnDataLoading,
      transformData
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

      // Transform data if needed
      const data = transformData ? transformData(result) : result;

      // Handle successful fetch
      if (onDataSuccess && data !== undefined) {
        onDataSuccess(data);
      }

      if (onDataUpdate && data !== undefined) {
        onDataUpdate(data);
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
  private handleClick = async (event: React.MouseEvent<HTMLDivElement>): Promise<void> => {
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
   * Handle hover with optional data fetch
   */
  private handleMouseEnter = async (event: React.MouseEvent<HTMLDivElement>): Promise<void> => {
    const { fetchOnHover, onDataFetch } = this.props;

    // Execute data fetch if configured
    if (fetchOnHover && onDataFetch) {
      await this.executeDataFetch();
    }

    // Note: onCardHoverEnter is not available in IDataCardProps
    // Users should extend with InteractiveCard for full hover functionality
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
    const { dataLoadingIndicator = 'spinner', renderLoading } = this.props;
    const isLoading = this.getLoadingState();

    if (!isLoading) {
      return null;
    }

    // Use custom loading renderer if provided
    if (renderLoading) {
      return renderLoading();
    }

    const indicators = {
      spinner: '⟳',
      skeleton: '▬▬▬',
      pulse: '◉◉◉',
      overlay: null
    };

    return (
      <div className="card-loading-overlay">
        <div className="card-loading-indicator">
          {dataLoadingIndicator === 'custom' ? null : indicators[dataLoadingIndicator]}
        </div>
      </div>
    );
  };

  /**
   * Render error message
   */
  private renderErrorMessage = (): ReactNode => {
    const error = this.getErrorState();
    const { showRetryButton, showDataError, dataState, renderError } = this.props;

    if (!error || showDataError === false) {
      return null;
    }

    // Use custom error renderer if provided
    if (renderError) {
      return renderError(error);
    }

    const canRetry = showRetryButton &&
      (dataState?.retryCount ?? 0) < (this.props.maxRetries ?? 3);

    return (
      <div className="card-error-message">
        <span>{error}</span>
        {canRetry && (
          <button
            className="card-retry-button"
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
   * Render data content
   */
  private renderDataContent = (): ReactNode => {
    const { data, renderData, children } = this.props;

    // Use custom data renderer if provided
    if (renderData && data !== undefined) {
      return renderData(data);
    }

    // Default rendering
    return children;
  };

  /**
   * Render content
   */
  protected renderContent(): ReactNode {
    const {
      cardVariant = 'default',
      title,
      subtitle,
      footer,
      header,
      image,
      imageAlt,
      imagePosition = 'top',
      radius = 'md',
      shadow = false,
      border = false,
      padding = 'md',
      disabled = false,
      className = '',
      testId = '',
      theme,
      disableOnDataLoading,
      dataState,
      animateDataChanges,
      dataChangeAnimationDuration = 300
    } = this.props;

    const isLoading = this.getLoadingState();
    const hasError = !!this.getErrorState();
    const isDisabled = disabled || (disableOnDataLoading && isLoading);

    const cardClasses = [
      'card',
      `card-${cardVariant}`,
      `card-radius-${radius}`,
      shadow && 'card-shadow',
      border && 'card-border',
      `card-padding-${padding}`,
      isLoading && 'card-loading',
      hasError && 'card-error',
      dataState?.isAutoRefreshing && 'card-auto-refreshing',
      animateDataChanges && 'card-animate-changes',
      isDisabled && 'card-disabled',
      className
    ].filter(Boolean).join(' ');

    const contentClasses = [
      'card-content',
      animateDataChanges && 'card-content-animate'
    ].filter(Boolean).join(' ');

    const animationStyle = animateDataChanges ? {
      transitionDuration: `${dataChangeAnimationDuration}ms`
    } : undefined;

    return (
      <div
        className={cardClasses}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        data-testid={testId || 'data-card'}
        aria-busy={isLoading}
        aria-invalid={hasError}
      >
        {/* Image */}
        {image && imagePosition === 'top' && (
          <div className="card-image card-image-top">
            <img src={image} alt={imageAlt || ''} />
          </div>
        )}

        {/* Header */}
        {(header || title || subtitle) && (
          <div className="card-header">
            {header || (
              <>
                {title && <div className="card-title">{title}</div>}
                {subtitle && <div className="card-subtitle">{subtitle}</div>}
              </>
            )}
          </div>
        )}

        {/* Content */}
        <div className={contentClasses} style={animationStyle}>
          {this.renderDataContent()}
        </div>

        {/* Footer */}
        {footer && (
          <div className="card-footer">
            {footer}
          </div>
        )}

        {/* Image Bottom */}
        {image && imagePosition === 'bottom' && (
          <div className="card-image card-image-bottom">
            <img src={image} alt={imageAlt || ''} />
          </div>
        )}

        {/* Loading Overlay */}
        {this.renderLoadingIndicator()}

        {/* Error Message */}
        {this.renderErrorMessage()}
      </div>
    );
  }
}

export default DataCard;
