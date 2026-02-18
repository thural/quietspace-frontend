import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { NotificationCard as NotificationCardStyled } from "../styles/notificationCardStyles";
import { Text } from "@/shared/ui/components";
import { INotificationCardProps, INotificationCardState } from './interfaces/INotificationCard';

/**
 * NotificationCard Component - Class-based implementation
 * 
 * Displays a notification card with information about the notification's actor and message.
 * Manages the notification's "seen" state, updating it when the notification is interacted with.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class NotificationCard extends BaseClassComponent<INotificationCardProps, INotificationCardState> {
    private wasSeenRef: React.RefObject<HTMLDivElement> | null = null;

    constructor(props: INotificationCardProps) {
        super(props);
        this.wasSeenRef = React.createRef<HTMLDivElement>();
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeSeenState();
    }

    override componentDidUpdate(prevProps: INotificationCardProps): void {
        if (prevProps.notification.id !== this.props.notification.id) {
            this.initializeSeenState();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Initialize the seen state for the notification
     */
    private initializeSeenState = (): void => {
        const { notification } = this.props;
        const wasSeen = this.checkIfWasSeen();

        this.setState({
            wasSeen,
            isLoading: false
        });
    };

    /**
     * Check if notification was seen using intersection observer
     */
    private checkIfWasSeen = (): boolean => {
        // In a real implementation, this would use intersection observer
        // For now, we'll simulate based on notification state
        return this.props.notification.read || false;
    };

    /**
     * Handle marking the notification as seen
     */
    private handleSeenNotification = (): void => {
        const { notification, onMarkAsRead } = this.props;
        const { wasSeen } = this.state;

        if (notification.read || wasSeen) {
            return;
        }

        if (onMarkAsRead) {
            onMarkAsRead(notification.id);
        }

        this.setState({ wasSeen: true });
    };

    /**
     * Handle notification card click
     */
    private handleCardClick = (): void => {
        const { onClick, notification } = this.props;

        // Mark as seen when clicked
        this.handleSeenNotification();

        // Call custom onClick handler
        if (onClick) {
            onClick(notification);
        }
    };

    /**
     * Handle user interaction
     */
    private handleUserInteraction = (): void => {
        this.handleSeenNotification();
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <NotificationCardStyled className="notification-card loading">
                <div className="skeleton-avatar" />
                <div className="skeleton-content">
                    <div className="skeleton-text" />
                    <div className="skeleton-text small" />
                </div>
            </NotificationCardStyled>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        return (
            <NotificationCardStyled className="notification-card error">
                <Text size="1rem" color="error">
                    Error loading notification: {error?.message}
                </Text>
            </NotificationCardStyled>
        );
    };

    /**
     * Render notification avatar
     */
    private renderAvatar = (): React.ReactNode => {
        const { notification, showAvatar = true } = this.props;

        if (!showAvatar) {
            return null;
        }

        return (
            <div className="notification-avatar">
                <img
                    src={notification.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${notification.senderId}`}
                    alt={notification.senderName}
                    className="avatar-image"
                />
                {this.renderStatusIndicator()}
            </div>
        );
    };

    /**
     * Render status indicator
     */
    private renderStatusIndicator = (): React.ReactNode => {
        const { notification } = this.props;
        const { wasSeen } = this.state;

        if (notification.read || wasSeen) {
            return null;
        }

        return <div className="unread-indicator" />;
    };

    /**
     * Render notification content
     */
    private renderContent = (): React.ReactNode => {
        const { notification, children } = this.props;
        const { wasSeen } = this.state;

        return (
            <div className="notification-content">
                <div className="notification-header">
                    <Text size="0.875rem" weight="semibold" className="sender-name">
                        {notification.senderName}
                    </Text>
                    {this.renderTimestamp()}
                </div>

                <Text size="1rem" className="message">
                    {notification.message}
                </Text>

                {children && (
                    <div className="notification-children">
                        {children}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Render timestamp
     */
    private renderTimestamp = (): React.ReactNode => {
        const { notification, showTimestamp = true } = this.props;

        if (!showTimestamp || !notification.timestamp) {
            return null;
        }

        const formattedTime = new Date(notification.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        return (
            <Text size="0.75rem" color="secondary" className="timestamp">
                {formattedTime}
            </Text>
        );
    };

    /**
     * Render notification actions
     */
    private renderActions = (): React.ReactNode => {
        const { showActions = false, onDelete } = this.props;

        if (!showActions) {
            return null;
        }

        return (
            <div className="notification-actions">
                <button
                    className="action-button delete"
                    onClick={(e) => {
                        e.stopPropagation();
                        if (onDelete) {
                            onDelete(this.props.notification.id);
                        }
                    }}
                    aria-label="Delete notification"
                >
                    ×
                </button>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { notification, testId, className = '' } = this.props;
        const { hasError, error, isLoading } = this.state;

        // Handle error state
        if (hasError && error) {
            return this.renderErrorState();
        }

        // Handle loading state
        if (isLoading) {
            return this.renderLoadingState();
        }

        const cardClasses = [
            'notification-card',
            notification.read ? 'read' : 'unread',
            this.state.wasSeen ? 'was-seen' : '',
            className
        ].filter(Boolean).join(' ');

        return (
            <NotificationCardStyled
                ref={this.wasSeenRef}
                className={cardClasses}
                onClick={this.handleCardClick}
                onMouseEnter={this.handleUserInteraction}
                data-testid={testId}
                data-notification-id={notification.id}
                data-read={notification.read}
            >
                {this.renderAvatar()}
                {this.renderContent()}
                {this.renderActions()}
            </NotificationCardStyled>
        );
    }
}

export default NotificationCard;