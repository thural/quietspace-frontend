/**
 * Interface for NotificationList component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for notification list props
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
 * Props interface for NotificationList component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for notification lists.
 */
export interface INotificationListProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Notification service instance - optional for dependency injection */
  notificationService?: INotificationService;

  /** Active filter for notifications */
  activeFilter?: string;

  /** Show header section */
  showHeader?: boolean;

  /** Show filter functionality */
  showFilters?: boolean;

  /** Show pagination */
  showPagination?: boolean;

  /** Page size for pagination */
  pageSize?: number;

  /** List layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Container title */
  title?: string;

  /** Filter change handler */
  onFilterChange?: (filter: string) => void;

  /** Page change handler */
  onPageChange?: (page: number) => void;

  /** Notification click handler */
  onNotificationClick?: (notificationId: string) => void;

  /** Mark all as read handler */
  onMarkAllAsRead?: () => void;

  /** Refresh handler */
  onRefresh?: () => void;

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
   * Gets notifications with pagination and filtering
   * 
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} Promise that resolves with notifications data
   * @throws {Error} When notification retrieval fails
   */
  getNotifications(params: {
    page?: number;
    pageSize?: number;
    filter?: string;
    search?: string;
  }): Promise<{
    notifications: INotificationData[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
  }>;

  /**
   * Marks notification as read
   * 
   * @param {string} notificationId - Notification ID to mark as read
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
   * @param {string} notificationId - Notification ID to delete
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When deletion fails
   */
  deleteNotification(notificationId: string): Promise<void>;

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
 * State interface for NotificationList component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for notification list flow.
 */
export interface INotificationListState {
  /** Notifications array */
  notifications: INotificationData[];

  /** Form loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Current page number */
  currentPage: number;

  /** Total number of pages */
  totalPages: number;

  /** Total number of notifications */
  totalCount: number;

  /** Active filter */
  activeFilter: string;

  /** Search query */
  searchQuery: string;

  /** Filtered notifications array */
  filteredNotifications: INotificationData[];
}
