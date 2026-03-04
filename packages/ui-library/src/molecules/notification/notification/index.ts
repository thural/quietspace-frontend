/**
 * Notification Components Export
 * 
 * Clean barrel export for all notification components following
 * decoupled architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main Notification Components
export { default as NotificationCenter } from './NotificationCenter';
export type {
    INotificationCenterProps,
    INotificationCenterState,
    INotificationData,
    NotificationFilter,
    NotificationTypeFilter
} from './NotificationCenter/interfaces/INotificationCenter';

export { default as NotificationContainer } from './NotificationContainer';
export type {
    INotificationContainerProps,
    INotificationContainerState,
    INotificationTab
} from './NotificationContainer/interfaces/INotificationContainer';

export { default as NotificationList } from './NotificationList';
export type {
    INotificationListProps,
    INotificationListState,
    INotificationData as IListNotificationData
} from './NotificationList/interfaces/INotificationList';

export { default as NotificationCard } from './NotificationCard';
export { default as NotificationCardContainer } from './NotificationCard/NotificationCardContainer';
export type {
    INotificationCardProps,
    INotificationCardState,
    INotificationData as ICardNotificationData
} from './NotificationCard/interfaces/INotificationCard';
export type {
    INotificationCardContainerProps,
    INotificationCardContainerState
} from './NotificationCard/NotificationCardContainer';

// Enterprise Components
export { default as EnterpriseNotificationCenter } from './EnterpriseNotificationCenter';
export type {
    IEnterpriseNotificationCenterProps,
    IEnterpriseNotificationCenterState,
    INotificationData as IEnterpriseNotificationData,
    IEnterpriseNotificationSettings
} from './EnterpriseNotificationCenter/interfaces/IEnterpriseNotificationCenter';

export { default as RealTimeNotificationManager } from './RealTimeNotificationManager';
export type {
    IRealTimeNotificationManagerProps,
    IRealTimeNotificationManagerState,
    INotificationData as IRealTimeNotificationData,
    INotificationEvent,
    ConnectionStatus
} from './RealTimeNotificationManager/interfaces/IRRealTimeNotificationManager';

// Re-export common interfaces
export type { ISharedComponentProps } from "@/interfaces/ISharedComponents";
