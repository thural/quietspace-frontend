/**
 * NotificationList Component - Refactored with reusable components
 * 
 * This demonstrates the refactored version using NotificationSkeleton and AsyncState
 * to eliminate duplicate state rendering code.
 */

import React from 'react';
import { NotificationSkeleton } from '../../../skeletons/NotificationSkeleton';
import { AsyncState } from '../../../AsyncState';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Mock interfaces for demonstration
interface INotificationData {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    read: boolean;
    timestamp: Date;
    senderName?: string;
    avatar?: string;
}

interface INotificationListProps {
    notifications?: INotificationData[];
    isLoading?: boolean;
    hasError?: boolean;
    error?: Error | null;
    emptyMessage?: string;
    theme?: ThemeTokens;
    className?: string;
    testId?: string;
}

interface INotificationListState {
    notifications: INotificationData[];
    filteredNotifications: INotificationData[];
    isLoading: boolean;
    hasError: boolean;
    error: Error | null;
}

/**
 * NotificationList Component - Refactored Implementation
 * 
 * Uses NotificationSkeleton and AsyncState to eliminate duplicate
 * state rendering code and provide consistent UX.
 */
class NotificationListRefactored extends React.Component<INotificationListProps, INotificationListState> {
    constructor(props: INotificationListProps) {
        super(props);
        this.state = {
            notifications: props.notifications || [],
            filteredNotifications: props.notifications || [],
            isLoading: props.isLoading || false,
            hasError: props.hasError || false,
            error: props.error || null
        };
    }

    /**
     * Handle notification click
     */
    private handleNotificationClick = (notification: INotificationData): void => {
        console.log('Notification clicked:', notification);
    };

    /**
     * Render notification item
     */
    private renderNotificationItem = (notification: INotificationData): React.ReactNode => {
        return (
            <div
                key={notification.id}
                className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                onClick={() => this.handleNotificationClick(notification)}
                data-notification-id={notification.id}
            >
                {notification.avatar && (
                    <img
                        src={notification.avatar}
                        alt={notification.senderName}
                        className="notification-avatar"
                    />
                )}

                <div className="notification-content">
                    <div className="notification-header">
                        <span className="notification-sender">{notification.senderName}</span>
                        <span className="notification-timestamp">
                            {notification.timestamp.toLocaleTimeString()}
                        </span>
                    </div>

                    <div className="notification-title">{notification.title}</div>
                    <div className="notification-message">{notification.message}</div>
                </div>

                {!notification.read && (
                    <div className="notification-indicator" />
                )}
            </div>
        );
    };

    /**
     * Render loading state using NotificationSkeleton
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <NotificationSkeleton
                theme={this.props.theme}
                count={5}
                variant="default"
                className="notification-list loading"
            />
        );
    };

    /**
     * Render error state using AsyncState
     */
    private renderErrorState = (): React.ReactNode => {
        return (
            <AsyncState
                theme={this.props.theme}
                state="error"
                error={{
                    message: this.state.error?.message ? `Error loading notifications: ${this.state.error.message}` : 'Error loading notifications',
                    showRetry: true,
                    onRetry: () => console.log('Retry clicked')
                }}
            />
        );
    };

    /**
     * Render empty state using AsyncState
     */
    private renderEmptyState = (): React.ReactNode => {
        return (
            <AsyncState
                theme={this.props.theme}
                state="empty"
                empty={{
                    message: this.props.emptyMessage || 'You have no notifications yet'
                }}
            />
        );
    };

    /**
     * Main render method using AsyncState
     */
    public render(): React.ReactNode {
        const { testId, className = '' } = this.props;
        const { hasError, isLoading, filteredNotifications } = this.state;

        return (
            <AsyncState
                theme={this.props.theme}
                state={hasError ? 'error' : isLoading ? 'loading' : filteredNotifications.length === 0 ? 'empty' : 'success'}
                error={{
                    message: this.state.error?.message ? `Error loading notifications: ${this.state.error.message}` : 'Error loading notifications',
                    showRetry: true,
                    onRetry: () => console.log('Retry clicked')
                }}
                empty={{
                    message: this.props.emptyMessage || 'You have no notifications yet'
                }}
            >
                <div
                    className={`notification-list ${className}`}
                    data-testid={testId}
                >
                    {filteredNotifications.map(notification =>
                        this.renderNotificationItem(notification)
                    )}
                </div>
            </AsyncState>
        );
    }
}

export default NotificationListRefactored;
