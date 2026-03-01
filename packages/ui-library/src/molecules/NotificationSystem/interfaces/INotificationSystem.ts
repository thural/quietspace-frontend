/**
 * NotificationSystem Component Interface
 * 
 * Enterprise-grade interface for notification system component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * NotificationSystem variant types
 */
export type NotificationSystemVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * NotificationSystem position types
 */
export type NotificationSystemPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

/**
 * NotificationSystem animation types
 */
export type NotificationSystemAnimation = 'slide' | 'fade' | 'bounce' | 'scale' | 'flip';

/**
 * NotificationSystem notification type
 */
export interface NotificationSystemNotification {
  /** Notification ID */
  id: string;
  /** Notification title */
  title?: string;
  /** Notification message */
  message: string;
  /** Notification type */
  type: 'info' | 'success' | 'warning' | 'error';
  /** Notification duration in milliseconds */
  duration?: number;
  /** Notification is persistent */
  persistent?: boolean;
  /** Notification is closable */
  closable?: boolean;
  /** Notification icon */
  icon?: ReactNode;
  /** Notification action */
  action?: {
    label: string;
    onClick: () => void;
  };
  /** Notification timestamp */
  timestamp?: Date;
  /** Notification metadata */
  metadata?: Record<string, any>;
}

/**
 * NotificationSystem component props interface
 */
export interface INotificationSystemProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** NotificationSystem variant for visual styling */
  variant?: NotificationSystemVariant;
  /** NotificationSystem size for responsive design */
  size?: ComponentSize;
  /** NotificationSystem position */
  position?: NotificationSystemPosition;
  /** NotificationSystem animation */
  animation?: NotificationSystemAnimation;
  /** NotificationSystem is bordered */
  bordered?: boolean;
  /** NotificationSystem is disabled */
  disabled?: boolean;
  /** NotificationSystem is readonly */
  readonly?: boolean;
  /** NotificationSystem is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show notifications */
  showNotifications?: boolean;
  /** Show clear all button */
  showClearAll?: boolean;
  /** Show notification counter */
  showCounter?: boolean;
  /** Maximum number of notifications */
  maxNotifications?: number;
  /** Auto dismiss notifications */
  autoDismiss?: boolean;
  /** Default notification duration */
  defaultDuration?: number;
  /** Current notifications */
  value?: NotificationSystemNotification[];
  /** Default notifications */
  defaultValue?: NotificationSystemNotification[];
  /** NotificationSystem onNotificationsChange handler */
  onNotificationsChange?: (notifications: NotificationSystemNotification[]) => void;
  /** NotificationSystem onDismiss handler */
  onDismiss?: (notification: NotificationSystemNotification) => void;
  /** NotificationSystem onClearAll handler */
  onClearAll?: () => void;
  /** NotificationSystem onClick handler */
  onClick?: () => void;
  /** Notification render */
  notificationRender?: (notification: NotificationSystemNotification, index: number) => ReactNode;
  /** Counter render */
  counterRender?: (count: number) => ReactNode;
  /** Clear button render */
  clearButtonRender?: () => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom notification system ID */
  id?: string;
  /** NotificationSystem aria label for accessibility */
  ariaLabel?: string;
  /** NotificationSystem aria described by */
  ariaDescribedBy?: string;
  /** NotificationSystem aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * NotificationSystem style configuration interface
 */
export interface INotificationSystemStyleConfig {
  /** NotificationSystem variant */
  variant?: NotificationSystemVariant;
  /** NotificationSystem size */
  size?: ComponentSize;
  /** NotificationSystem position */
  position?: NotificationSystemPosition;
  /** NotificationSystem animation */
  animation?: NotificationSystemAnimation;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show notifications modifier */
  showNotifications?: boolean;
  /** Show clear all modifier */
  showClearAll?: boolean;
  /** Show counter modifier */
  showCounter?: boolean;
  /** Has notifications modifier */
  hasNotifications?: boolean;
}

/**
 * NotificationSystem component state interface
 */
export interface INotificationSystemState {
  /** Whether notification system is mounted */
  isMounted: boolean;
  /** Current notifications */
  notifications: NotificationSystemNotification[];
  /** Is expanded */
  isExpanded: boolean;
  /** Is loading */
  loading: boolean;
  /** Dismiss timeouts */
  dismissTimeouts: Record<string, NodeJS.Timeout>;
}

export default INotificationSystemProps;
