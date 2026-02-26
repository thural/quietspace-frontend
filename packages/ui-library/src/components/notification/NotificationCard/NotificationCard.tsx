/**
 * NotificationCard Component - Pure UI Component
 * 
 * Pure notification card component that renders UI without internal state management.
 * All business logic is handled by NotificationCardContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Notification data interface
 */
export interface INotificationData {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'comment' | 'follow' | 'post' | 'chat';
  read: boolean;
  timestamp: Date;
  userId?: string;
  senderId?: string;
  senderName?: string;
  avatar?: string;
  actionUrl?: string;
  metadata?: Record<string, any>;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
}

/**
 * NotificationCard component props interface
 */
export interface INotificationCardProps {
  /** Notification data to display */
  notification: INotificationData;
  /** Whether to show avatar */
  showAvatar?: boolean;
  /** Whether to show timestamp */
  showTimestamp?: boolean;
  /** Whether to show unread indicator */
  showUnreadIndicator?: boolean;
  /** Whether to show compact version */
  compact?: boolean;
  /** Click handler */
  onClick?: (notification: INotificationData) => void;
  /** Mark as read handler */
  onMarkAsRead?: (id: string) => Promise<void>;
  /** Delete handler */
  onDelete?: (id: string) => Promise<void>;
  /** Whether to show action buttons */
  showActions?: boolean;
  /** Theme object for token access */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** Additional CSS classes */
  className?: string;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Component hover state from container */
  isHovered?: boolean;
  /** Component animation state from container */
  isAnimating?: boolean;
  /** Was seen state from container */
  wasSeen?: boolean;
  /** Loading state from container */
  isLoading?: boolean;
  /** Error state from container */
  error?: Error | null;
  /** Notification ref callback */
  onNotificationRef?: (ref: HTMLDivElement | null) => void;
}

/**
 * Pure NotificationCard Component
 * 
 * Renders notification card UI without internal state management.
 * All business logic is handled by NotificationCardContainer.
 */
class NotificationCard extends PureComponent<INotificationCardProps> {

  static defaultProps: Partial<INotificationCardProps> = {
    showAvatar: true,
    showTimestamp: true,
    showUnreadIndicator: true,
    compact: false,
    showActions: false,
    mounted: false,
    isHovered: false,
    isAnimating: false,
    wasSeen: false,
    isLoading: false,
    testId: 'notification-card',
    className: '',
  };

