/**
 * Skeleton Component - Pure UI Component
 * 
 * Pure skeleton loading component that renders UI without internal state management.
 * All business logic is handled by SkeletonContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { createSkeletonContainerStyles } from './styles';

/**
 * Skeleton component props interface
 */
export interface ISkeletonProps {
  /** Skeleton width */
  width?: string | number;
  /** Skeleton height */
  height?: string | number;
  /** Border radius */
  radius?: string;
  /** Skeleton variant */
  variant?: 'text' | 'rectangular' | 'circular';
  /** Skeleton size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Visibility state */
  visible?: boolean;
  /** Additional CSS class */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Error state from container */
  hasError?: boolean;
  /** Error information from container */
  error?: Error | null;
  /** Error info from container */
  errorInfo?: any;
}

/**
 * Pure Skeleton Component
 * 
 * Renders skeleton loading UI without internal state management.
 * All business logic is handled by SkeletonContainer.
 */
class Skeleton extends PureComponent<ISkeletonProps> {

  static defaultProps: Partial<ISkeletonProps> = {
    variant: 'rectangular',
    size: 'md',
    visible: true,
    mounted: false,
    hasError: false,
  };

  /**
   * Get skeleton styles
   */
  private getSkeletonStyles = (): string => {
    const { theme, width, height, radius, variant, size } = this.props;

    if (!theme) {
      throw new Error('Skeleton component requires a theme prop');
    }

    return createSkeletonContainerStyles(
      theme,
      width,
      height,
      variant,
      size,
      radius
    );
  };

  /**
   * Render error state
   */
  private renderError = (): ReactNode => {
    const { error, errorInfo } = this.props;

    if (!error) {
      return null;
    }

    return (
      <div className="skeleton-error">
        <div className="skeleton-error__message">
          {error.message}
        </div>
        {errorInfo && (
          <div className="skeleton-error__info">
            <details>
              <summary>Error Details</summary>
              <pre>{errorInfo.componentStack}</pre>
            </details>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      width,
      height,
      radius,
      variant = 'rectangular',
      size,
      visible = true,
      className,
      testId,
      theme,
      mounted,
      hasError,
      error,
      errorInfo,
      ...restProps
    } = this.props;

    if (!mounted) {
      return (
        <div className={cx('skeleton-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (hasError) {
      return this.renderError();
    }

    if (!visible) {
      return null;
    }

    return (
      <div
        className={cx(
          'skeleton',
          `skeleton--${variant}`,
          `skeleton--${size}`,
          this.getSkeletonStyles(),
          className
        )}
        data-testid={testId}
        {...restProps}
      />
    );
  }
}

export default Skeleton;
