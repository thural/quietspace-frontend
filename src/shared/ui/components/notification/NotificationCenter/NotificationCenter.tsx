import * as React from 'react';
import { useNotificationsDI } from '@features/notification/application/services/NotificationServiceDI';
import styles from './NotificationCenter.styles';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { INotificationCenterProps, INotificationCenterState, INotificationData, NotificationFilter, NotificationTypeFilter } from './interfaces/INotificationCenter';

/**
 * NotificationCenter Service - Handles notification operations and data management
 */
class NotificationCenterService {
  private notificationDI: any;
  private userId: string;

  constructor(userId: string, notificationDI: any) {
    this.userId = userId;
    this.notificationDI = notificationDI;
  }

  /**
   * Get notifications with filtering
   */
  async getNotifications(options?: {
    filter?: NotificationFilter;
    typeFilter?: NotificationTypeFilter;
    limit?: number;
  }): Promise<INotificationData[]> {
    try {
      let notifications = this.notificationDI.notifications || [];

      // Apply status filter
      if (options?.filter === 'unread') {
        notifications = notifications.filter((n: INotificationData) => !n.read);
      } else if (options?.filter === 'read') {
        notifications = notifications.filter((n: INotificationData) => n.read);
      }

      // Apply type filter
      if (options?.typeFilter && options.typeFilter !== 'all') {
        notifications = notifications.filter((n: INotificationData) => n.type === options.typeFilter);
      }

      // Apply limit
      if (options?.limit) {
        notifications = notifications.slice(0, options.limit);
      }

      return notifications;
    } catch (error) {
      console.error('Error getting notifications:', error);
      throw error;
    }
  }

  /**
   * Mark notification as read
   */
  async markAsRead(notificationId: string): Promise<void> {
    try {
      await this.notificationDI.markAsRead(notificationId);
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw error;
    }
  }

  /**
   * Mark all notifications as read
   */
  async markAllAsRead(): Promise<void> {
    try {
      await this.notificationDI.markAllAsRead();
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      throw error;
    }
  }

  /**
   * Delete notification
   */
  async deleteNotification(notificationId: string): Promise<void> {
    try {
      await this.notificationDI.deleteNotification(notificationId);
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw error;
    }
  }

  /**
   * Simulate notification
   */
  async simulateNotification(type: string): Promise<void> {
    try {
      await this.notificationDI.simulateNotification(type);
    } catch (error) {
      console.error('Error simulating notification:', error);
      throw error;
    }
  }

  /**
   * Get unread count
   */
  getUnreadCount(): number {
    return this.notificationDI.unreadCount || 0;
  }

  /**
   * Get loading state
   */
  getLoadingState(): boolean {
    return this.notificationDI.loading || false;
  }

  /**
   * Get error state
   */
  getErrorState(): string | null {
    return this.notificationDI.error || null;
  }

  /**
   * Refresh notifications
   */
  async refreshNotifications(): Promise<void> {
    try {
      await this.notificationDI.fetchNotifications();
    } catch (error) {
      console.error('Error refreshing notifications:', error);
      throw error;
    }
  }
}

