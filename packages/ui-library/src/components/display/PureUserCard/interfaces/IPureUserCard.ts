/**
 * Interface for PureUserCard component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure user card props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - No business logic dependencies
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * User status enum
 * 
 * Defines the possible status values for users
 * with explicit typing for enterprise validation.
 */
export enum IUserStatus {
  ONLINE = 'online',
  OFFLINE = 'offline',
  AWAY = 'away',
  BUSY = 'busy',
  INVISIBLE = 'invisible'
}

/**
 * User item interface
 * 
 * Defines the structure of user data
 * with explicit typing for enterprise validation.
 */
export interface IUserItem {
  /** User unique identifier */
  id: string;

  /** User display name */
  name: string;

  /** Avatar image URL */
  avatar?: string;

  /** User bio/description */
  bio?: string;

  /** User location */
  location?: string;

  /** User join date */
  joinDate?: string;

  /** User status */
  status?: IUserStatus;

  /** Whether the current user is following this user */
  isFollowing?: boolean;

  /** Follower count */
  followerCount?: number;

  /** Following count */
  followingCount?: number;

  /** Optional user metadata */
  metadata?: Record<string, any>;
}

/**
 * User card variant types
 * 
 * Defines the possible visual variants for the user card.
 */
export type UserCardVariant = 'default' | 'compact' | 'detailed' | 'minimal';

/**
 * Avatar size types
 * 
 * Defines the possible avatar sizes.
 */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Props interface for PureUserCard component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureUserCardProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** User data to display */
  user: IUserItem;

  /** Show avatar */
  showAvatar?: boolean;

  /** Show bio */
  showBio?: boolean;

  /** Show status */
  showStatus?: boolean;

  /** Show action buttons */
  showActions?: boolean;

  /** Avatar size */
  avatarSize?: AvatarSize;

  /** Card variant */
  variant?: UserCardVariant;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** User click handler */
  onUserClick?: (userId: string) => void;

  /** Follow user handler */
  onFollow?: (userId: string) => void;

  /** Unfollow user handler */
  onUnfollow?: (userId: string) => void;

  /** Message user handler */
  onMessage?: (userId: string) => void;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PureUserCard component
 * 
 * Pure UI component state - only manages UI-specific state
 * like follow status.
 */
export interface IPureUserCardState {
  /** Whether the user is currently being followed */
  isFollowing: boolean;
}
