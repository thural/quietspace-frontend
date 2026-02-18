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
 * WebSocket connection status
 */
export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'error' | 'reconnecting';

/**
 * Real-time notification event
 */
export interface INotificationEvent {
    type: 'new_notification' | 'notification_read' | 'notification_deleted' | 'connection_status';
    data: INotificationData | ConnectionStatus;
    timestamp: Date;
}

/**
 * Props for RealTimeNotificationManager component
 * 
 * @interface IRealTimeNotificationManagerProps
 * @property {string} userId - User ID for real-time notifications
 * @property {string} [websocketUrl] - WebSocket server URL
 * @property {boolean} [autoConnect] - Whether to auto-connect on mount
 * @property {boolean} [enableReconnect] - Whether to enable auto-reconnect
 * @property {number} [reconnectInterval] - Reconnection interval in milliseconds
 * @property {number} [maxReconnectAttempts] - Maximum reconnection attempts
 * @property {(notification: INotificationData) => void} [onNotificationReceived] - New notification handler
 * @property {(event: INotificationEvent) => void} [onEvent] - General event handler
 * @property {(status: ConnectionStatus) => void} [onConnectionStatusChange] - Connection status change handler
 * @property {(error: Error) => void} [onError] - Error handler
 * @property {boolean} [enableHeartbeat] - Whether to enable heartbeat
 * @property {number} [heartbeatInterval] - Heartbeat interval in milliseconds
 * @property {string[]} [notificationTypes] - Notification types to subscribe to
 */
export interface IRealTimeNotificationManagerProps extends ISharedComponentProps {
    userId: string;
    websocketUrl?: string;
    autoConnect?: boolean;
    enableReconnect?: boolean;
    reconnectInterval?: number;
    maxReconnectAttempts?: number;
    onNotificationReceived?: (notification: INotificationData) => void;
    onEvent?: (event: INotificationEvent) => void;
    onConnectionStatusChange?: (status: ConnectionStatus) => void;
    onError?: (error: Error) => void;
    enableHeartbeat?: boolean;
    heartbeatInterval?: number;
    notificationTypes?: string[];
}

/**
 * Real-time notification manager state interface
 * 
 * @interface IRealTimeNotificationManagerState
 * @property {ConnectionStatus} connectionStatus - Current connection status
 * @property {WebSocket | null} websocket - WebSocket instance
 * @property {INotificationData[]} pendingNotifications - Pending notifications
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {number} reconnectAttempts - Current reconnection attempts
 * @property {NodeJS.Timeout | null} heartbeatInterval - Heartbeat interval
 * @property {NodeJS.Timeout | null} reconnectTimeout - Reconnection timeout
 */
export interface IRealTimeNotificationManagerState extends IBaseComponentState {
    connectionStatus: ConnectionStatus;
    websocket: WebSocket | null;
    pendingNotifications: INotificationData[];
    reconnectAttempts: number;
    heartbeatInterval: NodeJS.Timeout | null;
    reconnectTimeout: NodeJS.Timeout | null;
}
