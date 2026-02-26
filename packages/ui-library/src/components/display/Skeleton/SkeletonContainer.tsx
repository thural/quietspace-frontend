/**
 * Skeleton Container Component
 * 
 * Enterprise container component that manages skeleton loading state and business logic.
 * Handles error boundaries, mounting state, and user interactions while keeping the
 * Skeleton component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Skeleton, { ISkeletonProps } from './Skeleton';

/**
 * Skeleton Container Props Interface
 */
export interface ISkeletonContainerProps extends Omit<ISkeletonProps, 'mounted' | 'hasError' | 'error' | 'errorInfo'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Error boundary fallback content */
  fallback?: ReactNode;
  /** Enable error boundary */
  enableErrorBoundary?: boolean;
  /** Auto-retry on error */
  autoRetry?: boolean;
  /** Retry delay in milliseconds */
  retryDelay?: number;
  /** Maximum retry attempts */
  maxRetries?: number;
}

/**
 * Skeleton Container State Interface
 */
export interface ISkeletonContainerState {
  mounted: boolean;
  hasError: boolean;
  error: Error | null;
  errorInfo: any;
  retryCount: number;
}

/**
 * Skeleton Container Component
 * 
 * Enterprise container component that manages all skeleton loading business logic
 * including error boundaries, mounting state, and retry logic.
 */
export class SkeletonContainer extends PureComponent<ISkeletonContainerProps, ISkeletonContainerState> {

  static defaultProps: Partial<ISkeletonContainerProps> = {
    variant: 'rectangular',
    size: 'md',
    visible: true,
    enableErrorBoundary: true,
    autoRetry: false,
    retryDelay: 1000,
    maxRetries: 3,
    testId: 'skeleton-container',
    className: '',
  };

  private retryTimer: NodeJS.Timeout | null = null;

  constructor(props: ISkeletonContainerProps) {
    super(props);
    
    this.state = {
      mounted: false,
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
  };

  /**
   * Error boundary catch
   */
  override componentDidCatch(error: Error, errorInfo: any): void {
    const { enableErrorBoundary, autoRetry, maxRetries, retryDelay } = this.props;
    const { retryCount } = this.state;

    if (!enableErrorBoundary) {
      throw error;
    }

    this.setState({
      hasError: true,
      error,
      errorInfo,
      retryCount: retryCount + 1
    });

    // Auto-retry logic
    if (autoRetry && retryCount < (maxRetries || 3)) {
      this.retryTimer = setTimeout(() => {
        this.setState({
          hasError: false,
          error: null,
          errorInfo: null
        });
      }, retryDelay || 1000);
    }
  }

  /**
   * Manual retry
   */
  public retry = (): void => {
    const { maxRetries } = this.props;
    const { retryCount } = this.state;

    if (retryCount < (maxRetries || 3)) {
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null
      });
    }
  };

  /**
   * Get current error state
   */
  public getError = (): Error | null => {
    return this.state.error;
  };

  /**
   * Get current retry count
   */
  public getRetryCount = (): number => {
    return this.state.retryCount;
  };

  /**
   * Check if can retry
   */
  public canRetry = (): boolean => {
    const { maxRetries } = this.props;
    const { retryCount } = this.state;
    return retryCount < (maxRetries || 3);
  };

  /**
   * Reset error state
   */
  public reset = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0
    });
  };

  /**
   * Render fallback content
   */
  private renderFallback = (): ReactNode => {
    const { fallback, autoRetry, maxRetries } = this.props;
    const { retryCount } = this.state;

    if (fallback) {
      return fallback;
    }

    return (
      <div className="skeleton-fallback">
        <div className="skeleton-fallback__content">
          <div className="skeleton-fallback__message">
            Failed to load skeleton
          </div>
          {autoRetry && retryCount < (maxRetries || 3) && (
            <div className="skeleton-fallback__retry">
              Retrying... ({retryCount}/{maxRetries})
            </div>
          )}
          {!autoRetry && this.canRetry() && (
            <button 
              className="skeleton-fallback__retry-button"
              onClick={this.retry}
            >
              Retry
            </button>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render Skeleton container
   */
  override render(): ReactNode {
    const { theme, testId, className, fallback, enableErrorBoundary, autoRetry, retryDelay, maxRetries, ...skeletonProps } = this.props;
    const { mounted, hasError, error, errorInfo } = this.state;

    if (!theme) {
      throw new Error('SkeletonContainer component requires a theme prop');
    }

    return (
      <div className="skeleton-container-wrapper">
        <Skeleton
          {...skeletonProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          hasError={hasError}
          error={error}
          errorInfo={errorInfo}
        />

        {/* Fallback Content */}
        {hasError && enableErrorBoundary && this.renderFallback()}
      </div>
    );
  }
}

export default SkeletonContainer;
