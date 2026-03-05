/**
 * Chat Skeleton Component
 * 
 * Enterprise-grade chat skeleton molecule that provides consistent
 * loading states for chat components across the UI library.
 * Eliminates duplicate skeleton implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../../shared/base/BaseClassComponent';
import { Skeleton } from '../../../atoms/Skeleton';
import { createChatSkeletonStyles, getChatSkeletonAnimationStyles } from './styles';
import type { IChatSkeletonProps, ChatSkeletonVariant } from './interfaces';

/**
 * Chat Skeleton Component State
 */
interface IChatSkeletonState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  isMounted?: boolean;
}

/**
 * Chat Skeleton Component
 * 
 * A reusable skeleton molecule that provides consistent chat
 * loading states across the UI library. Follows atomic design
 * principles as a molecule component.
 */
export class ChatSkeleton extends BaseClassComponent<IChatSkeletonProps, IChatSkeletonState> {
  static displayName = 'ChatSkeleton';

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IChatSkeletonProps> = {
    count: 5,
    variant: 'card',
    showAvatar: true,
    showLastMessage: true,
    showTimestamp: true,
    showOnlineStatus: false,
    showUnreadBadge: false,
    itemClassName: '',
    avatarClassName: '',
    contentClassName: ''
  };

  /**
   * Get initial state for component
   */
  protected override getInitialState(): Partial<IChatSkeletonState> {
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
      variant = 'card',
      showAvatar = false,
      showOnlineStatus = false,
      showUnreadBadge = false,
      showLastMessage = false,
      showTimestamp = false,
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
        className={`chat-skeleton-item ${itemClassName}`}
      >
        {showAvatar && (
          <div className={`chat-skeleton-avatar ${avatarClassName}`}>
            <Skeleton
              theme={theme}
              width={40}
              height={40}
              className="chat-avatar-skeleton"
            />
            {showOnlineStatus && (
              <Skeleton
                theme={theme}
                width={12}
                height={12}
                className="chat-skeleton-online-status"
              />
            )}
            {showUnreadBadge && (
              <Skeleton
                theme={theme}
                width={16}
                height={16}
                className="chat-skeleton-unread-badge"
              />
            )}
          </div>
        )}

        <div className={`chat-skeleton-content ${contentClassName}`}>
          <div className="chat-skeleton-header">
            <Skeleton
              theme={theme}
              width="60%"
              height={16}
              className="chat-skeleton-name"
            />
            {showTimestamp && (
              <Skeleton
                theme={theme}
                width={50}
                height={12}
                className="chat-skeleton-timestamp"
              />
            )}
          </div>

          {showLastMessage && (
            <Skeleton
              theme={theme}
              width="80%"
              height={14}
              className="chat-skeleton-last-message"
            />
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
      variant = 'card',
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
        className={`chat-skeleton ${className} chat-skeleton-${variant}`}
        data-testid={testId}
        role="status"
        aria-label="Loading chat items"
      >
        {skeletonItems}
      </div>
    );
  }
}

export default ChatSkeleton;
