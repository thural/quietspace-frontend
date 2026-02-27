/**
 * Chat Notification Manager - Enterprise Edition
 * 
 * This component provides chat-specific notification management that was previously
 * mixed within the chat feature. Now properly separated into the notification feature.
 * 
 * Features:
 * - Enterprise-grade notification management
 * - Chat-specific notification types
 * - Real-time updates
 * - Theme integration
 */

import { Button, Container, Text } from '@quiet-space/ui-library';
import React, { ReactNode, createContext, useContext } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from "@/shared/components/base/BaseClassComponent";

/**
 * Chat notification interface
 */
export interface IChatNotification {
    id: string;
    chatId: string;
    type: 'new_message' | 'mention' | 'reaction' | 'user_joined' | 'user_left' | 'typing';
    title: string;
    message: string;
    sender?: {
        id: string;
        name: string;
        avatar?: string;
    };
    timestamp: Date;
    read: boolean;
    metadata?: {
        messageId?: string;
        preview?: string;
        actionUrl?: string;
    };
}

/**
 * Chat notification manager context
 */
interface IChatNotificationContextType {
    notifications: IChatNotification[];
    unreadCount: number;
    addNotification: (notification: Omit<IChatNotification, 'id' | 'timestamp'>) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    clearNotifications: () => void;
    getNotificationsByChat: (chatId: string) => IChatNotification[];
}

/**
 * Chat notification context
 */
const ChatNotificationContext = createContext<IChatNotificationContextType | null>(null);

/**
 * Chat Notification Manager Props
 */
interface IChatNotificationManagerProps extends IBaseComponentProps {
    children: React.ReactNode;
    userId: string;
}

/**
 * Chat Notification Manager State
 */
interface IChatNotificationManagerState extends IBaseComponentState {
    notifications: IChatNotification[];
}

/**
 * Enterprise Chat Notification Manager Component
 * 
 * Manages chat-specific notifications that were previously mixed
 * within the chat feature, now properly separated.
 */
export class ChatNotificationManager extends BaseClassComponent<IChatNotificationManagerProps, IChatNotificationManagerState> {
    static displayName = 'ChatNotificationManager';

    static defaultProps: Partial<IChatNotificationManagerProps> = {
        userId: ''
    };

    protected override getInitialState(): Partial<IChatNotificationManagerState> {
        return {
            notifications: []
        };
    }

