/**
 * Interactive NotificationCard Component Interface
 * 
 * Extends base notification card with comprehensive interaction patterns
 * for maximum reusability across different contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseNotificationCardProps, INotificationData, INotificationActor } from './INotificationCard.base';

/**
 * Interactive NotificationCard component interface
 * Extends base notification card with interaction patterns
 */
export interface IInteractiveNotificationCardProps extends 
    IBaseNotificationCardProps,
    IClickInteractionConfig {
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
