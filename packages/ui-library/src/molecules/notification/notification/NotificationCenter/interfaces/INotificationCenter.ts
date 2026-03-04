import { ISharedComponentProps } from "@/interfaces/ISharedComponents";
import { IBaseComponentState } from "../../../base/BaseClassComponent";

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
    actionText?: string;
    metadata?: Record<string, any>;
    priority?: 'low' | 'medium' | 'high' | 'urgent';
}

/**
 * Notification filter types
 */
export type NotificationFilter = 'all' | 'unread' | 'read';
export type NotificationTypeFilter = 'all' | 'info' | 'success' | 'warning' | 'error' | 'comment' | 'follow' | 'post' | 'chat';

/**
 * Props for NotificationCenter component
 * 
 * @interface INotificationCenterProps
 * @property {string} userId - User ID for notifications
 * @property {boolean} [showDropdown] - Whether to show dropdown
 * @property {NotificationFilter} [defaultFilter] - Default filter state
 * @property {NotificationTypeFilter} [defaultTypeFilter] - Default type filter
 * @property {boolean} [showFilters] - Whether to show filter options
 * @property {boolean} [showMarkAllRead] - Whether to show mark all as read button
 * @property {boolean} [showDelete] - Whether to show delete options
 * @property {boolean} [showSimulation] - Whether to show simulation dropdown
 * @property {(notification: INotificationData) => void} [onNotificationClick] - Notification click handler
 * @property {(id: string) => Promise<void>} [onMarkAsRead] - Mark as read handler
 * @property {() => Promise<void>} [onMarkAllAsRead] - Mark all as read handler
 * @property {(id: string) => Promise<void>} [onDelete] - Delete notification handler
 * @property {(type: NotificationTypeFilter) => void} [onTypeFilterChange] - Type filter change handler
 * @property {(filter: NotificationFilter) => void} [onFilterChange] - Filter change handler
 * @property {(error: Error) => void} [onError] - Error handler
 * @property {number} [maxNotifications] - Maximum notifications to display
 * @property {number} [refreshInterval] - Auto-refresh interval in milliseconds
 * @property {boolean} [realTimeUpdates] - Whether to enable real-time updates
 * @property {boolean} [compact] - Whether to show compact version
 */
export interface INotificationCenterProps extends ISharedComponentProps {
    userId: string;
    showDropdown?: boolean;
    defaultFilter?: NotificationFilter;
    defaultTypeFilter?: NotificationTypeFilter;
    showFilters?: boolean;
    showMarkAllRead?: boolean;
    showDelete?: boolean;
    showSimulation?: boolean;
    onNotificationClick?: (notification: INotificationData) => void;
    onMarkAsRead?: (id: string) => Promise<void>;
    onMarkAllAsRead?: () => Promise<void>;
    onDelete?: (id: string) => Promise<void>;
    onTypeFilterChange?: (type: NotificationTypeFilter) => void;
    onFilterChange?: (filter: NotificationFilter) => void;
    onError?: (error: Error) => void;
    maxNotifications?: number;
    refreshInterval?: number;
    realTimeUpdates?: boolean;
    compact?: boolean;
}

/**
 * Notification center state interface
 * 
 * @interface INotificationCenterState
 * @property {INotificationData[]} notifications - Available notifications
 * @property {number} unreadCount - Number of unread notifications
 * @property {NotificationFilter} filter - Current filter
 * @property {NotificationTypeFilter} typeFilter - Current type filter
 * @property {boolean} showDropdown - Dropdown visibility
 * @property {boolean} isLoading - Loading state
 * @property {boolean} hasError - Error state
 * @property {Error | null} error - Error state
 * @property {INotificationData[]} filteredNotifications - Filtered notifications
 */
export interface INotificationCenterState extends IBaseComponentState {
    notifications: INotificationData[];
    unreadCount: number;
    filter: NotificationFilter;
    typeFilter: NotificationTypeFilter;
    showDropdown: boolean;
    isLoading: boolean;
    hasError: boolean;
    error: Error | null;
    filteredNotifications: INotificationData[];
}
