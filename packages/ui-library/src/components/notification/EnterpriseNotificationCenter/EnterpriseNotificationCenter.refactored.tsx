import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Import our new atomic components
import NotificationHeader from '../../../molecules/notification/NotificationHeader/NotificationHeader';
import NotificationList from '../../../molecules/notification/NotificationList/NotificationList';
import EmptyState from '../../../organisms/notification/EmptyState/EmptyState';
import type { INotificationItemData } from '../../../atoms/notification/NotificationItem/interfaces/INotificationItem';

/**
 * Simplified Enterprise Notification Center Props
 */
export interface IEnterpriseNotificationCenterRefactoredProps {
  /** Theme tokens */
  theme: ThemeTokens;

  /** User ID */
  userId: string;

  /** Maximum notifications to display */
  maxNotifications?: number;

  /** Show badge with unread count */
  showBadge?: boolean;

  /** Additional className */
  className?: string;

  /** Test ID */
  testId?: string;

  /** Notifications data */
  notifications?: INotificationItemData[];

  /** Loading state */
  loading?: boolean;

  /** Error state */
  error?: Error | null;

  /** Refresh handler */
  onRefresh?: () => void;

  /** Notification click handler */
  onNotificationClick?: (notification: INotificationItemData) => void;

  /** Mark as read handler */
  onMarkAsRead?: (notification: INotificationItemData) => void;

  /** Dismiss handler */
  onDismiss?: (notification: INotificationItemData) => void;
}

/**
 * Simplified Enterprise Notification Center State
 */
export interface IEnterpriseNotificationCenterRefactoredState {
  /** Refreshing state */
  refreshing: boolean;
}

/**
 * Simplified Enterprise Notification Center Component
 * 
 * Refactored version using atomic composition pattern.
 * Demonstrates the power of atomic design with clean separation of concerns.
 */
export class EnterpriseNotificationCenterRefactored extends PureComponent<
  IEnterpriseNotificationCenterRefactoredProps,
  IEnterpriseNotificationCenterRefactoredState
> {
  static displayName = 'EnterpriseNotificationCenterRefactored';

  static defaultProps: Partial<IEnterpriseNotificationCenterRefactoredProps> = {
    maxNotifications: 10,
    showBadge: false,
    className: '',
    testId: 'enterprise-notification-center-refactored',
    notifications: [],
    loading: false,
    error: null
  };

  constructor(props: IEnterpriseNotificationCenterRefactoredProps) {
    super(props);
    this.state = {
      refreshing: false
    };
  }

  /**
   * Handle refresh action
   */
  private handleRefresh = async (): Promise<void> => {
    const { onRefresh } = this.props;

    this.setState({ refreshing: true });

    try {
      if (onRefresh) {
        await onRefresh();
      }
    } finally {
      this.setState({ refreshing: false });
    }
  };

  /**
   * Handle notification click
   */
  private handleNotificationClick = (notification: INotificationItemData): void => {
    const { onNotificationClick } = this.props;

    if (onNotificationClick) {
      onNotificationClick(notification);
    }
  };

  /**
   * Handle mark as read
   */
  private handleMarkAsRead = (notification: INotificationItemData): void => {
    const { onMarkAsRead } = this.props;

    if (onMarkAsRead) {
      onMarkAsRead(notification);
    }
  };

  /**
   * Handle dismiss
   */
  private handleDismiss = (notification: INotificationItemData): void => {
    const { onDismiss } = this.props;

    if (onDismiss) {
      onDismiss(notification);
    }
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: theme.colors.background.primary,
      border: `1px solid ${theme.colors.border.light}`,
      borderRadius: theme.radius.md,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      minHeight: '400px'
    };
  };

  /**
   * Calculate unread count
   */
  private getUnreadCount = (): number => {
    const { notifications = [] } = this.props;
    return notifications.filter(n => !n.read).length;
  };

  /**
   * Get display notifications
   */
  private getDisplayNotifications = (): INotificationItemData[] => {
    const { notifications = [], maxNotifications = 10 } = this.props;
    return notifications.slice(0, maxNotifications);
  };

  /**
   * Render loading state
   */
  private renderLoadingState = (): ReactNode => {
    const { theme } = this.props;

    return (
      <EmptyState
        theme={theme}
        type="loading"
        title="Loading Notifications"
        description="Please wait while we load your notifications..."
      />
    );
  };

  /**
   * Render error state
   */
  private renderErrorState = (): ReactNode => {
    const { theme, error } = this.props;

    return (
      <EmptyState
        theme={theme}
        type="error"
        title="Something went wrong"
        description={error?.message || 'We encountered an error while loading notifications'}
        actionText="Retry"
        onAction={this.handleRefresh}
      />
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): ReactNode => {
    const { theme } = this.props;

    return (
      <EmptyState
        theme={theme}
        type="empty"
        title="No notifications"
        description="You have no notifications at this time"
        actionText="Refresh"
        onAction={this.handleRefresh}
      />
    );
  };

  /**
   * Render content based on state
   */
  private renderContent = (): ReactNode => {
    const { loading, error } = this.props;
    const displayNotifications = this.getDisplayNotifications();

    if (loading) {
      return this.renderLoadingState();
    }

    if (error) {
      return this.renderErrorState();
    }

    if (displayNotifications.length === 0) {
      return this.renderEmptyState();
    }

    return (
      <NotificationList
        theme={this.props.theme}
        notifications={displayNotifications}
        maxHeight="400px"
        onNotificationClick={this.handleNotificationClick}
        onMarkAsRead={this.handleMarkAsRead}
        onDismiss={this.handleDismiss}
      />
    );
  };

  /**
   * Main render method
   */
  public render(): ReactNode {
    const { theme, showBadge, className, testId } = this.props;
    const { refreshing } = this.state;
    const unreadCount = this.getUnreadCount();

    return (
      <div
        style={this.getContainerStyles()}
        className={className}
        data-testid={testId}
      >
        {/* Header */}
        <NotificationHeader
          theme={theme}
          title="Notifications"
          showBadge={showBadge}
          unreadCount={unreadCount}
          onRefresh={this.handleRefresh}
          refreshing={refreshing}
        />

        {/* Content */}
        {this.renderContent()}
      </div>
    );
  }
}

export default EnterpriseNotificationCenterRefactored;
