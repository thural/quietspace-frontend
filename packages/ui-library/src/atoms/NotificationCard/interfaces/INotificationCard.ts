/**
 * Complete NotificationCard Component Interface
 * 
 * Unified interface combining all notification card capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseNotificationCardProps } from './INotificationCard.base';
import type { IInteractiveNotificationCardProps } from './INotificationCard.interactive';

/**
 * Complete NotificationCard component interface
 * Combines all notification card capabilities
 */
export interface INotificationCardProps extends 
    IBaseNotificationCardProps,
    IInteractiveNotificationCardProps {
    // Complete notification card with all capabilities
}

// Re-export base and interactive interfaces for convenience
export type { IBaseNotificationCardProps } from './INotificationCard.base';
export type { IInteractiveNotificationCardProps } from './INotificationCard.interactive';