    /**
     * Generate unique notification ID
     */
    private generateNotificationId = (): string => {
        return `chat-notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    };

    /**
     * Add notification
     */
    private addNotification = (notification: Omit<IChatNotification, 'id' | 'timestamp'>): void => {
        const id = this.generateNotificationId();
        const timestamp = new Date();

        const newNotification: IChatNotification = {
            id,
            ...notification,
            timestamp,
            read: false
        };

        this.safeSetState(prev => ({
            notifications: [newNotification, ...prev.notifications]
        }));
    };

    /**
     * Mark as read
     */
    private markAsRead = (id: string): void => {
        this.safeSetState(prev => ({
            notifications: prev.notifications.map(n =>
                n.id === id ? { ...n, read: true } : n
            )
        }));
    };

    /**
     * Mark all as read
     */
    private markAllAsRead = (): void => {
        this.safeSetState(prev => ({
            notifications: prev.notifications.map(n => ({ ...n, read: true }))
        }));
    };

    /**
     * Clear notifications
     */
    private clearNotifications = (): void => {
        this.safeSetState({ notifications: [] });
    };

    /**
     * Get notifications by chat
     */
    private getNotificationsByChat = (chatId: string): IChatNotification[] => {
        return this.state.notifications.filter(n => n.chatId === chatId);
    };

    /**
     * Calculate unread count
     */
    private getUnreadCount = (): number => {
        return this.state.notifications.filter(n => !n.read).length;
    };

    /**
     * Get context value
     */
    private getContextValue = (): IChatNotificationContextType => {
        return {
            notifications: this.state.notifications,
            unreadCount: this.getUnreadCount(),
            addNotification: this.addNotification,
            markAsRead: this.markAsRead,
            markAllAsRead: this.markAllAsRead,
            clearNotifications: this.clearNotifications,
            getNotificationsByChat: this.getNotificationsByChat
        };
    };

    protected override renderContent(): ReactNode {
        const { children } = this.props;
        const contextValue = this.getContextValue();

        return (
            <ChatNotificationContext.Provider value={contextValue}>
                {children}
            </ChatNotificationContext.Provider>
        );
    }
}

/**
 * Hook to use chat notification context
 */
export const useChatNotifications = (): IChatNotificationContextType => {
    const context = useContext(ChatNotificationContext);
    if (!context) {
        throw new Error('useChatNotifications must be used within a ChatNotificationManager');
    }
    return context;
};

/**
 * Chat Notification Bell Props
 */
interface IChatNotificationBellProps extends IBaseComponentProps {
    className?: string;
    onClick?: () => void;
}

/**
 * Chat Notification Bell Component State
 */
interface IChatNotificationBellState extends IBaseComponentState {
    unreadCount: number;
}

/**
 * Chat Notification Bell Component
 */
export class ChatNotificationBell extends BaseClassComponent<IChatNotificationBellProps, IChatNotificationBellState> {
    static displayName = 'ChatNotificationBell';

    static defaultProps: Partial<IChatNotificationBellProps> = {};

    protected override getInitialState(): Partial<IChatNotificationBellState> {
        return {
            unreadCount: 0
        };
    }

    /**
     * Handle click event
     */
    private handleClick = (): void => {
        this.props.onClick?.();
    };

    protected override renderContent(): ReactNode {
        const { className } = this.props;
        const { unreadCount } = this.state;

        return (
            <Container
                className={`chat-notification-bell ${className || ''}`}
                onClick={this.handleClick}
                style={{
                    position: 'relative',
                    cursor: 'pointer',
                    padding: '8px'
                }}
            >
                <Text variant="h6">💬</Text>
                {unreadCount > 0 && (
                    <Container
                        style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            backgroundColor: '#3b82f6',
                            color: 'white',
                            borderRadius: '50%',
                            minWidth: '16px',
                            height: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px',
                            fontWeight: 'bold'
                        }}
                    >
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </Container>
                )}
            </Container>
        );
    }
}

/**
 * Chat Notification Item Props
 */
interface IChatNotificationItemProps extends IBaseComponentProps {
    notification: IChatNotification;
    onRead?: (id: string) => void;
    onRemove?: (id: string) => void;
}

/**
 * Chat Notification Item Component State
 */
interface IChatNotificationItemState extends IBaseComponentState { }

/**
 * Chat Notification Item Component
 */
export class ChatNotificationItem extends BaseClassComponent<IChatNotificationItemProps, IChatNotificationItemState> {
    static displayName = 'ChatNotificationItem';

    static defaultProps: Partial<IChatNotificationItemProps> = {};

    protected override getInitialState(): Partial<IChatNotificationItemState> {
        return {};
    }

    /**
     * Get notification icon
     */
    private getNotificationIcon = (type: string): string => {
        switch (type) {
            case 'new_message': return '💬';
            case 'mention': return '@';
            case 'reaction': return '❤️';
            case 'user_joined': return '👤';
            case 'user_left': return '👋';
            case 'typing': return '⌨️';
            default: return '💬';
        }
    };

    /**
     * Handle read click
     */
    private handleReadClick = (): void => {
        this.props.onRead?.(this.props.notification.id);
    };

    /**
     * Handle remove click
     */
    private handleRemoveClick = (): void => {
        this.props.onRemove?.(this.props.notification.id);
    };

    protected override renderContent(): ReactNode {
        const { notification } = this.props;

        return (
            <Container
                style={{
                    padding: '16px',
                    borderBottom: '1px solid #e5e7eb',
                    backgroundColor: notification.read
                        ? '#ffffff'
                        : '#f9fafb',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                }}
            >
                <Container style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    {/* Notification icon */}
                    <Container style={{ fontSize: '24px' }}>
                        {this.getNotificationIcon(notification.type)}
                    </Container>

                    {/* Notification content */}
                    <Container style={{ flex: 1 }}>
                        <Container style={{ marginBottom: '4px' }}>
                            <Text
                                variant="h6"
                                style={{
                                    fontWeight: notification.read ? 'normal' : 'bold'
                                }}
                            >
                                {notification.title}
                            </Text>
                        </Container>

                        <Text variant="body2" color="textSecondary">
                            {notification.message}
                        </Text>

                        {notification.metadata?.preview && (
                            <Container style={{ marginTop: '4px' }}>
                                <Text variant="body2" color="textSecondary" style={{ fontStyle: 'italic' }}>
                                    "{notification.metadata.preview}"
                                </Text>
                            </Container>
                        )}

                        <Container style={{ marginTop: '4px' }}>
                            <Text variant="caption" color="textSecondary">
                                {notification.timestamp.toLocaleString()}
                            </Text>
                        </Container>
                    </Container>

                    {/* Actions */}
                    <Container style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {!notification.read && (
                            <Button
                                variant="secondary"
                                size="xs"
                                onClick={this.handleReadClick}
                            >
                                ✓
                            </Button>
                        )}

                        <Button
                            variant="secondary"
                            size="xs"
                            onClick={this.handleRemoveClick}
                        >
                            ×
                        </Button>
                    </Container>
                </Container>
            </Container>
        );
    }
}

/**
 * Chat Notification List Props
 */
interface IChatNotificationListProps extends IBaseComponentProps {
    maxItems?: number;
    onNotificationClick?: (notification: IChatNotification) => void;
}

/**
 * Chat Notification List Component State
 */
interface IChatNotificationListState extends IBaseComponentState {
    notifications: IChatNotification[];
}

/**
 * Chat Notification List Component
 */
export class ChatNotificationList extends BaseClassComponent<IChatNotificationListProps, IChatNotificationListState> {
    static displayName = 'ChatNotificationList';

    static defaultProps: Partial<IChatNotificationListProps> = {
        maxItems: 10
    };

    protected override getInitialState(): Partial<IChatNotificationListState> {
        return {
            notifications: []
        };
    }

    /**
     * Handle mark as read
     */
    private handleMarkAsRead = (id: string): void => {
        // In a real implementation, this would mark the notification as read
        console.log('Mark as read:', id);
    };

    protected override renderContent(): ReactNode {
        const { maxItems = 10 } = this.props;
        const { notifications } = this.state;

        const displayNotifications = notifications.slice(0, maxItems);

        if (displayNotifications.length === 0) {
            return (
                <Container style={{ padding: '24px' }}>
                    <Text variant="body1" color="textSecondary" textAlign="center">
                        No chat notifications
                    </Text>
                </Container>
            );
        }

        return (
            <Container>
                {displayNotifications.map(notification => (
                    <ChatNotificationItem
                        key={notification.id}
                        notification={notification}
                        onRead={this.handleMarkAsRead}
                        onRemove={() => {
                            // In a real implementation, this would remove the notification
                            console.log('Remove notification:', notification.id);
                        }}
                    />
                ))}
            </Container>
        );
    }
}

export default ChatNotificationManager;
