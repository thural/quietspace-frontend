/**
 * Notification Item Interfaces
 */

/**
 * Notification data interface
 */
export interface INotificationItemData {
  /** Unique identifier */
  id: string;
  
  /** Notification title */
  title: string;
  
  /** Notification message */
  message: string;
  
  /** Notification type */
  type: 'info' | 'success' | 'warning' | 'error';
  
  /** Read status */
  read: boolean;
  
  /** Timestamp */
  timestamp: Date;
  
  /** Sender name */
  senderName?: string;
  
  /** Avatar URL */
  avatar?: string;
}

/**
 * Notification Item Props
 */
export interface INotificationItemProps {
  /** Notification data */
  notification: INotificationItemData;
  
  /** Theme tokens */
  theme: import('@quiet-space/core-theming').ThemeTokens;
  
  /** Click handler */
  onClick?: (notification: INotificationItemData) => void;
  
  /** Mark as read handler */
  onMarkAsRead?: (notification: INotificationItemData) => void;
  
  /** Dismiss handler */
  onDismiss?: (notification: INotificationItemData) => void;
  
  /** Additional className */
  className?: string;
  
  /** Test ID */
  testId?: string;
}
