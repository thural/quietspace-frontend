import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";

/**
 * Notification data interface
 */
export interface INotificationData {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error' | 'comment' | 'follow' | 'post' | 'chat';
    read: boolean;
    timestamp: Date;
    userId?: string;
    senderId?: string;
    senderName?: string;
    avatar?: string;
    actionUrl?: string;
    metadata?: Record<string, any>;
    priority?: 'low' | 'medium' | 'high' | 'urgent';
}

/**
 * Props for NotificationList component
 * 
 * @interface INotificationListProps
 * @property {INotificationData[]} notifications - Array of notifications to display
 * @property {boolean} [showUnreadCount] - Whether to show unread count
 * @property {boolean} [showTimestamp] - Whether to show timestamps
 * @property {boolean} [showAvatar] - Whether to show avatars
 * @property {boolean} [compact] - Whether to show compact version
 * @property {boolean} [groupedByDate] - Whether to group notifications by date
 * @property {(notification: INotificationData) => void} [onNotificationClick] - Notification click handler
 * @property {(id: string) => Promise<void>} [onMarkAsRead] - Mark as read handler
 * @property {(id: string) => Promise<void>} [onDelete] - Delete notification handler
 * @property {boolean} [enableInfiniteScroll] - Whether to enable infinite scroll
 * @property {() => void} [onLoadMore] - Load more notifications handler
 * @property {boolean} [hasMore] - Whether there are more notifications to load
 * @property {boolean} [isLoading] - Loading state
 * @property {string} [emptyMessage] - Message to show when no notifications
 */
export interface INotificationListProps extends ISharedComponentProps {
    notifications: INotificationData[];
    showUnreadCount?: boolean;
    showTimestamp?: boolean;
    showAvatar?: boolean;
    compact?: boolean;
    groupedByDate?: boolean;
    onNotificationClick?: (notification: INotificationData) => void;
    onMarkAsRead?: (id: string) => Promise<void>;
    onDelete?: (id: string) => Promise<void>;
    enableInfiniteScroll?: boolean;
    onLoadMore?: () => void;
    hasMore?: boolean;
    isLoading?: boolean;
    emptyMessage?: string;
}

/**
 * Notification list state interface
 * 
 * @interface INotificationListState
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {INotificationData[]} groupedNotifications - Grouped notifications
 * @property {boolean} isScrolledToBottom - Whether scrolled to bottom
 */
export interface INotificationListState extends IBaseComponentState {
    isLoading: boolean;
    groupedNotifications: INotificationData[];
    isScrolledToBottom: boolean;
}
