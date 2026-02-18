import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { Text } from "@/shared/ui/components";
import { CenterContainer } from "@/shared/ui/components/layout/CenterContainer";
import React from 'react';
import { IListNotificationData, INotificationListProps, INotificationListState } from './interfaces/INotificationList';

/**
 * NotificationList Component - Class-based implementation
 * 
 * Fetches and displays a list of notifications for the user.
 * Utilizes infinite scrolling to load more notifications as the user scrolls down.
 * Notifications are filtered based on the selected category.
 * Each notification is rendered as a specific notification type card.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class NotificationList extends BaseClassComponent<INotificationListProps, INotificationListState> {
    private notificationService: NotificationService;
    private scrollContainerRef: React.RefObject<HTMLDivElement> | null = null;
    private intersectionObserver: IntersectionObserver | null = null;

    constructor(props: INotificationListProps) {
        super(props);
        this.notificationService = new NotificationService();
        this.scrollContainerRef = React.createRef<HTMLDivElement>();
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.loadNotifications();
        this.setupIntersectionObserver();
    }

    override componentDidUpdate(prevProps: INotificationListProps): void {
        if (prevProps.category !== this.props.category) {
            this.filterNotifications();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
        this.cleanupIntersectionObserver();
    }

    /**
     * Load initial notifications
     */
    private loadNotifications = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true });

            const notifications = await this.notificationService.getNotifications({
                page: 1,
                limit: this.props.maxNotifications || 50,
                category: this.props.category
            });

            this.setState({
                notifications,
                filteredNotifications: notifications,
                isLoading: false,
                hasNextPage: notifications.length >= (this.props.maxNotifications || 50)
            });
        } catch (error) {
            this.setState({
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Filter notifications based on category
     */
    private filterNotifications = (): void => {
        const { notifications, category } = this.props;
        const { category: stateCategory } = this.state;

        const filterCategory = category || stateCategory;

        if (!filterCategory || filterCategory === 'all') {
            this.setState({ filteredNotifications: notifications });
        } else {
            const filtered = notifications.filter(notification =>
                notification.type === filterCategory
            );
            this.setState({ filteredNotifications: filtered });
        }
    };

    /**
     * Setup intersection observer for infinite scroll
     */
    private setupIntersectionObserver = (): void => {
        if (!this.props.enableInfiniteScroll) {
            return;
        }

        this.intersectionObserver = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (entry.isIntersecting && this.state.hasNextPage && !this.state.isLoading) {
                    this.loadMoreNotifications();
                }
            },
            {
                root: null,
                rootMargin: '100px',
                threshold: 1.0
            }
        );

        if (this.scrollContainerRef.current) {
            this.intersectionObserver.observe(this.scrollContainerRef.current);
        }
    };

    /**
     * Cleanup intersection observer
     */
    private cleanupIntersectionObserver = (): void => {
        if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            this.intersectionObserver = null;
        }
    };

    /**
     * Load more notifications for infinite scroll
     */
    private loadMoreNotifications = async (): Promise<void> => {
        if (!this.state.hasNextPage || this.state.isLoading) {
            return;
        }

        try {
            this.setState({ isLoading: true });

            const nextPage = Math.floor(this.state.notifications.length / (this.props.maxNotifications || 50)) + 1;
            const newNotifications = await this.notificationService.getNotifications({
                page: nextPage,
                limit: this.props.maxNotifications || 50,
                category: this.props.category
            });

            const allNotifications = [...this.state.notifications, ...newNotifications];
            const hasMore = newNotifications.length >= (this.props.maxNotifications || 50);

            this.setState({
                notifications: allNotifications,
                filteredNotifications: allNotifications,
                hasNextPage: hasMore,
                isLoading: false
            });

            if (this.props.onLoadMore) {
                this.props.onLoadMore();
            }
        } catch (error) {
            this.setState({
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Handle notification click
     */
    private handleNotificationClick = (notification: IListNotificationData): void => {
        if (this.props.onNotificationClick) {
            this.props.onNotificationClick(notification);
        }

        // Mark as read if not already read
        if (!notification.read && this.props.onMarkAsRead) {
            this.handleMarkAsRead(notification.id);
        }
    };

    /**
     * Handle mark as read
     */
    private handleMarkAsRead = async (notificationId: string): Promise<void> => {
        try {
            await this.notificationService.markAsRead(notificationId);

            // Update local state
            const updatedNotifications = this.state.notifications.map(notification =>
                notification.id === notificationId
                    ? { ...notification, read: true }
                    : notification
            );

            this.setState({
                notifications: updatedNotifications,
                filteredNotifications: updatedNotifications
            });
        } catch (error) {
            this.setState({ error: error as Error });
        }
    };

    /**
     * Handle notification deletion
     */
    private handleDeleteNotification = async (notificationId: string): Promise<void> => {
        try {
            await this.notificationService.deleteNotification(notificationId);

            // Update local state
            const updatedNotifications = this.state.notifications.filter(
                notification => notification.id !== notificationId
            );

            this.setState({
                notifications: updatedNotifications,
                filteredNotifications: updatedNotifications
            });

            if (this.props.onDelete) {
                this.props.onDelete(notificationId);
            }
        } catch (error) {
            this.setState({ error: error as Error });
        }
    };

    /**
     * Get notification card component based on type
     */
    private getNotificationCard = (notification: IListNotificationData): React.ReactNode => {
        const { type, id } = notification;

        switch (type) {
            case 'comment':
            case 'comment_reaction':
            case 'comment_reply':
                return this.renderCommentNotification(notification);
            case 'follow':
            case 'follow_request':
                return this.renderFollowNotification(notification);
            case 'post':
            case 'post_reaction':
            case 'mention':
            case 'repost':
                return this.renderPostNotification(notification);
            case 'chat':
                return this.renderChatNotification(notification);
            case 'system':
                return this.renderSystemNotification(notification);
            default:
                return this.renderDefaultNotification(notification);
        }
    };

    /**
     * Render comment notification
     */
    private renderCommentNotification = (notification: IListNotificationData): React.ReactNode => {
        return (
            <div key={notification.id} className="notification-card comment">
                <div className="notification-icon">💬</div>
                <div className="notification-content">
                    <div className="notification-title">
                        {notification.senderName} commented on your post
                    </div>
                    <div className="notification-message">
                        {notification.message}
                    </div>
                    {this.renderNotificationActions(notification)}
                </div>
            </div>
        );
    };

    /**
     * Render follow notification
     */
    private renderFollowNotification = (notification: IListNotificationData): React.ReactNode => {
        return (
            <div key={notification.id} className="notification-card follow">
                <div className="notification-icon">👥</div>
                <div className="notification-content">
                    <div className="notification-title">
                        {notification.senderName} started following you
                    </div>
                    {notification.message && (
                        <div className="notification-message">
                            {notification.message}
                        </div>
                    )}
                    {this.renderNotificationActions(notification)}
                </div>
            </div>
        );
    };

    /**
     * Render post notification
     */
    private renderPostNotification = (notification: IListNotificationData): React.ReactNode => {
        return (
            <div key={notification.id} className="notification-card post">
                <div className="notification-icon">📝</div>
                <div className="notification-content">
                    <div className="notification-title">
                        {notification.senderName} {this.getPostActionText(notification.type)}
                    </div>
                    <div className="notification-message">
                        {notification.message}
                    </div>
                    {this.renderNotificationActions(notification)}
                </div>
            </div>
        );
    };

    /**
     * Render chat notification
     */
    private renderChatNotification = (notification: IListNotificationData): React.ReactNode => {
        return (
            <div key={notification.id} className="notification-card chat">
                <div className="notification-icon">💬</div>
                <div className="notification-content">
                    <div className="notification-title">
                        {notification.senderName} sent you a message
                    </div>
                    <div className="notification-message">
                        {notification.message}
                    </div>
                    {this.renderNotificationActions(notification)}
                </div>
            </div>
        );
    };

    /**
     * Render system notification
     */
    private renderSystemNotification = (notification: IListNotificationData): React.ReactNode => {
        return (
            <div key={notification.id} className="notification-card system">
                <div className="notification-icon">⚙️</div>
                <div className="notification-content">
                    <div className="notification-title">
                        System Notification
                    </div>
                    <div className="notification-message">
                        {notification.message}
                    </div>
                    {this.renderNotificationActions(notification)}
                </div>
            </div>
        );
    };

    /**
     * Render default notification
     */
    private renderDefaultNotification = (notification: IListNotificationData): React.ReactNode => {
        return (
            <div key={notification.id} className="notification-card default">
                <div className="notification-icon">🔔</div>
                <div className="notification-content">
                    <div className="notification-title">
                        {notification.senderName}
                    </div>
                    <div className="notification-message">
                        {notification.message}
                    </div>
                    {this.renderNotificationActions(notification)}
                </div>
            </div>
        );
    };

    /**
     * Get post action text based on type
     */
    private getPostActionText = (type: string): string => {
        const actionMap: Record<string, string> = {
            'post_reaction': 'reacted to your post',
            'mention': 'mentioned you in a post',
            'repost': 'reposted your post'
        };
        return actionMap[type] || 'posted something';
    };

    /**
     * Render notification actions
     */
    private renderNotificationActions = (notification: IListNotificationData): React.ReactNode => {
        const { showActions = false, showTimestamp = true } = this.props;

        return (
            <div className="notification-actions">
                {showTimestamp && this.renderTimestamp(notification)}
                {showActions && (
                    <button
                        className="action-button delete"
                        onClick={() => this.handleDeleteNotification(notification.id)}
                        aria-label="Delete notification"
                    >
                        ×
                    </button>
                )}
            </div>
        );
    };

    /**
     * Render timestamp
     */
    private renderTimestamp = (notification: IListNotificationData): React.ReactNode => {
        if (!notification.timestamp) {
            return null;
        }

        const formattedTime = new Date(notification.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        return (
            <span className="timestamp">{formattedTime}</span>
        );
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <CenterContainer>
                <div className="notification-list loading">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="skeleton-notification">
                            <div className="skeleton-icon" />
                            <div className="skeleton-content">
                                <div className="skeleton-title" />
                                <div className="skeleton-message" />
                            </div>
                        </div>
                    ))}
                </div>
            </CenterContainer>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        return (
            <CenterContainer>
                <div className="notification-list error">
                    <Text textAlign="center" color="error">
                        Error loading notifications: {error?.message}
                    </Text>
                    <button
                        className="retry-button"
                        onClick={() => this.loadNotifications()}
                    >
                        Retry
                    </button>
                </div>
            </CenterContainer>
        );
    };

    /**
     * Render empty state
     */
    private renderEmptyState = (): React.ReactNode => {
        return (
            <CenterContainer>
                <Text textAlign="center">
                    {this.props.emptyMessage || 'You have no notifications yet'}
                </Text>
            </CenterContainer>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { testId, className = '' } = this.props;
        const { hasError, error, isLoading, filteredNotifications } = this.state;

        // Handle error state
        if (hasError && error) {
            return this.renderErrorState();
        }

        // Handle loading state
        if (isLoading && filteredNotifications.length === 0) {
            return this.renderLoadingState();
        }

        // Handle empty state
        if (filteredNotifications.length === 0) {
            return this.renderEmptyState();
        }

        return (
            <div
                className={`notification-list ${className}`}
                data-testid={testId}
                ref={this.scrollContainerRef}
            >
                {filteredNotifications.map(notification => (
                    <div
                        key={notification.id}
                        className="notification-item"
                        onClick={() => this.handleNotificationClick(notification)}
                        data-notification-id={notification.id}
                        data-notification-type={notification.type}
                        data-read={notification.read}
                    >
                        {this.getNotificationCard(notification)}
                    </div>
                ))}

                {/* Load more indicator */}
                {this.state.isLoading && (
                    <div className="load-more-indicator">
                        <div className="loading-spinner">Loading...</div>
                    </div>
                )}
            </div>
        );
    }
}

/**
 * Notification service class for handling notification operations
 */
class NotificationService {
    async getNotifications(options: {
        page: number;
        limit: number;
        category?: string;
    }): Promise<IListNotificationData[]> {
        // In a real implementation, this would call an API
        console.log('Fetching notifications:', options);

        // Return mock data for now
        return [];
    }

    async markAsRead(notificationId: string): Promise<void> {
        console.log('Marking notification as read:', notificationId);
    }

    async deleteNotification(notificationId: string): Promise<void> {
        console.log('Deleting notification:', notificationId);
    }
}

export default NotificationList;