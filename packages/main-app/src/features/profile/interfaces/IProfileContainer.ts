/**
 * Interface for ProfileContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for profile container props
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
 * User profile interface
 * 
 * Defines the structure of user profile data
 * with explicit typing for enterprise validation.
 */
export interface IUserProfile {
  /** User unique identifier */
  id: string;

  /** User display name */
  name: string;

  /** User username */
  username: string;

  /** User bio/description */
  bio?: string;

  /** Avatar image URL */
  avatar: string;

  /** User location */
  location?: string;

  /** User website */
  website?: string;

  /** Account join date */
  joinDate: string;

  /** Whether the user is verified */
  isVerified: boolean;

  /** Whether the current user is following this user */
  isFollowing: boolean;

  /** Whether the current user has blocked this user */
  isBlocked: boolean;

  /** Follower count */
  followerCount: number;

  /** Following count */
  followingCount: number;

  /** Post count */
  postCount: number;

  /** User statistics */
  stats?: {
    posts: number;
    likes: number;
    comments: number;
    shares: number;
  };

  /** Social media links */
  socialLinks?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
  };

  /** Optional user metadata */
  metadata?: Record<string, any>;
}

/**
 * Profile service interface
 * 
 * Defines the contract for profile services
 * following dependency inversion principle.
 */
export interface IProfileService {
  /**
   * Gets user profile
   * 
   * @param {string} userId - User ID
   * @returns {Promise<IUserProfile>} Promise that resolves with profile data
   * @throws {Error} When profile retrieval fails
   */
  getProfile(userId: string): Promise<IUserProfile>;

  /**
   * Follows a user
   * 
   * @param {string} userId - User ID to follow
   * @returns {Promise<void>} Promise that resolves on successful follow
   * @throws {Error} When follow fails
   */
  follow(userId: string): Promise<void>;

  /**
   * Unfollows a user
   * 
   * @param {string} userId - User ID to unfollow
   * @returns {Promise<void>} Promise that resolves on successful unfollow
   * @throws {Error} When unfollow fails
   */
  unfollow(userId: string): Promise<void>;

  /**
   * Blocks a user
   * 
   * @param {string} userId - User ID to block
   * @returns {Promise<void>} Promise that resolves on successful block
   * @throws {Error} When block fails
   */
  block(userId: string): Promise<void>;

  /**
   * Unblocks a user
   * 
   * @param {string} userId - User ID to unblock
   * @returns {Promise<void>} Promise that resolves on successful unblock
   * @throws {Error} When unblock fails
   */
  unblock(userId: string): Promise<void>;

  /**
   * Updates user profile
   * 
   * @param {string} userId - User ID
   * @param {Partial<IUserProfile>} profileData - Profile data to update
   * @returns {Promise<IUserProfile>} Promise that resolves with updated profile
   * @throws {Error} When update fails
   */
  updateProfile(userId: string, profileData: Partial<IUserProfile>): Promise<IUserProfile>;
}

/**
 * Props interface for ProfileContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for profiles.
 */
export interface IProfileContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** User ID to display profile for */
  userId: string;

  /** Profile service instance - optional for dependency injection */
  profileService?: IProfileService;

  /** Show header section */
  showHeader?: boolean;

  /** Show action buttons */
  showActions?: boolean;

  /** Show connections section */
  showConnections?: boolean;

  /** Profile layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Container title */
  title?: string;

  /** Follow success callback */
  onFollow?: (userId: string) => void;

  /** Unfollow success callback */
  onUnfollow?: (userId: string) => void;

  /** Block success callback */
  onBlock?: (userId: string) => void;

  /** Unblock success callback */
  onUnblock?: (userId: string) => void;

  /** Profile load callback */
  onProfileLoad?: (profile: IUserProfile) => void;

  /** View followers callback */
  onViewFollowers?: () => void;

  /** View following callback */
  onViewFollowing?: () => void;

  /** Refresh callback */
  onRefresh?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for ProfileContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for profile flow.
 */
export interface IProfileContainerState {
  /** Current user profile */
  userProfile: IUserProfile | null;

  /** Profile loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Whether the current user is following this user */
  isFollowing: boolean;

  /** Whether the current user has blocked this user */
  isBlocked: boolean;

  /** Whether to show followers view */
  viewFollowers: boolean;

  /** Whether to show following view */
  viewFollowing: boolean;
}
