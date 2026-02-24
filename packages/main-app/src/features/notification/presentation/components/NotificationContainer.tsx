/**
 * NotificationContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for notification functionality that orchestrates
 * the pure UI notification components with notification services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all notification business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles notification flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  INotificationContainerProps,
  INotificationContainerState,
  INotificationItem
} from './interfaces/INotificationContainer';
import { createNotificationContainerStyles } from './styles/NotificationContainer.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * NotificationContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for notifications:
 * - Service integration and notification calls
 * - State management for notification flow
 * - Error handling and validation
 * - Mock notifications for development
 */
class NotificationContainer extends PureComponent<INotificationContainerProps, INotificationContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<INotificationContainerProps> = {
    showHeader: true,
    showFilter: true,
    layout: 'default',
    className: '',
    testId: 'notification-container'
  };

  /**
   * Constructor with proper initialization
   * @param {INotificationContainerProps} props - Component props
   */
  constructor(props: INotificationContainerProps) {
    super(props);

    this.state = {
      notifications: [],
      isLoading: false,
      isError: false,
      error: null,
      activeFilter: this.props.activeFilter || 'all',
      unreadCount: 0
    };

    // Explicit method binding for enterprise patterns
    this.handleFilterChange = this.handleFilterChange.bind(this);
    this.handleNotificationClick = this.handleNotificationClick.bind(this);
    this.handleMarkAsRead = this.handleMarkAsRead.bind(this);
    this.handleMarkAllAsRead = this.handleMarkAllAsRead.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();
    
    // Load notification data
    this.loadNotifications();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: INotificationContainerProps): void {
    // Handle prop changes
    if (prevProps.activeFilter !== this.props.activeFilter) {
      this.setState({ activeFilter: this.props.activeFilter || 'all' });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('NotificationContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads notification data from service or mock
   */
  private loadNotifications = async (): Promise<void> => {
    const { notificationService, onNotificationsLoad } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load notification data
      let notificationsData: INotificationItem[];
      
      if (notificationService) {
        notificationsData = await notificationService.getNotifications();
      } else {
        // Mock notifications for development
        notificationsData = await this.mockNotifications();
      }

      // Calculate unread count
      const unreadCount = notificationsData.filter(n => !n.isRead).length;

      // Update state
      this.setState({
        notifications: notificationsData,
        unreadCount,
        isLoading: false
      });

      // Callbacks
      if (onNotificationsLoad) {
        onNotificationsLoad(notificationsData);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load notifications';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles filter changes
   * @param {string} filter - New filter value
   */
  private handleFilterChange = (filter: string): void => {
    this.setState({ activeFilter: filter });

    // Notify parent of filter change
    if (this.props.onFilterChange) {
      this.props.onFilterChange(filter);
    }
  };

  /**
   * Handles notification click
   * @param {string} notificationId - Notification ID
   */
  private handleNotificationClick = (notificationId: string): void => {
    // Notify parent of notification selection
    if (this.props.onNotificationClick) {
      this.props.onNotificationClick(notificationId);
    }
  };

  /**
   * Handles marking notification as read
   * @param {string} notificationId - Notification ID
   */
  private handleMarkAsRead = async (notificationId: string): Promise<void> => {
    const { notificationService } = this.props;

    try {
      if (notificationService) {
        await notificationService.markAsRead(notificationId);
      } else {
        // Mock mark as read for development
        this.mockMarkAsRead(notificationId);
      }

      // Update local state
      this.setState((prevState: INotificationContainerState) => ({
        notifications: prevState.notifications.map((n: INotificationItem) => 
          n.id === notificationId ? { ...n, isRead: true } : n
        ),
        unreadCount: Math.max(0, prevState.unreadCount - 1)
      }));

      // Notify parent
      if (this.props.onMarkAsRead) {
        this.props.onMarkAsRead(notificationId);
      }

    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  /**
   * Handles marking all notifications as read
   */
  private handleMarkAllAsRead = async (): Promise<void> => {
    const { notificationService } = this.props;

    try {
      if (notificationService) {
        await notificationService.markAllAsRead();
      } else {
        // Mock mark all as read for development
        this.mockMarkAllAsRead();
      }

      // Update local state
      this.setState((prevState: INotificationContainerState) => ({
        notifications: prevState.notifications.map((n: INotificationItem) => ({ ...n, isRead: true })),
        unreadCount: 0
      }));

      // Notify parent
      if (this.props.onMarkAllAsRead) {
        this.props.onMarkAllAsRead();
      }

    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
    }
  };

  /**
   * Handles refresh
   */
  private handleRefresh = (): void => {
    this.loadNotifications();

    // Notify parent
    if (this.props.onRefresh) {
      this.props.onRefresh();
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadNotifications();
  };

  /**
   * Gets filtered notifications based on active filter
   * @returns {INotificationItem[]} Filtered notifications
   */
  private getFilteredNotifications = (): INotificationItem[] => {
    const { notifications, activeFilter } = this.state;

    if (activeFilter === 'all') {
      return notifications;
    }

    return notifications.filter((notification: INotificationItem) => {
      switch (activeFilter) {
        case 'requests':
          return notification.type === 'request';
        case 'replies':
          return notification.type === 'reply';
        case 'reposts':
          return notification.type === 'repost';
        case 'mentions':
          return notification.type === 'mention';
        default:
          return true;
      }
    });
  };

  /**
   * Mock notifications for development
   * @returns {Promise<INotificationItem[]>} Mock notification data
   */
  private mockNotifications = async (): Promise<INotificationItem[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return [
      {
        id: 'notif-1',
        type: 'request',
        title: 'New connection request',
        message: 'John Doe wants to connect with you',
        sender: {
          id: 'user-1',
          name: 'John Doe',
          avatar: 'https://i.pravatar.cc/150?u=user1'
        },
        timestamp: '2 hours ago',
        isRead: false,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'notif-2',
        type: 'reply',
        title: 'New reply on your post',
        message: 'Alice replied to your recent post',
        sender: {
          id: 'user-2',
          name: 'Alice Smith',
          avatar: 'https://i.pravatar.cc/150?u=user2'
        },
        timestamp: '4 hours ago',
        isRead: false,
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'notif-3',
        type: 'repost',
        title: 'Your post was reposted',
        message: 'Bob reposted your content',
        sender: {
          id: 'user-3',
          name: 'Bob Johnson',
          avatar: 'https://i.pravatar.cc/150?u=user3'
        },
        timestamp: '6 hours ago',
        isRead: true,
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'notif-4',
        type: 'mention',
        title: 'You were mentioned',
        message: 'Carol mentioned you in a comment',
        sender: {
          id: 'user-4',
          name: 'Carol Davis',
          avatar: 'https://i.pravatar.cc/150?u=user4'
        },
        timestamp: '1 day ago',
        isRead: true,
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'notif-5',
        type: 'request',
        title: 'New follower',
        message: 'David started following you',
        sender: {
          id: 'user-5',
          name: 'David Wilson',
          avatar: 'https://i.pravatar.cc/150?u=user5'
        },
        timestamp: '2 days ago',
        isRead: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
  };

  /**
   * Mock mark as read for development
   * @param {string} notificationId - Notification ID
   */
  private mockMarkAsRead = (notificationId: string): void => {
    console.log(`Mock mark notification ${notificationId} as read`);
  };

  /**
   * Mock mark all as read for development
   */
  private mockMarkAllAsRead = (): void => {
    console.log('Mock mark all notifications as read');
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        padding: theme.spacing.xl,
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text variant="h3" color="error">
          Error Loading Notifications
        </Text>
        <Text variant="body2" color="secondary">
          Failed to load notifications. Please try again later.
        </Text>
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
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, showHeader, title } = this.props;
    const { unreadCount } = this.state;

    if (!showHeader) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Text variant="h3" size="lg">
          {title || 'Notifications'}
          {unreadCount > 0 && ` (${unreadCount} unread)`}
        </Text>
        <button
          onClick={this.handleRefresh}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          Refresh
        </button>
      </Container>
    );
  }

  /**
   * Renders filter section
   * @returns {ReactNode} Filter component
   */
  private renderFilter(): ReactNode {
    const { theme, showFilter } = this.props;
    const { activeFilter } = this.state;

    if (!showFilter) return null;

    const filters = [
      { value: 'all', label: 'All' },
      { value: 'requests', label: 'Requests' },
      { value: 'replies', label: 'Replies' },
      { value: 'reposts', label: 'Reposts' },
      { value: 'mentions', label: 'Mentions' }
    ];

    return (
      <Container variant="default" style={{
        padding: theme.spacing.md,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        gap: theme.spacing.sm
      }}>
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => this.handleFilterChange(filter.value)}
            style={{
              padding: theme.spacing.sm,
              background: activeFilter === filter.value 
                ? theme.colors.brand['500'] 
                : 'transparent',
              color: activeFilter === filter.value 
                ? theme.colors.text.inverse 
                : theme.colors.text.primary,
              border: activeFilter === filter.value 
                ? 'none' 
                : `1px solid ${theme.colors.border.medium}`,
              borderRadius: theme.radius.md,
              cursor: 'pointer'
            }}
          >
            {filter.label}
          </button>
        ))}
      </Container>
    );
  }

  /**
   * Renders notification list
   * @returns {ReactNode} Notification list component
   */
  private renderNotificationList(): ReactNode {
    const { theme } = this.props;
    const filteredNotifications = this.getFilteredNotifications();

    if (filteredNotifications.length === 0) {
      return (
        <Container variant="default" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '200px',
          padding: theme.spacing.xl
        }}>
          <Text variant="body2" color="secondary">
            No notifications found
          </Text>
        </Container>
      );
    }

    return (
      <Container variant="default" style={{ padding: theme.spacing.md }}>
        {filteredNotifications.map((notification) => (
          <div
            key={notification.id}
            style={{
              padding: theme.spacing.md,
              borderBottom: `1px solid ${theme.colors.border.light}`,
              cursor: 'pointer',
              background: notification.isRead 
                ? 'transparent' 
                : theme.colors.background.secondary
            }}
            onClick={() => this.handleNotificationClick(notification.id)}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing.md }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: `url(${notification.sender.avatar}) center/cover`,
                flexShrink: 0
              }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing.xs }}>
                  <Text variant="body1" weight="medium">
                    {notification.title}
                  </Text>
                  <Text variant="caption" color="secondary">
                    {notification.timestamp}
                  </Text>
                </div>
                <Text variant="body2" color="secondary" style={{ marginBottom: theme.spacing.sm }}>
                  {notification.message}
                </Text>
                <Text variant="caption" color="secondary">
                  From {notification.sender.name}
                </Text>
              </div>
            </div>
          </div>
        ))}
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children } = this.props;
    const { isLoading, isError } = this.state;

    const containerStyles = createNotificationContainerStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderFilter()}
        {this.renderNotificationList()}
        {children}
      </div>
    );
  }
}

export default NotificationContainer;