/**
 * NotificationCenter Component - Class-based implementation
 * 
 * Complex notification management center with filtering, real-time updates, and batch operations.
 * Provides comprehensive notification handling with simulation capabilities and performance monitoring.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class NotificationCenter extends BaseClassComponent<INotificationCenterProps, INotificationCenterState> {
  private notificationService: NotificationCenterService;
  private notificationDI: any;
  private refreshTimer: NodeJS.Timeout | null = null;

  constructor(props: INotificationCenterProps) {
    super(props);

    this.notificationDI = useNotificationsDI(props.userId);
    this.notificationService = new NotificationCenterService(props.userId, this.notificationDI);

    this.state = {
      isMounted: false,
      isLoading: true,
      hasError: false,
      error: null,
      notifications: [],
      unreadCount: 0,
      filter: props.defaultFilter || 'all',
      typeFilter: props.defaultTypeFilter || 'all',
      showDropdown: props.showDropdown || false,
      filteredNotifications: []
    };
  }

  override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.initializeNotificationCenter();
    this.setupAutoRefresh();
  }

  override componentDidUpdate(prevProps: INotificationCenterProps): void {
    if (prevProps.userId !== this.props.userId) {
      this.notificationDI = useNotificationsDI(this.props.userId);
      this.notificationService = new NotificationCenterService(this.props.userId, this.notificationDI);
      this.initializeNotificationCenter();
    }

    if (prevProps.defaultFilter !== this.props.defaultFilter) {
      this.setState({ filter: this.props.defaultFilter || 'all' });
    }

    if (prevProps.defaultTypeFilter !== this.props.defaultTypeFilter) {
      this.setState({ typeFilter: this.props.defaultTypeFilter || 'all' });
    }
  }

  override componentWillUnmount(): void {
    this.setState({ isMounted: false });
    this.cleanupAutoRefresh();
  }

  /**
   * Initialize notification center with data
   */
  private initializeNotificationCenter = async (): Promise<void> => {
    try {
      this.setState({ isLoading: true, hasError: false, error: null });

      await this.notificationService.refreshNotifications();

      const notifications = this.notificationDI.notifications || [];
      const unreadCount = this.notificationService.getUnreadCount();
      const filteredNotifications = await this.getFilteredNotifications();

      this.setState({
        notifications,
        unreadCount,
        filteredNotifications,
        isLoading: false
      });

    } catch (error) {
      this.setState({
        hasError: true,
        error: error as Error,
        isLoading: false
      });

      if (this.props.onError) {
        this.props.onError(error as Error);
      }
    }
  };

  /**
   * Setup auto-refresh timer
   */
  private setupAutoRefresh = (): void => {
    if (this.props.realTimeUpdates && this.props.refreshInterval) {
      this.refreshTimer = setInterval(() => {
        this.refreshNotifications();
      }, this.props.refreshInterval);
    }
  };

  /**
   * Cleanup auto-refresh timer
   */
  private cleanupAutoRefresh = (): void => {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }
  };

  /**
   * Get filtered notifications based on current filters
   */
  private getFilteredNotifications = async (): Promise<INotificationData[]> => {
    try {
      const options: {
        filter?: NotificationFilter;
        typeFilter?: NotificationTypeFilter;
        limit?: number;
      } = {
        filter: this.state.filter,
        typeFilter: this.state.typeFilter,
      };

      if (this.props.maxNotifications !== undefined) {
        options.limit = this.props.maxNotifications;
      }

      return await this.notificationService.getNotifications(options);
    } catch (error) {
      console.error('Error getting filtered notifications:', error);
      return [];
    }
  };

  /**
   * Refresh notifications and update state
   */
  private refreshNotifications = async (): Promise<void> => {
    if (!this.state.isMounted) return;

    try {
      await this.notificationService.refreshNotifications();

      const notifications = this.notificationDI.notifications || [];
      const unreadCount = this.notificationService.getUnreadCount();
      const filteredNotifications = await this.getFilteredNotifications();

      this.setState({
        notifications,
        unreadCount,
        filteredNotifications,
        isLoading: false,
        hasError: false,
        error: null
      });

    } catch (error) {
      this.setState({
        hasError: true,
        error: error as Error,
        isLoading: false
      });
    }
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = async (filter: NotificationFilter): Promise<void> => {
    this.setState({ filter });

    const filteredNotifications = await this.getFilteredNotifications();
    this.setState({ filteredNotifications });

    if (this.props.onFilterChange) {
      this.props.onFilterChange(filter);
    }
  };

  /**
   * Handle type filter change
   */
  private handleTypeFilterChange = async (typeFilter: NotificationTypeFilter): Promise<void> => {
    this.setState({ typeFilter });

    const filteredNotifications = await this.getFilteredNotifications();
    this.setState({ filteredNotifications });

    if (this.props.onTypeFilterChange) {
      this.props.onTypeFilterChange(typeFilter);
    }
  };

  /**
   * Handle mark as read
   */
  private handleMarkAsRead = async (notificationId: string): Promise<void> => {
    try {
      await this.notificationService.markAsRead(notificationId);
      await this.refreshNotifications();

      if (this.props.onMarkAsRead) {
        this.props.onMarkAsRead(notificationId);
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  /**
   * Handle mark all as read
   */
  private handleMarkAllAsRead = async (): Promise<void> => {
    try {
      await this.notificationService.markAllAsRead();
      await this.refreshNotifications();

      if (this.props.onMarkAllAsRead) {
        this.props.onMarkAllAsRead();
      }
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  /**
   * Handle delete notification
   */
  private handleDelete = async (notificationId: string): Promise<void> => {
    try {
      await this.notificationService.deleteNotification(notificationId);
      await this.refreshNotifications();

      if (this.props.onDelete) {
        this.props.onDelete(notificationId);
      }
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  /**
   * Handle simulate notification
   */
  private handleSimulateNotification = async (type: string): Promise<void> => {
    try {
      await this.notificationService.simulateNotification(type);
      await this.refreshNotifications();
    } catch (error) {
      console.error('Error simulating notification:', error);
    }
  };

  /**
   * Toggle dropdown visibility
   */
  private toggleDropdown = (): void => {
    this.setState({ showDropdown: !this.state.showDropdown });
  };

  /**
   * Handle notification click
   */
  private handleNotificationClick = (notification: INotificationData): void => {
    if (this.props.onNotificationClick) {
      this.props.onNotificationClick(notification);
    }

    // Mark as read if not already read
    if (!notification.read) {
      this.handleMarkAsRead(notification.id);
    }
  };

  /**
   * Get notification icon based on type
   */
  private getNotificationIcon = (type: string): string => {
    const icons = {
      message: '💬',
      follow: '👥',
      like: '❤️',
      comment: '💭',
      mention: '@',
      system: '🔔',
      info: 'ℹ️',
      success: '✅',
      warning: '⚠️',
      error: '❌',
      post: '📝',
      chat: '💬'
    };
    return icons[type as keyof typeof icons] || '📢';
  };

  /**
   * Get priority color
   */
  private getPriorityColor = (priority?: string): string => {
    const colors = {
      low: '#6c757d',
      medium: '#007bff',
      high: '#fd7e14',
      urgent: '#dc3545'
    };
    return colors[priority as keyof typeof colors] || '#6c757d';
  };

  /**
   * Format timestamp
   */
  private formatTime = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  /**
   * Render loading state
   */
  private renderLoadingState = (): React.ReactNode => {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}></div>
        Loading notifications...
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderErrorState = (): React.ReactNode => {
    const { error } = this.state;
    return (
      <div style={styles.error}>
        ❌ {error?.message || 'An error occurred'}
        <button style={styles.retryButton} onClick={this.refreshNotifications}>
          Retry
        </button>
      </div>
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): React.ReactNode => {
    return (
      <div style={styles.emptyState}>
        📭 No notifications found
      </div>
    );
  };

  /**
   * Render notification header
   */
  private renderHeader = (): React.ReactNode => {
    const { unreadCount, showDropdown } = this.state;
    const { showMarkAllRead = true, showSimulation = true } = this.props;

    return (
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <h3 style={styles.title}>Notifications</h3>
          {unreadCount > 0 && (
            <span style={styles.badge}>{unreadCount}</span>
          )}
        </div>
        <div style={styles.headerRight}>
          {showSimulation && (
            <button
              style={styles.button}
              onClick={this.toggleDropdown}
            >
              ⚡
            </button>
          )}
          {showMarkAllRead && unreadCount > 0 && (
            <button
              style={styles.button}
              onClick={this.handleMarkAllAsRead}
            >
              Mark all read
            </button>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render simulation dropdown
   */
  private renderSimulationDropdown = (): React.ReactNode => {
    if (!this.state.showDropdown) return null;

    return (
      <div style={styles.dropdown}>
        <h4 style={styles.dropdownTitle}>Simulate Notifications</h4>
        {['message', 'follow', 'like', 'comment', 'mention', 'system'].map(type => (
          <button
            key={type}
            style={styles.dropdownButton}
            onClick={() => this.handleSimulateNotification(type)}
          >
            {this.getNotificationIcon(type)} {type}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Render filters
   */
  private renderFilters = (): React.ReactNode => {
    if (!this.props.showFilters) return null;

    const { filter, typeFilter } = this.state;

    return (
      <div style={styles.filters}>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Status:</label>
          <select
            style={styles.select}
            value={filter}
            onChange={(e) => this.handleFilterChange(e.target.value as NotificationFilter)}
          >
            <option value="all">All</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
        </div>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Type:</label>
          <select
            style={styles.select}
            value={typeFilter}
            onChange={(e) => this.handleTypeFilterChange(e.target.value as NotificationTypeFilter)}
          >
            <option value="all">All Types</option>
            <option value="message">Messages</option>
            <option value="follow">Follows</option>
            <option value="like">Likes</option>
            <option value="comment">Comments</option>
            <option value="mention">Mentions</option>
            <option value="system">System</option>
          </select>
        </div>
      </div>
    );
  };

  /**
   * Render notification item
   */
  private renderNotificationItem = (notification: INotificationData): React.ReactNode => {
    const { showDelete = true } = this.props;

    return (
      <div
        key={notification.id}
        style={{
          ...styles.notificationItem,
          backgroundColor: notification.read ? '#f8f9fa' : '#ffffff',
          borderLeft: `4px solid ${this.getPriorityColor(notification.priority)}`
        }}
      >
        <div style={styles.notificationContent}>
          <div style={styles.notificationHeader}>
            <span style={styles.notificationIcon}>
              {this.getNotificationIcon(notification.type)}
            </span>
            <div style={styles.notificationTitle}>
              {notification.title}
            </div>
            <div style={styles.notificationTime}>
              {this.formatTime(notification.timestamp)}
            </div>
          </div>
          <div style={styles.notificationMessage}>
            {notification.message}
          </div>
          {notification.actionUrl && (
            <button
              style={styles.actionButton}
              onClick={() => {
                // In real app, navigate to actionUrl
                console.log('Navigate to:', notification.actionUrl);
              }}
            >
              {notification.actionText || 'View'}
            </button>
          )}
        </div>
        <div style={styles.notificationActions}>
          {!notification.read && (
            <button
              style={styles.actionButton}
              onClick={() => this.handleMarkAsRead(notification.id)}
            >
              ✓
            </button>
          )}
          {showDelete && (
            <button
              style={styles.deleteButton}
              onClick={() => this.handleDelete(notification.id)}
            >
              🗑️
            </button>
          )}
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): React.ReactNode {
    const { className = '' } = this.props;
    const { isLoading, hasError, error, filteredNotifications } = this.state;

    return (
      <div className={`notification-center ${className}`} style={styles.container}>
        {/* Notification Header */}
        {this.renderHeader()}

        {/* Simulation Dropdown */}
        {this.renderSimulationDropdown()}

        {/* Filters */}
        {this.renderFilters()}

        {/* Loading State */}
        {isLoading && this.renderLoadingState()}

        {/* Error State */}
        {hasError && error && this.renderErrorState()}

        {/* Notifications List */}
        {!isLoading && !hasError && (
          <div style={styles.notificationsList}>
            {filteredNotifications.length === 0 ? (
              this.renderEmptyState()
            ) : (
              filteredNotifications.map(notification => this.renderNotificationItem(notification))
            )}
          </div>
        )}
      </div>
    );
  }
}

export default NotificationCenter;
