import { IBaseComponentProps, IBaseComponentState } from "../../../base/BaseClassComponent";
import type { ThemeTokens } from '@quiet-space/core-theming';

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
 * Enterprise notification settings
 */
export interface IEnterpriseNotificationSettings {
    enableEmailNotifications: boolean;
    enablePushNotifications: boolean;
    enableInAppNotifications: boolean;
    quietHours: {
        enabled: boolean;
        startTime: string;
        endTime: string;
        timezone: string;
    };
    sound: {
        enabled: boolean;
        volume: number;
        type: 'default' | 'gentle' | 'alert';
    };
    appearance: {
        position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
        duration: number;
        showAvatar: boolean;
        showTimestamp: boolean;
    };
    frequency: 'real-time' | 'batched' | 'scheduled';
    categories: {
        comments: boolean;
        follows: boolean;
        mentions: boolean;
        posts: boolean;
        system: boolean;
    };
}

/**
 * Props for Enterprise notification center props interface
 * 
 * @interface IEnterpriseNotificationCenterProps
 * @property {string} userId - User identifier
 * @property {string} [organizationId] - Organization identifier
 * @property {IEnterpriseNotificationSettings} [settings] - Notification settings
 * @property {boolean} [showSettings] - Whether to show settings panel
 * @property {boolean} [showAnalytics] - Whether to show analytics panel
 * @property {boolean} [enableBatching] - Whether to enable notification batching
 * @property {boolean} [enablePrioritization] - Whether to enable notification prioritization
 * @property {(settings: IEnterpriseNotificationSettings) => void} [onSettingsChange] - Settings change handler
 * @property {(notification: INotificationData) => void} [onNotificationClick] - Notification click handler
 * @property {(error: Error) => void} [onError] - Error handler
 * @property {number} [maxNotifications] - Maximum notifications to display
 * @property {boolean} [realTimeUpdates] - Whether to enable real-time updates
 * @property {ThemeTokens} [theme] - Theme tokens object
 */
export interface IEnterpriseNotificationCenterProps extends IBaseComponentProps {
    userId: string;
    organizationId?: string;
    settings?: IEnterpriseNotificationSettings;
    showSettings?: boolean;
    showAnalytics?: boolean;
    enableBatching?: boolean;
    enablePrioritization?: boolean;
    onSettingsChange?: (settings: IEnterpriseNotificationSettings) => void;
    onNotificationClick?: (notification: INotificationData) => void;
    onError?: (error: Error) => void;
    maxNotifications?: number;
    realTimeUpdates?: boolean;
    theme?: ThemeTokens;
}

/**
 * Enterprise notification center state interface
 * 
 * @interface IEnterpriseNotificationCenterState
 * @property {INotificationData[]} notifications - Available notifications
 * @property {IEnterpriseNotificationSettings} settings - Current settings
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {boolean} showSettings - Settings panel visibility
 * @property {boolean} showAnalytics - Analytics panel visibility
 * @property {any} analyticsData - Analytics data
 */
export interface IEnterpriseNotificationCenterState extends IBaseComponentState {
    notifications: INotificationData[];
    settings: IEnterpriseNotificationSettings;
    isLoading: boolean;
    showSettings: boolean;
    showAnalytics: boolean;
    analyticsData: any;
}
