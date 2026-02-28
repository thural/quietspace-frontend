/**
 * Notification List Interfaces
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
 * Notification List Props
 */
export interface INotificationListProps {
  /** Theme tokens */
  theme: import('@quiet-space/core-theming').ThemeTokens;

  /** Array of notification data */
  notifications: INotificationItemData[];

  /** Loading state */
  loading?: boolean;

  /** Error state */
  error?: Error | null;

  /** Empty state message */
  emptyMessage?: string;

  /** Max height for scrolling */
  maxHeight?: string | number;

  /** Notification click handler */
  onNotificationClick?: (notification: INotificationItemData) => void;

  /** Mark as read handler */
  onMarkAsRead?: (notification: INotificationItemData) => void;

  /** Dismiss handler */
  onDismiss?: (notification: INotificationItemData) => void;

  /** Additional className */
  className?: string;

  /** Test ID */
  testId?: string;
}
