/**
 * Async State Component
 * 
 * Enterprise-grade async state molecule that provides unified
 * loading, error, empty, and success states across the UI library.
 * Eliminates duplicate state rendering implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import { LoadingState } from '../LoadingState';
import { ErrorState } from '../ErrorState';
import EmptyState from '../../organisms/notification/EmptyState';
import { createAsyncStateStyles, getAsyncStateAnimationStyles } from './styles';
import type {
  IAsyncStateProps,
  AsyncStateType,
  IAsyncStateLoading,
  IAsyncStateError,
  IAsyncStateEmpty,
  IAsyncStateSuccess
} from './interfaces';

/**
 * Async State Component State
 */
interface IAsyncStateState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  isMounted?: boolean;
}

/**
 * Async State Component
 * 
 * A reusable state molecule that provides consistent async
 * state management across the UI library. Follows atomic design
 * principles as a molecule component.
 */
export class AsyncState extends BaseClassComponent<IAsyncStateProps, IAsyncStateState> {
  static displayName = 'AsyncState';

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IAsyncStateProps> = {
    state: 'loading',
    loading: {
      message: 'Loading...',
      variant: 'default',
      size: 'md',
      showSpinner: true
    },
    error: {
      message: 'An error occurred',
      variant: 'default',
      size: 'md',
      showRetry: false,
      showDismiss: false
    },
    empty: {
      message: 'No data available'
    },
    success: {
      showAnimation: true
    }
  };

  /**
   * Get initial state for component
   */
  protected override getInitialState(): Partial<IAsyncStateState> {
    return {
      hasError: false,
      error: null,
      isMounted: false
    };
  }

  /**
   * Component did mount
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component will unmount
   */
  public override componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Render loading state
   */
  private renderLoadingState = (): ReactNode => {
    const { loading } = this.props;
    const theme = this.props.theme || {};

    if (loading?.skeleton) {
      return loading.skeleton;
    }

    return (
      <LoadingState
        theme={theme}
        message={loading?.message}
        variant={loading?.variant}
        size={loading?.size}
        showSpinner={loading?.showSpinner}
      />
    );
  };

  /**
   * Render error state
   */
  private renderErrorState = (): ReactNode => {
    const { error } = this.props;
    const theme = this.props.theme || {};

    return (
      <ErrorState
        theme={theme}
        message={error?.message || 'An error occurred'}
        title={error?.title}
        variant={error?.variant}
        size={error?.size}
        showRetry={error?.showRetry}
        retryText={error?.retryText}
        onRetry={error?.onRetry}
        showDismiss={error?.showDismiss}
        onDismiss={error?.onDismiss}
        actions={error?.actions}
      />
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): ReactNode => {
    const { empty } = this.props;
    const theme = this.props.theme || {};

    return (
      <EmptyState
        theme={theme}
        type="empty"
        title={empty?.title}
        description={empty?.message}
        icon={empty?.icon}
        actionText={empty?.action?.text}
        onAction={empty?.action?.onClick}
      />
    );
  };

  /**
   * Render success state
   */
  private renderSuccessState = (): ReactNode => {
    const { success, children } = this.props;
    const theme = this.props.theme || {};

    // If children are provided, render them
    if (children) {
      return children;
    }

    // Otherwise render success state
    if (success) {
      return (
        <EmptyState
          theme={theme}
          type="empty"
          title={success.title}
          description={success.message}
          icon={success.icon}
        />
      );
    }

    return children;
  };

  /**
   * Render custom state
   */
  private renderCustomState = (): ReactNode => {
    const { state, customRenderer } = this.props;

    if (customRenderer) {
      const config = {
        loading: this.props.loading,
        error: this.props.error,
        empty: this.props.empty,
        success: this.props.success
      };
      return customRenderer(state, config);
    }

    return null;
  };

  /**
   * Main render method
   */
  protected override renderContent(): ReactNode {
    const {
      state,
      className = '',
      testId,
      theme,
      customRenderer
    } = this.props;

    // Use custom renderer if provided
    if (customRenderer) {
      return this.renderCustomState();
    }

    const styles = createAsyncStateStyles(theme || {}, state);
    const animationStyles = getAsyncStateAnimationStyles(state);

    // Render based on state
    switch (state) {
      case 'loading':
        return (
          <div
            className={`async-state async-state-loading ${className} ${styles.container} ${styles.loading} ${styles.stateVariants.loading} ${animationStyles}`}
            data-testid={testId}
            role="status"
            aria-label="Loading"
          >
            {this.renderLoadingState()}
          </div>
        );

      case 'error':
        return (
          <div
            className={`async-state async-state-error ${className} ${styles.container} ${styles.error} ${styles.stateVariants.error} ${animationStyles}`}
            data-testid={testId}
            role="alert"
            aria-label="Error"
          >
            {this.renderErrorState()}
          </div>
        );

      case 'empty':
        return (
          <div
            className={`async-state async-state-empty ${className} ${styles.container} ${styles.empty} ${styles.stateVariants.empty} ${animationStyles}`}
            data-testid={testId}
            role="status"
            aria-label="No data"
          >
            {this.renderEmptyState()}
          </div>
        );

      case 'success':
        return (
          <div
            className={`async-state async-state-success ${className} ${styles.container} ${styles.success} ${styles.stateVariants.success} ${animationStyles}`}
            data-testid={testId}
            role="status"
            aria-label="Success"
          >
            {this.renderSuccessState()}
          </div>
        );

      default:
        return null;
    }
  }
}

export default AsyncState;
