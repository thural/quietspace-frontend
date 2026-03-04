import React, { PureComponent, ReactNode } from 'react';
import { INotificationCenterProps, INotificationCenterState, INotificationData, NotificationFilter, NotificationTypeFilter } from './interfaces/INotificationCenter';
import NotificationCenter from './NotificationCenter';

/**
 * NotificationCenter Container Component
 * 
 * Container component that manages all business logic for notification display,
 * including filtering, real-time updates, and batch operations.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class NotificationCenterContainer extends PureComponent<INotificationCenterProps, INotificationCenterState> {
    static displayName = 'NotificationCenterContainer';

    private refreshTimer: NodeJS.Timeout | null = null;

    /**
     * Get initial state for component
     */
    state: INotificationCenterState = {
        notifications: [],
        unreadCount: 0,
        filter: 'all',
        typeFilter: 'all',
        showDropdown: false,
        isLoading: true,
        hasError: false,
        error: null,
        mounted: false,
        filteredNotifications: []
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.initializeNotificationCenter();
        this.setupAutoRefresh();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: INotificationCenterProps): void {
        if (prevProps.defaultFilter !== this.props.defaultFilter) {
            this.setState({ filter: this.props.defaultFilter || 'all' });
        }

        if (prevProps.defaultTypeFilter !== this.props.defaultTypeFilter) {
            this.setState({ typeFilter: this.props.defaultTypeFilter || 'all' });
        }
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.cleanupAutoRefresh();
    }

    /**
     * Initialize notification center with data
     */
    private initializeNotificationCenter = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true });

            // Simulate notification fetching
            await new Promise(resolve => setTimeout(resolve, 1000));

            const mockNotifications: INotificationData[] = [
                {
                    id: '1',
                    title: 'New Message',
                    message: 'You have a new message from John Doe',
                    type: 'chat',
                    read: false,
                    timestamp: new Date(),
                    userId: 'user1',
                    senderId: 'user2',
                    senderName: 'John Doe',
                    avatar: 'https://example.com/avatar.jpg'
                },
                {
                    id: '2',
                    title: 'Post Liked',
                    message: 'Sarah liked your recent post',
                    type: 'post',
                    read: false,
                    timestamp: new Date(Date.now() - 3600000),
                    userId: 'user1',
                    senderId: 'user3',
                    senderName: 'Sarah'
                }
            ];

            const unreadCount = mockNotifications.filter(n => !n.read).length;
            const filteredNotifications = await this.getFilteredNotifications(mockNotifications);

            this.setState({
                notifications: mockNotifications,
                unreadCount,
                filteredNotifications,
                isLoading: false
            });

        } catch (error) {
            this.setState({
                isLoading: false
            });
            console.error('NotificationCenter error:', error);
        }
    };

    /**
     * Setup auto-refresh timer
     */
    private setupAutoRefresh = (): void => {
        if (this.props.refreshInterval) {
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
     * Get filtered notifications
     */
    private getFilteredNotifications = async (notifications: INotificationData[]): Promise<INotificationData[]> => {
        let filtered = [...notifications];

        // Apply status filter
        if (this.state.filter === 'unread') {
            filtered = filtered.filter((n: INotificationData) => !n.read);
        } else if (this.state.filter === 'read') {
            filtered = filtered.filter((n: INotificationData) => n.read);
        }

        // Apply type filter
        if (this.state.typeFilter && this.state.typeFilter !== 'all') {
            filtered = filtered.filter((n: INotificationData) => n.type === this.state.typeFilter);
        }

        // Apply limit
        if (this.props.maxNotifications) {
            filtered = filtered.slice(0, this.props.maxNotifications);
        }

        return filtered;
    };

    /**
     * Handle notification click
     */
    private handleNotificationClick = (notification: INotificationData): void => {
        if (this.props.onNotificationClick) {
            this.props.onNotificationClick(notification);
        }
    };

    /**
     * Handle mark as read
     */
    private handleMarkAsRead = async (notificationId: string): Promise<void> => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));

            this.setState(prevState => ({
                notifications: prevState.notifications.map(n =>
                    n.id === notificationId ? { ...n, read: true } : n
                ),
                unreadCount: Math.max(0, prevState.unreadCount - 1)
            }));

            if (this.props.onMarkAsRead) {
                await this.props.onMarkAsRead(notificationId);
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
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            this.setState(prevState => ({
                notifications: prevState.notifications.map(n => ({ ...n, read: true })),
                unreadCount: 0
            }));

            if (this.props.onMarkAllAsRead) {
                await this.props.onMarkAllAsRead();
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
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));

            this.setState(prevState => ({
                notifications: prevState.notifications.filter(n => n.id !== notificationId),
                unreadCount: prevState.notifications.find(n => n.id === notificationId && !n.read)
                    ? Math.max(0, prevState.unreadCount - 1)
                    : prevState.unreadCount
            }));

            if (this.props.onDelete) {
                await this.props.onDelete(notificationId);
            }

        } catch (error) {
            console.error('Error deleting notification:', error);
        }
    };

    /**
     * Handle filter change
     */
    private handleFilterChange = (filter: NotificationFilter): void => {
        this.setState({ filter });
        if (this.props.onFilterChange) {
            this.props.onFilterChange(filter);
        }
    };

    /**
     * Handle type filter change
     */
    private handleTypeFilterChange = (typeFilter: NotificationTypeFilter): void => {
        this.setState({ typeFilter });
        if (this.props.onTypeFilterChange) {
            this.props.onTypeFilterChange(typeFilter);
        }
    };

    /**
     * Handle refresh
     */
    private refreshNotifications = async (): Promise<void> => {
        try {
            await this.initializeNotificationCenter();
        } catch (error) {
            console.error('Error refreshing notifications:', error);
        }
    };

    /**
     * Clear error
     */
    private clearError = (): void => {
        this.setState({ hasError: false, error: null });
    };

    /**
     * Handle error
     */
    private handleError = (error: Error): void => {
        this.setState({ hasError: true, error });
        console.error('NotificationCenter error:', error);
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            userId,
            showDropdown = false,
            defaultFilter = 'all',
            defaultTypeFilter = 'all',
            showFilters = false,
            showMarkAllRead = false,
            showDelete = false,
            showSimulation = false,
            maxNotifications,
            refreshInterval
        } = this.props;

        return (
            <NotificationCenter
                userId={userId}
                showDropdown={showDropdown}
                defaultFilter={defaultFilter}
                defaultTypeFilter={defaultTypeFilter}
                showFilters={showFilters}
                showMarkAllRead={showMarkAllRead}
                showDelete={showDelete}
                showSimulation={showSimulation}
                maxNotifications={maxNotifications}
                refreshInterval={refreshInterval}
                onNotificationClick={this.handleNotificationClick}
                onMarkAsRead={this.handleMarkAsRead}
                onMarkAllAsRead={this.handleMarkAllAsRead}
                onDelete={this.handleDelete}
                onFilterChange={this.handleFilterChange}
                onTypeFilterChange={this.handleTypeFilterChange}
                onError={this.handleError}
            />
        );
    }
}

export default NotificationCenterContainer;
