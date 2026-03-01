/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { INotificationSystemProps, INotificationSystemState, NotificationSystemNotification } from './interfaces/INotificationSystem';
import {
  createNotificationSystemStyles,
  createResponsiveStyles,
  createNotificationSystemAnimations
} from './styles/NotificationSystem.styles';

/**
 * NotificationSystem Component
 * 
 * Enterprise-grade notification system component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class NotificationSystem extends React.PureComponent<INotificationSystemProps, INotificationSystemState> {
  static defaultProps: Partial<INotificationSystemProps> = {
    variant: 'default',
    size: 'md',
    position: 'top-right',
    animation: 'slide',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading notifications...',
    showNotifications: true,
    showClearAll: true,
    showCounter: true,
    maxNotifications: 5,
    autoDismiss: true,
    defaultDuration: 5000,
    ariaLive: 'polite'
  };

  private notificationSystemRef = React.createRef<HTMLDivElement>();

  constructor(props: INotificationSystemProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      notifications: props.value || props.defaultValue || [],
      isExpanded: false,
      loading: false,
      dismissTimeouts: {}
    };
  }

  /**
   * Component did mount - set up notification system
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: INotificationSystemProps): void {
    const { value, autoDismiss, defaultDuration } = this.props;
    const { notifications: stateNotifications, dismissTimeouts } = this.state;

    if (prevProps.value !== value) {
      this.setState({ notifications: value || [] });
    }

    // Handle auto-dismiss for new notifications
    if (autoDismiss && value && value.length > (prevProps.value?.length || 0)) {
      const newNotifications = value.slice((prevProps.value?.length || 0));
      newNotifications.forEach(notification => {
        if (!notification.persistent && notification.duration !== undefined) {
          const duration = notification.duration || defaultDuration || 5000;
          const timeoutId = setTimeout(() => {
            this.handleDismiss(notification);
          }, duration);
          
          this.setState(prev => ({
            dismissTimeouts: {
              ...prev.dismissTimeouts,
              [notification.id]: timeoutId
            }
          }));
        }
      });
    }

    // Clear old timeouts
    Object.keys(dismissTimeouts).forEach(id => {
      if (!stateNotifications.find(n => n.id === id)) {
        clearTimeout(dismissTimeouts[id]);
        this.setState(prev => {
          const newTimeouts = { ...prev.dismissTimeouts };
          delete newTimeouts[id];
          return { dismissTimeouts: newTimeouts };
        });
      }
    });
  }

  /**
   * Component will unmount - clean up notification system
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
    
    // Clear all timeouts
    Object.values(this.state.dismissTimeouts).forEach(timeout => {
      clearTimeout(timeout);
    });
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key closes the notification system
    if (e.key === 'Escape') {
      this.handleClose();
    }
  };

  /**
   * Generate unique notification ID
   */
  private generateNotificationId = (): string => {
    return `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  /**
   * Add notification
   */
  private addNotification = (notification: Omit<NotificationSystemNotification, 'id'>): void => {
    const { maxNotifications, onNotificationsChange, autoDismiss, defaultDuration } = this.props;
    const { notifications } = this.state;

    const newNotification: NotificationSystemNotification = {
      ...notification,
      id: this.generateNotificationId(),
      timestamp: new Date()
    };

    const updatedNotifications = [newNotification, ...notifications].slice(0, maxNotifications || 5);
    
    this.setState({ notifications: updatedNotifications });
    onNotificationsChange?.(updatedNotifications);

    // Auto-dismiss if enabled
    if (autoDismiss && !newNotification.persistent) {
      const duration = newNotification.duration || defaultDuration || 5000;
      const timeoutId = setTimeout(() => {
        this.handleDismiss(newNotification);
      }, duration);
      
      this.setState(prev => ({
        dismissTimeouts: {
          ...prev.dismissTimeouts,
          [newNotification.id]: timeoutId
        }
      }));
    }
  };

  /**
   * Handle dismiss notification
   */
  private handleDismiss = (notification: NotificationSystemNotification): void => {
    const { onDismiss, onNotificationsChange } = this.props;
    const { notifications, dismissTimeouts } = this.state;

    // Clear timeout if exists
    if (dismissTimeouts[notification.id]) {
      clearTimeout(dismissTimeouts[notification.id]);
    }

    const updatedNotifications = notifications.filter(n => n.id !== notification.id);
    const updatedTimeouts = { ...dismissTimeouts };
    delete updatedTimeouts[notification.id];
    
    this.setState({ 
      notifications: updatedNotifications,
      dismissTimeouts: updatedTimeouts
    });
    
    onDismiss?.(notification);
    onNotificationsChange?.(updatedNotifications);
  };

  /**
   * Handle clear all notifications
   */
  private handleClearAll = (): void => {
    const { onClearAll, onNotificationsChange } = this.props;
    const { dismissTimeouts } = this.state;

    // Clear all timeouts
    Object.values(dismissTimeouts).forEach(timeout => {
      clearTimeout(timeout);
    });

    this.setState({ 
      notifications: [],
      dismissTimeouts: {}
    });
    
    onClearAll?.();
    onNotificationsChange?.([]);
  };

  /**
   * Handle toggle expand
   */
  private handleToggleExpand = (): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    this.setState(prev => ({ isExpanded: !prev.isExpanded }));
  };

  /**
   * Handle close
   */
  private handleClose = (): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    this.setState({ isExpanded: false });
  };

  /**
   * Get notification icon based on type
   */
  private getNotificationIcon = (type: NotificationSystemNotification['type']): ReactNode => {
    const iconMap = {
      info: 'ℹ️',
      success: '✅',
      warning: '⚠️',
      error: '❌'
    };
    
    return iconMap[type] || 'ℹ️';
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) {
      return `${days} day${days !== 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    } else if (minutes > 0) {
      return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  /**
   * Render notification item
   */
  private renderNotificationItem = (notification: NotificationSystemNotification, index: number): ReactNode => {
    const { notificationRender } = this.props;

    if (notificationRender) {
      return notificationRender(notification, index);
    }

    return (
      <div key={notification.id} className={`notification-system-item ${notification.type}`}>
        <div className="notification-system-icon">
          {notification.icon || this.getNotificationIcon(notification.type)}
        </div>
        
        <div className="notification-system-content-wrapper">
          {notification.title && (
            <div className="notification-system-item-title">
              {notification.title}
            </div>
          )}
          
          <div className="notification-system-item-message">
            {notification.message}
          </div>
          
          {notification.action && (
            <button
              type="button"
              className="notification-system-item-action"
              onClick={notification.action.onClick}
            >
              {notification.action.label}
            </button>
          )}
          
          {notification.timestamp && (
            <div className="notification-system-item-timestamp">
              {this.formatTimestamp(notification.timestamp)}
            </div>
          )}
        </div>
        
        {notification.closable !== false && (
          <button
            type="button"
            className="notification-system-close"
            onClick={() => this.handleDismiss(notification)}
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        )}
      </div>
    );
  };

  /**
   * Render counter
   */
  private renderCounter = (): ReactNode => {
    const { counterRender } = this.props;
    const { notifications } = this.state;
    const count = notifications.length;

    if (counterRender) {
      return counterRender(count);
    }

    return (
      <div className="notification-system-counter">
        {count} notification{count !== 1 ? 's' : ''}
      </div>
    );
  };

  /**
   * Render clear button
   */
  private renderClearButton = (): ReactNode => {
    const { clearButtonRender } = this.props;

    if (clearButtonRender) {
      return clearButtonRender();
    }

    return (
      <button
        type="button"
        className="notification-system-clear-button"
        onClick={this.handleClearAll}
        disabled={this.state.notifications.length === 0}
      >
        Clear All
      </button>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="notification-system-loading">
        <div className="notification-system-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 NotificationSystem Error
        </div>
        
        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      position = 'top-right',
      animation = 'slide',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showNotifications = true,
      showClearAll = true,
      showCounter = true,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, notifications, isExpanded } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const notificationSystemStyles = createNotificationSystemStyles(theme, {
      variant,
      size,
      position,
      animation,
      bordered,
      disabled,
      loading,
      showNotifications,
      showClearAll,
      showCounter,
      hasNotifications: notifications.length > 0
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createNotificationSystemAnimations();

    return (
      <div
        className={css`${notificationSystemStyles} ${responsiveStyles} ${animations}`}
        ref={this.notificationSystemRef}
        role="region"
        aria-label={ariaLabel || 'Notification System'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <div className="notification-system-header">
          <div className="notification-system-title">
            Notifications
          </div>
          
          <div className="notification-system-actions">
            <button
              type="button"
              className="notification-system-button"
              onClick={this.handleToggleExpand}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? 'Collapse notifications' : 'Expand notifications'}
            >
              {isExpanded ? '▼' : '▲'}
            </button>
          </div>
        </div>
        
        <div className="notification-system-content">
          {showNotifications && (
            <div className="notification-system-list">
              {notifications.map((notification, index) => this.renderNotificationItem(notification, index))}
            </div>
          )}
          
          {showNotifications && notifications.length === 0 && (
            <div className="notification-system-empty">
              <div className="notification-system-empty-icon">📭</div>
              <div className="notification-system-empty-text">No notifications</div>
            </div>
          )}
        </div>
        
        <div className="notification-system-footer">
          {showCounter && this.renderCounter()}
          {showClearAll && this.renderClearButton()}
        </div>
      </div>
    );
  }
}

export default NotificationSystem;
