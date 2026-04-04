/**
 * Base NotificationCard Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ComponentSize } from '../../../utils/types';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    ILoadingConfig,
    IAccessibilityConfig,
    IIconConfig,
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';

/**
 * Notification type options
 */
export type NotificationType = 'comment' | 'follow' | 'like' | 'mention' | 'share' | 'system' | 'message' | 'alert';

/**
 * Notification card variant options for different visual styles
 */
export type NotificationCardVariant = 'default' | 'compact' | 'detailed' | 'minimal';

/**
 * Notification card size options
 */
export type NotificationCardSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Notification priority levels
 */
export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

/**
 * Actor information for notification
 */
export interface INotificationActor {
  id: string;
  name: string;
  avatar?: string;
  avatarFallback?: string;
  isVerified?: boolean;
  isFollowing?: boolean;
}

/**
 * Notification action configuration
 */
export interface INotificationAction {
  id: string;
  icon?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  onClick?: () => void;
  disabled?: boolean;
}

/**
 * Notification data structure
 */
export interface INotificationData {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority?: NotificationPriority;
  actor?: INotificationActor;
  target?: {
    id: string;
    type: string;
    title?: string;
    url?: string;
  };
  metadata?: Record<string, any>;
  actions?: INotificationAction[];
}

/**
 * Base NotificationCard component interface
 * Extends IPureComponentProps with notification-specific functionality
 */
export interface IBaseNotificationCardProps extends 
    IPureComponentProps,
    IDisplayConfig,
    IIconConfig {
    /** Notification data */
    notification: INotificationData;
    /** Notification card variant */
    variant?: NotificationCardVariant;
    /** Notification card size */
    size?: NotificationCardSize;
    /** Whether to show header */
    showHeader?: boolean;
    /** Whether to show actor */
    showActor?: boolean;
    /** Whether to show timestamp */
    showTimestamp?: boolean;
    /** Whether to show actions */
    showActions?: boolean;
    /** Whether to show priority indicator */
    showPriority?: boolean;
    /** Whether to show unread indicator */
    showUnreadIndicator?: boolean;
    /** Whether to show target information */
    showTarget?: boolean;
    /** Maximum message lines */
    maxMessageLines?: number;
    /** Whether to show error state */
    hasError?: boolean;
    /** Error message */
    errorMessage?: string;
    /** Loading state */
    isLoading?: boolean;
}

/**
 * Interactive NotificationCard component interface
 * Extends base notification card with interaction patterns
 */
export interface IInteractiveNotificationCardProps extends 
    IBaseNotificationCardProps,
    IClickInteractionConfig,
    IEventHandlers {
    /** Mark as read handler */
    onMarkAsRead?: (notificationId: string) => void;
    /** Mark as unread handler */
    onMarkAsUnread?: (notificationId: string) => void;
    /** Delete handler */
    onDelete?: (notificationId: string) => void;
    /** Actor click handler */
    onActorClick?: (actorId: string) => void;
    /** Target click handler */
    onTargetClick?: (target: any) => void;
    /** Action click handler */
    onActionClick?: (actionId: string, notificationId: string) => void;
    /** Keyboard navigation support */
    keyboardNavigation?: boolean;
    /** Focus management */
    focusManagement?: boolean;
}

/**
 * Complete NotificationCard component interface
 * Combines all notification card capabilities
 */
export interface INotificationCardProps extends 
    IBaseNotificationCardProps,
    IInteractiveNotificationCardProps {
    // Complete notification card with all capabilities
}
