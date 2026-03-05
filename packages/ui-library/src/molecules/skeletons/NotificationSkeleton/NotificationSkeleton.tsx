/**
 * Notification Skeleton Component
 * 
 * Enterprise-grade notification skeleton molecule that provides consistent
 * loading states for notification lists across the UI library.
 * Eliminates duplicate skeleton implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../../shared/base/BaseClassComponent';
import { Skeleton } from '../../../atoms/Skeleton';
import { createNotificationSkeletonStyles, getSkeletonAnimationStyles } from './styles';
import type { INotificationSkeletonProps, NotificationSkeletonVariant } from './interfaces';

/**
 * Notification Skeleton Component State
 */
interface INotificationSkeletonState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  isMounted?: boolean;
}

/**
 * Notification Skeleton Component
 * 
 * A reusable skeleton molecule that provides consistent notification
 * loading states across the UI library. Follows atomic design
 * principles as a molecule component.
 */
export class NotificationSkeleton extends BaseClassComponent<INotificationSkeletonProps, INotificationSkeletonState> {
  static displayName = 'NotificationSkeleton';

  /**
   * Default props for the component
   */
  static defaultProps: Partial<INotificationSkeletonProps> = {
    count: 5,
    variant: 'default',
    showAvatar: true,
    showTimestamp: true,
    showActions: false,
    itemClassName: '',
    avatarClassName: '',
    contentClassName: ''
  };

  /**
   * Get initial state for component
   */
  protected override getInitialState(): Partial<INotificationSkeletonState> {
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
   * Render skeleton item
   */
  private renderSkeletonItem = (index: number): ReactNode => {
    const {
      variant = 'default',
      showAvatar = false,
      showTimestamp = false,
      showActions = false,
      itemClassName = '',
      avatarClassName = '',
      contentClassName = '',
      customSkeleton
    } = this.props;

    // Use custom skeleton if provided
    if (customSkeleton) {
      return customSkeleton(index);
    }

    const theme = this.props.theme || {};

    return (
      <div
        key={index}
        className={`notification-skeleton-item ${itemClassName}`}
      >
        {showAvatar && (
          <Skeleton
            theme={theme}
            width={32}
            height={32}
            className={`notification-skeleton-avatar ${avatarClassName}`}
          />
        )}

        <div className={`notification-skeleton-content ${contentClassName}`}>
          <Skeleton
            theme={theme}
            width="70%"
            height={16}
            className="notification-skeleton-title"
          />
          <Skeleton
            theme={theme}
            width="90%"
            height={14}
            className="notification-skeleton-message"
          />

          {showTimestamp && (
            <Skeleton
              theme={theme}
              width={60}
              height={12}
              className="notification-skeleton-timestamp"
            />
          )}

          {showActions && (
            <div className="notification-skeleton-actions">
              <Skeleton
                theme={theme}
                width={24}
                height={24}
                className="notification-skeleton-action"
              />
              <Skeleton
                theme={theme}
                width={24}
                height={24}
                className="notification-skeleton-action"
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  protected override renderContent(): ReactNode {
    const {
      count = 5,
      variant = 'default',
      className = '',
      testId,
      theme
    } = this.props;

    // Generate skeleton items
    const skeletonItems = Array.from({ length: count }, (_, index) =>
      this.renderSkeletonItem(index)
    );

    return (
      <div
        className={`notification-skeleton ${className} notification-skeleton-${variant}`}
        data-testid={testId}
        role="status"
        aria-label="Loading notifications"
      >
        {skeletonItems}
      </div>
    );
  }
}

export default NotificationSkeleton;
