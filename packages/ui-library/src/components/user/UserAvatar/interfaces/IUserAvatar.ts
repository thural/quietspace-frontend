/**
 * User interface for avatar component
 */
export interface User {
  firstName?: string;
  lastName?: string;
  username?: string;
  avatar?: string;
  avatarBackgroundColor?: string;
  avatarTextColor?: string;
  isOnline?: boolean;
  isAway?: boolean;
}

/**
 * UserAvatar Component Props Interface
 *
 * Comprehensive interface defining the contract for UserAvatar
 * with enterprise-grade type safety and Java-style documentation.
 *
 * IMPORTANT: ThemeTokens is required for enterprise consistency - no optional theme.
 */
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import type { ReactNode } from 'react';

export interface IUserAvatarProps {
  /** User entity containing avatar data and display information */
  user: User;

  /** Avatar size in pixels - defaults to 40px */
  size?: number;

  /** Click handler for avatar interactions */
  onClick?: () => void;

  /** Additional CSS classes for styling */
  className?: string;

  /** Visual variant for avatar display */
  variant?: 'default' | 'circle' | 'square';

  /** Enable responsive sizing for mobile devices */
  responsive?: boolean;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Theme tokens injection - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Child elements for additional content */
  children?: ReactNode;
}

/**
 * UserAvatar Component State Interface
 *
 * State management interface for UserAvatar component
 * following enterprise patterns with proper type safety.
 */
export interface IUserAvatarState {
  /** Component mount status for lifecycle management */
  mounted: boolean;

  /** Image loading status for fallback handling */
  imageLoading: boolean;

  /** Image load error status for fallback to initials */
  imageError: boolean;

  /** Internal error state for error boundary integration */
  error?: Error | null;
}