  /**
   * Format timestamp for display
   */
  private formatTimestamp = (timestamp: Date): string => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return timestamp.toLocaleDateString();
  };

  /**
   * Get notification type icon
   */
  private getNotificationIcon = (type: INotificationData['type']): string => {
    const icons = {
      info: 'ℹ️',
      success: '✅',
      warning: '⚠️',
      error: '❌',
      comment: '💬',
      follow: '👤',
      post: '📝',
      chat: '💭'
    };

    return icons[type] || '📢';
  };

  /**
   * Get notification type color
   */
  private getNotificationColor = (type: INotificationData['type']): string => {
    const colors = {
      info: '#3b82f6',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      comment: '#6b7280',
      follow: '#8b5cf6',
      post: '#06b6d4',
      chat: '#ec4899'
    };

    return colors[type] || '#6b7280';
  };

  /**
   * Handle card click
   */
  private handleCardClick = (): void => {
    const { notification, onClick, onMarkAsRead } = this.props;

    if (onClick) {
      onClick(notification);
    }

    // Auto-mark as read if unread
    if (!notification.read && onMarkAsRead) {
      onMarkAsRead(notification.id);
    }
  };

  /**
   * Handle mark as read action
   */
  private handleMarkAsRead = async (e: React.MouseEvent): Promise<void> => {
    e.stopPropagation();

    const { notification, onMarkAsRead } = this.props;

    if (onMarkAsRead && !notification.read) {
      await onMarkAsRead(notification.id);
    }
  };

  /**
   * Handle delete action
   */
  private handleDelete = async (e: React.MouseEvent): Promise<void> => {
    e.stopPropagation();

    const { notification, onDelete } = this.props;

    if (onDelete) {
      await onDelete(notification.id);
    }
  };

  /**
   * Set notification ref
   */
  private setNotificationRef = (ref: HTMLDivElement | null): void => {
    const { onNotificationRef } = this.props;

    if (onNotificationRef) {
      onNotificationRef(ref);
    }
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      notification,
      showAvatar = true,
      showTimestamp = true,
      showUnreadIndicator = true,
      compact = false,
      showActions = false,
      theme,
      testId,
      className,
      onClick,
      onMarkAsRead,
      onDelete,
      mounted = false,
      isHovered = false,
      isAnimating = false,
      wasSeen = false,
      isLoading = false,
      error = null,
      onNotificationRef,
      ...restProps
    } = this.props;

    if (!theme) {
      throw new Error('NotificationCard component requires a theme prop');
    }

    if (!mounted) {
      return (
        <div className={cx('notification-card-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className={cx('notification-card-loading', className)} data-testid={testId}>
          <div className="loading-spinner">⏳</div>
        </div>
      );
    }

    if (error || !notification) {
      return (
        <div className={cx('notification-card-error', className)} data-testid={testId}>
          <div className="error-message">
            {error ? error.message : 'Notification data is missing'}
          </div>
        </div>
      );
    }

    const isUnread = !notification.read && !wasSeen;
    const notificationColor = this.getNotificationColor(notification.type);
    const notificationIcon = this.getNotificationIcon(notification.type);

    return (
      <div
        ref={this.setNotificationRef}
        className={cx(
          'notification-card',
          {
            'notification-card--unread': isUnread,
            'notification-card--compact': compact,
            'notification-card--hovered': isHovered,
            'notification-card--animating': isAnimating
          },
          className
        )}
        data-testid={testId}
        onClick={this.handleCardClick}
        style={{
          borderLeftColor: notificationColor,
          cursor: onClick ? 'pointer' : 'default'
        }}
        {...restProps}
      >
        {/* Unread Indicator */}
        {showUnreadIndicator && isUnread && (
          <div className="notification-card__unread-indicator" />
        )}

        {/* Avatar Section */}
        {showAvatar && (
          <div className="notification-card__avatar">
            {notification.avatar ? (
              <img
                src={notification.avatar}
                alt={notification.senderName || 'User'}
                className="notification-card__avatar-image"
              />
            ) : (
              <div className="notification-card__avatar-placeholder">
                {notification.senderName?.charAt(0) || '?'}
              </div>
            )}
          </div>
        )}

        {/* Content Section */}
        <div className="notification-card__content">
          {/* Header */}
          <div className="notification-card__header">
            <div className="notification-card__title">
              <div className="notification-card__title-text" style={{ fontWeight: 'medium' }}>
                {notification.title}
              </div>
            </div>

            {/* Notification Type Icon */}
            <div className="notification-card__type-icon" style={{ color: notificationColor }}>
              {notificationIcon}
            </div>
          </div>

          {/* Message */}
          <div className="notification-card__message">
            <div className="notification-card__message-text" style={{ color: '#6b7280' }}>
              {notification.message}
            </div>
          </div>

          {/* Footer */}
          <div className="notification-card__footer">
            {/* Sender Name */}
            {notification.senderName && (
              <div className="notification-card__sender">
                <div className="notification-card__sender-text" style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                  {notification.senderName}
                </div>
              </div>
            )}

            {/* Timestamp */}
            {showTimestamp && (
              <div className="notification-card__timestamp">
                <div className="notification-card__timestamp-text" style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                  {this.formatTimestamp(notification.timestamp)}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        {showActions && (
          <div className="notification-card__actions">
            {/* Mark as Read Button */}
            {!notification.read && onMarkAsRead && (
              <button
                type="button"
                className="notification-card__action-button"
                onClick={this.handleMarkAsRead}
                aria-label="Mark as read"
              >
                ✓
              </button>
            )}

            {/* Delete Button */}
            {onDelete && (
              <button
                type="button"
                className="notification-card__action-button notification-card__action-button--danger"
                onClick={this.handleDelete}
                aria-label="Delete notification"
              >
                🗑️
              </button>
            )}
          </div>
        )}

        {/* Priority Indicator */}
        {notification.priority && notification.priority !== 'low' && (
          <div className={`notification-card__priority notification-card__priority--${notification.priority}`}>
            {notification.priority.toUpperCase()}
          </div>
        )}
      </div>
    );
  }
}

export default NotificationCard;
