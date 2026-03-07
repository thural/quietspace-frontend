/**
 * Notification Skeleton Component Interface
 * 
 * Defines the contract for the NotificationSkeleton molecule with enterprise-grade
 * functionality including theme integration and variant support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { IBaseComponentProps } from '../../../../shared/base/BaseClassComponent';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Notification Skeleton variant types
 */
export type NotificationSkeletonVariant = 'default' | 'compact' | 'detailed';

/**
 * Notification Skeleton Props Interface
 */
export interface INotificationSkeletonProps extends Omit<IBaseComponentProps, 'ref' | 'id'> {
  /** Number of skeleton items to display */
  count?: number;
  /** Skeleton variant for different notification types */
  variant?: NotificationSkeletonVariant;
  /** Show avatar skeleton */
  showAvatar?: boolean;
  /** Show timestamp skeleton */
  showTimestamp?: boolean;
  /** Show action buttons skeleton */
  showActions?: boolean;
  /** Custom className for skeleton items */
  itemClassName?: string;
  /** Custom className for avatar skeleton */
  avatarClassName?: string;
  /** Custom className for content skeleton */
  contentClassName?: string;
  /** Theme object for token access */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** Custom skeleton renderer */
  customSkeleton?: (index: number) => ReactNode;
}
