/**
 * Notification Molecule Interface
 * 
 * Defines the contract for the Notification molecule with enterprise-grade
 * notification functionality including atomic composition and interaction patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Notification type
 */
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

/**
 * Notification position
 */
export type NotificationPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

/**
 * Notification item interface
 */
export interface INotificationItem {
  /** Unique identifier */
  id: string;
  
  /** Notification type */
  type: NotificationType;
  
  /** Notification title */
  title?: string;
  
  /** Notification message */
  message: string;
  
  /** Notification duration in milliseconds */
  duration?: number;
  
  /** Whether notification is closable */
  closable?: boolean;
  
  /** Whether to show progress bar */
  showProgress?: boolean;
  
  /** Custom icon */
  icon?: React.ReactNode;
  
  /** Custom render function */
  render?: (onClose: () => void) => React.ReactNode;
  
  /** Click handler */
  onClick?: () => void;
  
  /** Close handler */
  onClose?: () => void;
}

/**
 * Notification molecule props interface
 */
export interface INotificationProps extends BaseComponentProps {
  /** Notification item */
  notification: INotificationItem;
  
  /** Notification position */
  position?: NotificationPosition;
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Whether to show close button */
  showCloseButton?: boolean;
  
  /** Whether to show progress bar */
  showProgress?: boolean;
  
  /** Whether to animate in */
  animateIn?: boolean;
  
  /** Whether to animate out */
  animateOut?: boolean;
}

/**
 * Notification state interface
 */
export interface INotificationState {
  /** Whether notification is visible */
  isVisible: boolean;
  
  /** Whether notification is closing */
  isClosing: boolean;
}
