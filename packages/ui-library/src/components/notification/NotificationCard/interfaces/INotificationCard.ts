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
 * Props for NotificationCard component
 * 
 * @interface INotificationCardProps
 * @property {INotificationData} notification - Notification data to display
 * @property {boolean} [showAvatar] - Whether to show avatar
 * @property {boolean} [showTimestamp] - Whether to show timestamp
 * @property {boolean} [showUnreadIndicator] - Whether to show unread indicator
 * @property {boolean} [compact] - Whether to show compact version
 * @property {(notification: INotificationData) => void} [onClick] - Click handler
 * @property {(id: string) => Promise<void>} [onMarkAsRead] - Mark as read handler
 * @property {(id: string) => Promise<void>} [onDelete] - Delete handler
 * @property {boolean} [showActions] - Whether to show action buttons
 * @property {string} [className] - Additional CSS classes
 */
export interface INotificationCardProps extends ISharedComponentProps {
    notification: INotificationData;
    showAvatar?: boolean;
    showTimestamp?: boolean;
    showUnreadIndicator?: boolean;
    compact?: boolean;
    onClick?: (notification: INotificationData) => void;
    onMarkAsRead?: (id: string) => Promise<void>;
    onDelete?: (id: string) => Promise<void>;
    showActions?: boolean;
}

/**
 * Notification card state interface
 * 
 * @interface INotificationCardState
 * @property {boolean} isHovered - Hover state
 * @property {boolean} isAnimating - Animation state
 * @property {Error | null} error - Error state
 */
export interface INotificationCardState extends IBaseComponentState {
    isHovered: boolean;
    isAnimating: boolean;
}
