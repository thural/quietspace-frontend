/**
 * NotificationList Component - Enterprise Business Logic Container
 * 
 * Business logic container for notification list functionality that orchestrates
 * the pure UI notification list components with notification services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all notification list business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles notification list flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  INotificationListProps,
  INotificationListState,
  INotificationData
} from '../interfaces/INotificationList';
import { createNotificationListStyles } from '../styles/NotificationList.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * NotificationList class component with enterprise patterns
 * 
 * This component contains ALL business logic for notification lists:
 * - Service integration and notification list calls
 * - State management for notification list flow
 * - Error handling and validation
 * - Mock notification list for development
 */
class NotificationList extends PureComponent<INotificationListProps, INotificationListState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<INotificationListProps> = {
    showHeader: true,
    showFilters: true,
    showPagination: true,
    layout: 'default',
    pageSize: 20,
    className: '',
    testId: 'notification-list'
  };

  /**
   * Constructor with proper initialization
   * @param {INotificationListProps} props - Component props
   */
  constructor(props: INotificationListProps) {
    super(props);

    this.state = {
      notifications: [],
      isLoading: false,
      isError: false,
      error: null,
      currentPage: 1,
      totalPages: 1,
      totalCount: 0,
      activeFilter: this.props.activeFilter || 'all',
      searchQuery: '',
      filteredNotifications: []
    };

    // Explicit method binding for enterprise patterns
    this.handleFilterChange = this.handleFilterChange.bind(this);
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handlePageChange = this.handlePageChange.bind(this);
    this.handleNotificationClick = this.handleNotificationClick.bind(this);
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

    // Load notifications
    this.loadNotifications();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: INotificationListProps): void {
    // Handle prop changes
    if (prevProps.activeFilter !== this.props.activeFilter) {
      this.setState({ activeFilter: this.props.activeFilter || 'all' }, () => {
        this.filterNotifications();
      });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('NotificationList: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads notifications from service or mock
   */
  private loadNotifications = async (): Promise<void> => {
    const { notificationService } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load notifications
      let notificationsData: any;

      if (notificationService) {
        notificationsData = await notificationService.getNotifications({
          page: this.state.currentPage,
          pageSize: this.props.pageSize,
          filter: this.state.activeFilter
        });
      } else {
        // Mock notifications for development
        notificationsData = await this.mockNotifications();
      }

      // Update state
      this.setState({
        notifications: notificationsData.notifications || [],
        totalCount: notificationsData.totalCount || 0,
        totalPages: Math.ceil((notificationsData.totalCount || 0) / (this.props.pageSize || 20)),
        isLoading: false
      });

      // Filter notifications
      this.filterNotifications();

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
   * Filters notifications based on active filter and search query
   */
  private filterNotifications = (): void => {
    const { notifications, activeFilter, searchQuery } = this.state;

    let filtered = notifications;

    // Apply filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(notification => notification.type === activeFilter);
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(notification =>
        notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notification.message.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    this.setState({ filteredNotifications: filtered });
  };

  /**
   * Handles filter change
   * @param {string} filter - New filter value
   */
  private handleFilterChange = (filter: string): void => {
    this.setState({ activeFilter: filter, currentPage: 1 }, () => {
      this.filterNotifications();
    });

    // Notify parent
    if (this.props.onFilterChange) {
      this.props.onFilterChange(filter);
    }
  };

  /**
   * Handles search query changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const searchQuery = event.target.value;

    this.setState({ searchQuery }, () => {
      this.filterNotifications();
    });
  };

  /**
   * Handles page change
   * @param {number} page - New page number
   */
  private handlePageChange = (page: number): void => {
    this.setState({ currentPage: page }, () => {
      this.loadNotifications();
    });

    // Notify parent
    if (this.props.onPageChange) {
      this.props.onPageChange(page);
    }
  };

  /**
   * Handles notification click
   * @param {string} notificationId - Notification ID
   */
  private handleNotificationClick = (notificationId: string): void => {
    // Mark as read
    this.markNotificationAsRead(notificationId);

    // Notify parent
    if (this.props.onNotificationClick) {
      this.props.onNotificationClick(notificationId);
    }
  };

  /**
   * Marks notification as read
   * @param {string} notificationId - Notification ID
   */
  private markNotificationAsRead = async (notificationId: string): Promise<void> => {
    const { notificationService } = this.props;

    try {
      if (notificationService) {
        await notificationService.markAsRead(notificationId);
      } else {
        // Mock mark as read for development
        this.mockMarkAsRead(notificationId);
      }

      // Update local state
      this.setState((prevState: INotificationListState) => ({
        notifications: prevState.notifications.map((notification: INotificationData) =>
          notification.id === notificationId
            ? { ...notification, isRead: true }
            : notification
        ),
        filteredNotifications: prevState.filteredNotifications.map((notification: INotificationData) =>
          notification.id === notificationId
            ? { ...notification, isRead: true }
            : notification
        )
      }));

    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  /**
   * Handles mark all as read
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
      this.setState((prevState: INotificationListState) => ({
        notifications: prevState.notifications.map((notification: INotificationData) => ({ ...notification, isRead: true })),
        filteredNotifications: prevState.filteredNotifications.map((notification: INotificationData) => ({ ...notification, isRead: true }))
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
   * Mock notifications for development
   * @returns {Promise<Object>} Promise that resolves with notifications data
   */
  private mockNotifications = async (): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockNotifications: INotificationData[] = [
      {
        id: 'notif-1',
        type: 'comment',
        title: 'New Comment',
        message: 'Alice Smith commented on your post',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        isRead: false,
        actor: {
          id: 'user-1',
          name: 'Alice Smith',
          avatar: 'https://i.pravatar.cc/150?u=alice'
        },
        metadata: {
          postId: 'post-1',
          commentId: 'comment-1'
        }
      },
      {
        id: 'notif-2',
        type: 'follow',
        title: 'New Follower',
        message: 'Bob Johnson started following you',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        isRead: false,
        actor: {
          id: 'user-2',
          name: 'Bob Johnson',
          avatar: 'https://i.pravatar.cc/150?u=bob'
        },
        metadata: {
          followerId: 'user-2'
        }
      },
      {
        id: 'notif-3',
        type: 'like',
        title: 'New Like',
        message: 'Carol Davis liked your post',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        isRead: true,
        actor: {
          id: 'user-3',
          name: 'Carol Davis',
          avatar: 'https://i.pravatar.cc/150?u=carol'
        },
        metadata: {
          postId: 'post-1',
          likeId: 'like-1'
        }
      },
      {
        id: 'notif-4',
        type: 'mention',
        title: 'New Mention',
        message: 'David Wilson mentioned you in a comment',
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        isRead: true,
        actor: {
          id: 'user-4',
          name: 'David Wilson',
          avatar: 'https://i.pravatar.cc/150?u=david'
        },
        metadata: {
          postId: 'post-2',
          commentId: 'comment-2'
        }
      }
    ];

    return {
      notifications: mockNotifications,
      totalCount: 25,
      currentPage: 1,
      totalPages: 2
    };
  };

  /**
   * Mock mark as read for development
   * @param {string} notificationId - Notification ID
   */
  private mockMarkAsRead = (notificationId: string): void => {
    console.log(`Mock mark notification as read: ${notificationId}`);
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
          Notification List Error
        </Text>
        <Text variant="body2" color="secondary">
          {this.state.error || 'Failed to load notifications. Please try again later.'}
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
    const { totalCount, filteredNotifications } = this.state;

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
        </Text>
        <div style={{ display: 'flex', gap: theme.spacing.sm }}>
          <Text variant="body2" color="secondary">
            {filteredNotifications.length} of {totalCount}
          </Text>
          <button
            onClick={this.handleMarkAllAsRead}
            style={{
              padding: theme.spacing.sm,
              background: 'transparent',
              color: theme.colors.text.secondary,
              border: `1px solid ${theme.colors.border.medium}`,
              borderRadius: theme.radius.md,
              cursor: 'pointer'
            }}
          >
            Mark All Read
          </button>
          <button
            onClick={this.handleRefresh}
            style={{
              padding: theme.spacing.sm,
              background: 'transparent',
              color: theme.colors.text.secondary,
              border: `1px solid ${theme.colors.border.medium}`,
              borderRadius: theme.radius.md,
              cursor: 'pointer'
            }}
          >
            Refresh
          </button>
        </div>
      </Container>
    );
  }

  /**
   * Renders filters section
   * @returns {ReactNode} Filters component
   */
  private renderFilters(): ReactNode {
    const { theme, showFilters } = this.props;
    const { activeFilter, searchQuery } = this.state;

    if (!showFilters) return null;

    const filters = [
      { value: 'all', label: 'All' },
      { value: 'comment', label: 'Comments' },
      { value: 'follow', label: 'Follows' },
      { value: 'like', label: 'Likes' },
      { value: 'mention', label: 'Mentions' }
    ];

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        gap: theme.spacing.md,
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', gap: theme.spacing.sm }}>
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
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={this.handleSearchChange}
          placeholder="Search notifications..."
          style={{
            padding: theme.spacing.sm,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            background: theme.colors.background.secondary,
            color: theme.colors.text.primary,
            marginLeft: 'auto'
          }}
        />
      </Container>
    );
  }

  /**
   * Renders notification list
   * @returns {ReactNode} Notification list component
   */
  private renderNotificationList(): ReactNode {
    const { theme } = this.props;
    const { filteredNotifications } = this.state;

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
      <Container variant="default" style={{ flex: 1, overflowY: 'auto' }}>
        {filteredNotifications.map((notification) => (
          <div
            key={notification.id}
            style={{
              padding: theme.spacing.lg,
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
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: notification.actor?.avatar
                  ? `url(${notification.actor.avatar}) center/cover`
                  : theme.colors.background.secondary,
                flexShrink: 0
              }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing.sm }}>
                  <Text variant="h4" size="sm" weight="medium">
                    {notification.title}
                  </Text>
                  <Text variant="caption" color="secondary">
                    {new Date(notification.timestamp).toLocaleDateString()}
                  </Text>
                </div>
                <Text variant="body2" color="secondary" style={{ marginBottom: theme.spacing.sm }}>
                  {notification.message}
                </Text>
                <Text variant="caption" color="secondary">
                  {notification.actor?.name}
                </Text>
              </div>
            </div>
          </div>
        ))}
      </Container>
    );
  }

  /**
   * Renders pagination
   * @returns {ReactNode} Pagination component
   */
  private renderPagination(): ReactNode {
    const { theme, showPagination } = this.props;
    const { currentPage, totalPages } = this.state;

    if (!showPagination || totalPages <= 1) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderTop: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'center',
        gap: theme.spacing.sm
      }}>
        <button
          disabled={currentPage <= 1}
          onClick={() => this.handlePageChange(currentPage - 1)}
          style={{
            padding: theme.spacing.sm,
            background: currentPage <= 1
              ? theme.colors.text.secondary
              : theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: currentPage <= 1 ? 'not-allowed' : 'pointer'
          }}
        >
          Previous
        </button>
        <Text variant="body2" color="secondary">
          Page {currentPage} of {totalPages}
        </Text>
        <button
          disabled={currentPage >= totalPages}
          onClick={() => this.handlePageChange(currentPage + 1)}
          style={{
            padding: theme.spacing.sm,
            background: currentPage >= totalPages
              ? theme.colors.text.secondary
              : theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer'
          }}
        >
          Next
        </button>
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

    const containerStyles = createNotificationListStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderFilters()}
        {this.renderNotificationList()}
        {this.renderPagination()}
        {children}
      </div>
    );
  }
}

export default NotificationList;
