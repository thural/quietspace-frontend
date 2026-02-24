/**
 * Interface for PureUserList component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure user list props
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
 * User list layout types
 * 
 * Defines the possible layout options for the user list.
 */
export type UserListLayout = 'default' | 'grid' | 'list' | 'masonry';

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
 * User card props interface
 * 
 * Defines the props that can be passed to user cards
 * within the user list.
 */
export interface IUserCardProps {
  /** User card variant */
  variant?: UserCardVariant;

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

  /** Follow user handler */
  onFollow?: (userId: string) => void;

  /** Unfollow user handler */
  onUnfollow?: (userId: string) => void;

  /** Message user handler */
  onMessage?: (userId: string) => void;
}

/**
 * Props interface for PureUserList component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureUserListProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** List of users to display */
  users?: IUserItem[];

  /** Show header section */
  showHeader?: boolean;

  /** Show search input */
  showSearch?: boolean;

  /** Show avatars in user cards */
  showAvatars?: boolean;

  /** User list layout variant */
  layout?: UserListLayout;

  /** List title */
  title?: string;

  /** User count to display */
  userCount?: number;

  /** Search input placeholder */
  placeholder?: string;

  /** Empty state message */
  emptyMessage?: string;

  /** Currently selected user ID */
  selectedUserId?: string;

  /** Props to pass to user cards */
  userCardProps?: IUserCardProps;

  /** Loading state from parent */
  isLoading?: boolean;

  /** Search change handler */
  onSearchChange?: (query: string) => void;

  /** Search submit handler */
  onSearchSubmit?: (query: string) => void;

  /** User selection handler */
  onUserSelect?: (userId: string) => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PureUserList component
 * 
 * Pure UI component state - only manages UI-specific state
 * like search query and active user selection.
 */
export interface IPureUserListState {
  /** Current search query */
  searchQuery: string;

  /** Currently selected user ID */
  selectedUserId: string | null;
}
