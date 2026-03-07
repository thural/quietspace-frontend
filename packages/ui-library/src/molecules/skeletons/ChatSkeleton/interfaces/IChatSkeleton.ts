/**
 * Chat Skeleton Component Interface
 * 
 * Defines the contract for the ChatSkeleton molecule with enterprise-grade
 * functionality including theme integration and variant support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { IBaseComponentProps } from '../../../../shared/base/BaseClassComponent';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Chat Skeleton variant types
 */
export type ChatSkeletonVariant = 'card' | 'sidebar' | 'message';

/**
 * Chat Skeleton Props Interface
 */
export interface IChatSkeletonProps extends Omit<IBaseComponentProps, 'ref' | 'id'> {
  /** Number of skeleton items to display */
  count?: number;
  /** Skeleton variant for different chat types */
  variant?: ChatSkeletonVariant;
  /** Show avatar skeleton */
  showAvatar?: boolean;
  /** Show last message skeleton */
  showLastMessage?: boolean;
  /** Show timestamp skeleton */
  showTimestamp?: boolean;
  /** Show online status skeleton */
  showOnlineStatus?: boolean;
  /** Show unread badge skeleton */
  showUnreadBadge?: boolean;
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
