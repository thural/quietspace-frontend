/**
 * Data Modal Component
 * 
 * Revolutionary atomic component with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IDataModalProps, IModalDataState, ModalDataFetchCallback } from './interfaces/IModal.data';

/**
 * Data Modal Component State
 */
interface IDataModalState extends IBaseComponentState {
  /** Internal loading state for modal operations */
  isInternalLoading?: boolean;
}

/**
 * Data Modal Component - Single Responsibility: Data-Aware Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Completely decoupled from data fetching logic
 * - Receives abstract callback functions from external services
 * - Displays data state provided by external services
 * - Maintains perfect separation of concerns
 */
export class DataModal extends BaseClassComponent<IDataModalProps, IDataModalState> {
  static displayName = 'DataModal';

  private refreshIntervalId: NodeJS.Timeout | null = null;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDataModalState> {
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
  public componentDidUpdate(prevProps: IDataModalProps): void {
    const { open } = this.props;

    // Fetch data when modal opens
    if (open && !prevProps.open && this.props.fetchOnOpen && this.props.onDataFetch) {
      this.executeDataFetch();
    }

    // Handle auto-refresh changes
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
      transformData,
      closeOnDataSuccess,
      closeOnDataError,
      validateData,
      dataValidator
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
      let data = result;
      if (transformData) {
        data = transformData(result);
      }

      // Validate data if configured
      if (validateData && dataValidator) {
        const validationResult = dataValidator(data);
        if (validationResult !== true) {
          const errorMessage = typeof validationResult === 'string' ? validationResult : 'Data validation failed';
          if (onDataError) {
            onDataError(errorMessage);
          }
          return;
        }
      }

      // Handle successful fetch
      if (onDataSuccess && data !== undefined) {
        onDataSuccess(data);
      }

      if (onDataUpdate && data !== undefined) {
        onDataUpdate(data);
      }

      // Close modal on success if configured
      if (closeOnDataSuccess) {
        // Note: onClose is not available in IDataModalProps
        // Users should extend with InteractiveModal for full modal control
        console.log('Modal should close on data success');
      }

    } catch (error) {
      // Handle error from external service
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

      if (onDataError) {
        onDataError(errorMessage);
      }

      // Close modal on error if configured
      if (closeOnDataError) {
        // Note: onClose is not available in IDataModalProps
        // Users should extend with InteractiveModal for full modal control
        console.log('Modal should close on data error');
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
   * Handle modal open with optional data fetch
   */
  private handleOpen = (): void => {
    const { fetchOnOpen, onDataFetch } = this.props;

    // Execute data fetch if configured
    if (fetchOnOpen && onDataFetch) {
      this.executeDataFetch();
    }

    // Note: onOpen is not available in IDataModalProps
    // Users should extend with InteractiveModal for full modal control
    console.log('Modal opened');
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
   * Handle prefetch data
   */
  private handlePrefetch = async (): Promise<void> => {
    const { prefetchData, onDataFetch, prefetchDelay = 0 } = this.props;

    if (!prefetchData || !onDataFetch) {
      return;
    }

    if (prefetchDelay > 0) {
      setTimeout(() => {
        this.executeDataFetch();
      }, prefetchDelay);
    } else {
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
      overlay: null,
      backdrop: null
    };

    return (
      <div className="modal-loading-overlay">
        <div className="modal-loading-indicator">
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
      <div className="modal-error-message">
        <span>{error}</span>
        {canRetry && (
          <button
            className="modal-retry-button"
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
   * Render freshness indicator
   */
  private renderFreshnessIndicator = (): ReactNode => {
    const { showFreshnessIndicator, dataState, freshnessThreshold = 300000 } = this.props; // 5 minutes default

    if (!showFreshnessIndicator || !dataState?.data) {
      return null;
    }

    // Simple freshness check (would need timestamp in real implementation)
    const isFresh = true; // Placeholder logic

    return (
      <div className={`modal-freshness-indicator ${isFresh ? 'fresh' : 'stale'}`}>
        {isFresh ? '🟢 Fresh' : '🟡 Stale'}
      </div>
    );
  };

  /**
   * Render prefetch indicator
   */
  private renderPrefetchIndicator = (): ReactNode => {
    const { showPrefetchIndicator, prefetchIndicator } = this.props;

    if (!showPrefetchIndicator) {
      return null;
    }

    return (
      <div className="modal-prefetch-indicator">
        {prefetchIndicator || '⏳ Loading...'}
      </div>
    );
  };

  /**
   * Render content
   */
  protected renderContent(): ReactNode {
    const {
      modalVariant = 'default',
      modalSize = 'md',
      modalPosition = 'center',
      title,
      subtitle,
      footer,
      header,
      closable = true,
      backdrop = true,
      backdropClosable = true,
      escapeClosable = true,
      open = false,
      disabled = false,
      className = '',
      testId = '',
      theme,
      disableOnDataLoading,
      dataState,
      animateDataChanges,
      dataChangeAnimationDuration = 300,
      prefetchData,
      prefetchTrigger = 'onHover'
    } = this.props;

    const isLoading = this.getLoadingState();
    const hasError = !!this.getErrorState();
    const isDisabled = disabled || (disableOnDataLoading && isLoading);

    const modalClasses = [
      'modal',
      `modal-${modalVariant}`,
      `modal-${modalSize}`,
      `modal-${modalPosition}`,
      isLoading && 'modal-loading',
      hasError && 'modal-error',
      dataState?.isAutoRefreshing && 'modal-auto-refreshing',
      animateDataChanges && 'modal-animate-changes',
      isDisabled && 'modal-disabled',
      className
    ].filter(Boolean).join(' ');

    const contentClasses = [
      'modal-content',
      animateDataChanges && 'modal-content-animate'
    ].filter(Boolean).join(' ');

    const animationStyle = animateDataChanges ? {
      transitionDuration: `${dataChangeAnimationDuration}ms`
    } : undefined;

    // Setup prefetch handlers
    const prefetchHandlers = prefetchData ? {
      onMouseEnter: prefetchTrigger === 'onHover' ? this.handlePrefetch : undefined,
      onFocus: prefetchTrigger === 'onFocus' ? this.handlePrefetch : undefined
    } : {};

    return (
      <>
        {/* Backdrop */}
        {backdrop && open && (
          <div
            className="modal-backdrop"
            onClick={backdropClosable ? () => {
              // Note: onBackdropClick is not available in IDataModalProps
              // Users should extend with InteractiveModal for full modal control
              console.log('Backdrop clicked');
            } : undefined}
          />
        )}

        {/* Modal */}
        {open && (
          <div
            className={modalClasses}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? 'modal-title' : undefined}
            aria-describedby={subtitle ? 'modal-subtitle' : undefined}
            data-testid={testId || 'data-modal'}
            aria-busy={isLoading}
            aria-invalid={hasError}
            {...prefetchHandlers}
          >
            {/* Header */}
            {(header || title || subtitle || closable) && (
              <div className="modal-header">
                {header || (
                  <>
                    {title && <div id="modal-title" className="modal-title">{title}</div>}
                    {subtitle && <div id="modal-subtitle" className="modal-subtitle">{subtitle}</div>}
                  </>
                )}
                {closable && (
                  <button
                    className="modal-close-button"
                    onClick={() => {
                      // Note: onClose is not available in IDataModalProps
                      // Users should extend with InteractiveModal for full modal control
                      console.log('Close button clicked');
                    }}
                    aria-label="Close modal"
                  >
                    ×
                  </button>
                )}
              </div>
            )}

            {/* Content */}
            <div className={contentClasses} style={animationStyle}>
              {this.renderDataContent()}
            </div>

            {/* Footer */}
            {footer && (
              <div className="modal-footer">
                {footer}
              </div>
            )}

            {/* Loading Overlay */}
            {this.renderLoadingIndicator()}

            {/* Error Message */}
            {this.renderErrorMessage()}

            {/* Freshness Indicator */}
            {this.renderFreshnessIndicator()}

            {/* Prefetch Indicator */}
            {this.renderPrefetchIndicator()}
          </div>
        )}
      </>
    );
  }
}

export default DataModal;
