/**
 * PureConditional Component - Enterprise Class-Based Implementation
 * 
 * Pure UI utility component for conditional rendering with no business logic.
 * Follows enterprise patterns with theme integration and prop injection.
 * 
 * Key characteristics:
 * - No business logic or service imports
 * - All data and conditions injected via props
 * - Theme tokens required for styling
 * - Pure UI rendering only
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPureConditionalProps,
  IPureConditionalState
} from './interfaces/IPureConditional';
import {
  createConditionalStyles,
  container,
  wrapper,
  content
} from './styles/PureConditional.styles';

import Container from '../../layout/Container';
import { Text } from '../../typography/Text';
import { LoadingSpinner } from '../../feedback/LoadingSpinner';

/**
 * PureConditional class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All conditional logic is handled by the parent container.
 */
class PureConditional extends PureComponent<IPureConditionalProps, IPureConditionalState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureConditionalProps> = {
    fallback: null,
    showLoading: false,
    showEmpty: false,
    className: '',
    testId: 'pure-conditional'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureConditionalProps} props - Component props
   */
  constructor(props: IPureConditionalProps) {
    super(props);

    this.state = {
      hasError: false,
      errorMessage: null
    };

    // Explicit method binding for enterprise patterns
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IPureConditionalProps): void {
    // Handle condition changes
    if (prevProps.condition !== this.props.condition) {
      this.setState({ hasError: false, errorMessage: null });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PureConditional: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.setState({ hasError: false, errorMessage: null });

    // Notify parent of retry request
    if (this.props.onRetry) {
      this.props.onRetry();
    }
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme, loadingText, loadingComponent } = this.props;

    if (loadingComponent) {
      return loadingComponent;
    }

    return (
      <Container variant="default" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.lg,
        minHeight: '100px'
      }}>
        <LoadingSpinner size="sm" />
        {loadingText && (
          <Text variant="body2" color="secondary" style={{ marginLeft: theme.spacing.sm }}>
            {loadingText}
          </Text>
        )}
      </Container>
    );
  }

  /**
   * Renders empty state
   * @returns {ReactNode} Empty state component
   */
  private renderEmpty(): ReactNode {
    const { theme, emptyText, emptyComponent } = this.props;

    if (emptyComponent) {
      return emptyComponent;
    }

    return (
      <Container variant="default" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.xl,
        minHeight: '100px'
      }}>
        <Text variant="body2" color="secondary">
          {emptyText || 'No data available'}
        </Text>
      </Container>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme, error, errorComponent, showRetry } = this.props;

    if (errorComponent) {
      return errorComponent;
    }

    return (
      <Container variant="default" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: theme.spacing.md,
        padding: theme.spacing.xl,
        minHeight: '100px'
      }}>
        <Text variant="body2" color="error">
          {error || 'An error occurred'}
        </Text>
        {showRetry && (
          <button
            onClick={this.handleRetry}
            style={{
              padding: theme.spacing.sm,
              background: theme.colors.brand['500'],
              color: theme.colors.text.inverse,
              border: 'none',
              borderRadius: theme.radius.md,
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        )}
      </Container>
    );
  }

  /**
   * Renders content
   * @returns {ReactNode} Content component
   */
  private renderContent(): ReactNode {
    const { children, wrapperProps } = this.props;

    if (typeof children === 'function') {
      // Render prop pattern
      return children();
    }

    if (React.isValidElement(children)) {
      // React element
      return children;
    }

    // Render as children
    return (
      <Container variant="default" style={wrapperProps?.style}>
        {children}
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const {
      theme,
      condition,
      fallback,
      showLoading,
      showEmpty,
      className,
      testId,
      wrapperProps,
      children
    } = this.props;

    const { hasError, errorMessage } = this.state;
    const containerStyles = createConditionalStyles({ theme });

    // Determine what to render based on condition
    let renderContent: ReactNode;

    if (hasError) {
      renderContent = this.renderError();
    } else if (showLoading) {
      renderContent = this.renderLoading();
    } else if (condition === false) {
      if (showEmpty) {
        renderContent = this.renderEmpty();
      } else if (fallback) {
        renderContent = typeof fallback === 'function' ? fallback() : fallback;
      }
    } else if (condition === true) {
      renderContent = this.renderContent();
    } else if (condition === null || condition === undefined) {
      // Condition is null/undefined, show fallback or empty
      if (showEmpty) {
        renderContent = this.renderEmpty();
      } else if (fallback) {
        renderContent = typeof fallback === 'function' ? fallback() : fallback;
      }
    } else {
      // Condition is truthy value, render content
      renderContent = this.renderContent();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {wrapperProps && (
          <div className={wrapper({ theme })} style={wrapperProps.style}>
            {renderContent}
          </div>
        )}
        {!wrapperProps && renderContent}
      </div>
    );
  }
}

export default PureConditional;
