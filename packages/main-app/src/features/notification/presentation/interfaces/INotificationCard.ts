/**
 * Interface for NotificationCard component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for notification card props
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
 * Notification data interface
 * 
 * Defines the structure of notification data
 * with explicit typing for enterprise validation.
 */
export interface INotificationData {
  /** Notification unique identifier */
  id: string;

  /** Notification type */
  type: 'comment' | 'follow' | 'like' | 'mention' | 'share' | 'system';

  /** Notification title */
  title: string;

  /** Notification message */
  message: string;

  /** Notification timestamp */
  timestamp: string;

  /** Whether the notification is read */
  isRead: boolean;

  /** Actor information */
  actor?: {
    id: string;
    name: string;
    avatar: string;
  };

  /** Optional notification metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for NotificationCard component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for notification cards.
 */
export interface INotificationCardProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Notification data to display */
  notification: INotificationData;

  /** Notification service instance - optional for dependency injection */
  notificationService?: INotificationService;

  /** Show header section */
  showHeader?: boolean;

  /** Show action buttons */
  showActions?: boolean;

  /** Card layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Card click handler */
  onClick?: (notificationId: string) => void;

  /** Mark as read handler */
  onMarkAsRead?: (notificationId: string) => void;

  /** Delete handler */
  onDelete?: (notificationId: string) => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * Notification service interface
 * 
 * Defines the contract for notification services
 * following dependency inversion principle.
 */
export interface INotificationService {
  /**
   * Marks notification as read
   * 
   * @param {string} notificationId - Notification ID to mark as read
   * @returns {Promise<void>} Promise that resolves on successful mark
   * @throws {Error} When marking fails
   */
  markAsRead(notificationId: string): Promise<void>;

  /**
   * Deletes a notification
   * 
   * @param {string} notificationId - Notification ID to delete
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When deletion fails
   */
  deleteNotification(notificationId: string): Promise<void>;

  /**
   * Gets notification data
   * 
   * @param {string} notificationId - Notification ID
   * @returns {Promise<INotificationData>} Promise that resolves with notification data
   * @throws {Error} When retrieval fails
   */
  getNotification(notificationId: string): Promise<INotificationData>;

  /**
   * Gets notification settings
   * 
   * @returns {Promise<Object>} Promise that resolves with notification settings
   * @throws {Error} When settings retrieval fails
   */
  getNotificationSettings(): Promise<{
    emailNotifications: boolean;
    pushNotifications: boolean;
    inAppNotifications: boolean;
    types: Record<string, boolean>;
  }>;

  /**
   * Updates notification settings
   * 
   * @param {Object} settings - Settings to update
   * @returns {Promise<Object>} Promise that resolves with updated settings
   * @throws {Error} When settings update fails
   */
  updateNotificationSettings(settings: {
    emailNotifications?: boolean;
    pushNotifications?: boolean;
    inAppNotifications?: boolean;
    types?: Record<string, boolean>;
  }): Promise<{
    emailNotifications: boolean;
    pushNotifications: boolean;
    inAppNotifications: boolean;
    types: Record<string, boolean>;
  }>;
}

/**
 * State interface for NotificationCard component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for notification card flow.
 */
export interface INotificationCardState {
  /** Notification data */
  notification: INotificationData | null;

  /** Form loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Whether notification is seen */
  isSeen: boolean;

  /** Processing state flag */
  isProcessing: boolean;
}
