/**
 * Interface for NotificationContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for notification container props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - Business logic integration patterns
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Notification item interface
 * 
 * Defines the structure of notification data
 * with explicit typing for enterprise validation.
 */
export interface INotificationItem {
  /** Notification unique identifier */
  id: string;

  /** Notification type */
  type: 'request' | 'reply' | 'repost' | 'mention';

  /** Notification title */
  title: string;

  /** Notification message */
  message: string;

  /** Sender information */
  sender: {
    id: string;
    name: string;
    avatar: string;
  };

  /** Timestamp */
  timestamp: string;

  /** Whether the notification is read */
  isRead: boolean;

  /** Creation date */
  createdAt: string;

  /** Optional notification metadata */
  metadata?: Record<string, any>;
}

/**
 * Notification service interface
 * 
 * Defines the contract for notification services
 * following dependency inversion principle.
 */
export interface INotificationService {
  /**
   * Gets notifications for the user
   * 
   * @returns {Promise<INotificationItem[]>} Promise that resolves with notifications
   * @throws {Error} When notification retrieval fails
   */
  getNotifications(): Promise<INotificationItem[]>;

  /**
   * Marks a notification as read
   * 
   * @param {string} notificationId - Notification ID
   * @returns {Promise<void>} Promise that resolves on successful mark
   * @throws {Error} When marking fails
   */
  markAsRead(notificationId: string): Promise<void>;

  /**
   * Marks all notifications as read
   * 
   * @returns {Promise<void>} Promise that resolves on successful mark
   * @throws {Error} When marking fails
   */
  markAllAsRead(): Promise<void>;

  /**
   * Deletes a notification
   * 
   * @param {string} notificationId - Notification ID
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When deletion fails
   */
  deleteNotification(notificationId: string): Promise<void>;

  /**
   * Gets unread notification count
   * 
   * @returns {Promise<number>} Promise that resolves with unread count
   * @throws {Error} When count retrieval fails
   */
  getUnreadCount(): Promise<number>;
}

/**
 * Props interface for NotificationContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for notifications.
 */
export interface INotificationContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Notification service instance - optional for dependency injection */
  notificationService?: INotificationService;

  /** Show header section */
  showHeader?: boolean;

  /** Show filter controls */
  showFilter?: boolean;

  /** Active notification filter */
  activeFilter?: string;

  /** Container layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Container title */
  title?: string;

  /** Notification selection handler */
  onNotificationClick?: (notificationId: string) => void;

  /** Filter change handler */
  onFilterChange?: (filter: string) => void;

  /** Mark as read handler */
  onMarkAsRead?: (notificationId: string) => void;

  /** Mark all as read handler */
  onMarkAllAsRead?: () => void;

  /** Refresh handler */
  onRefresh?: () => void;

  /** Notifications load handler */
  onNotificationsLoad?: (notifications: INotificationItem[]) => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for NotificationContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for notification flow.
 */
export interface INotificationContainerState {
  /** Current notifications */
  notifications: INotificationItem[];

  /** Notification loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Active filter */
  activeFilter: string;

  /** Unread notification count */
  unreadCount: number;
}
