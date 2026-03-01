/**
 * UserProfile Component Interface
 * 
 * Enterprise-grade interface for user profile component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * UserProfile user data interface
 */
export interface UserProfileUser {
  /** User ID */
  id: string;
  /** User first name */
  firstName?: string;
  /** User last name */
  lastName?: string;
  /** User username */
  username?: string;
  /** User email */
  email?: string;
  /** User phone */
  phone?: string;
  /** User avatar URL */
  avatar?: string;
  /** User cover image URL */
  coverImage?: string;
  /** User bio */
  bio?: string;
  /** User location */
  location?: string;
  /** User website */
  website?: string;
  /** User job title */
  jobTitle?: string;
  /** User company */
  company?: string;
  /** User join date */
  joinDate?: Date;
  /** User last active date */
  lastActive?: Date;
  /** User verification status */
  isVerified?: boolean;
  /** User premium status */
  isPremium?: boolean;
  /** User is online */
  isOnline?: boolean;
  /** User social links */
  socialLinks?: UserProfileSocialLinks;
  /** User statistics */
  stats?: UserProfileStats;
  /** User preferences */
  preferences?: UserProfilePreferences;
  /** User metadata */
  metadata?: Record<string, any>;
}

/**
 * UserProfile social links interface
 */
export interface UserProfileSocialLinks {
  /** Twitter link */
  twitter?: string;
  /** LinkedIn link */
  linkedin?: string;
  /** GitHub link */
  github?: string;
  /** Instagram link */
  instagram?: string;
  /** Facebook link */
  facebook?: string;
  /** YouTube link */
  youtube?: string;
  /** Personal website */
  website?: string;
}

/**
 * UserProfile statistics interface
 */
export interface UserProfileStats {
  /** Followers count */
  followers?: number;
  /** Following count */
  following?: number;
  /** Posts count */
  posts?: number;
  /** Likes count */
  likes?: number;
  /** Comments count */
  comments?: number;
  /** Shares count */
  shares?: number;
  /** Views count */
  views?: number;
  /** Projects count */
  projects?: number;
  /** Repositories count */
  repositories?: number;
}

/**
 * UserProfile preferences interface
 */
export interface UserProfilePreferences {
  /** Theme preference */
  theme?: 'light' | 'dark' | 'auto';
  /** Language preference */
  language?: string;
  /** Timezone preference */
  timezone?: string;
  /** Email notifications enabled */
  emailNotifications?: boolean;
  /** Push notifications enabled */
  pushNotifications?: boolean;
  /** Profile visibility */
  profileVisibility?: 'public' | 'private' | 'friends';
}

/**
 * UserProfile variant types
 */
export type UserProfileVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * UserProfile layout types
 */
export type UserProfileLayout = 'card' | 'list' | 'compact' | 'detailed' | 'sidebar';

/**
 * UserProfile action types
 */
export interface UserProfileAction {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action icon */
  icon?: ReactNode;
  /** Action type */
  type?: 'button' | 'link' | 'menu';
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  /** Action is disabled */
  disabled?: boolean;
  /** Action is loading */
  loading?: boolean;
  /** Action handler */
  onClick?: () => void;
  /** Action URL */
  url?: string;
}

/**
 * UserProfile section types
 */
export interface UserProfileSection {
  /** Section ID */
  id: string;
  /** Section title */
  title: string;
  /** Section content */
  content: ReactNode;
  /** Section is collapsible */
  collapsible?: boolean;
  /** Section is collapsed */
  collapsed?: boolean;
  /** Section icon */
  icon?: ReactNode;
  /** Section badge */
  badge?: ReactNode;
}

/**
 * UserProfile component props interface
 */
export interface IUserProfileProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** UserProfile variant for visual styling */
  variant?: UserProfileVariant;
  /** UserProfile size for responsive design */
  size?: ComponentSize;
  /** UserProfile layout type */
  layout?: UserProfileLayout;
  /** UserProfile is bordered */
  bordered?: boolean;
  /** UserProfile is disabled */
  disabled?: boolean;
  /** UserProfile is readonly */
  readonly?: boolean;
  /** UserProfile is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show avatar */
  showAvatar?: boolean;
  /** Show cover image */
  showCoverImage?: boolean;
  /** Show bio */
  showBio?: boolean;
  /** Show stats */
  showStats?: boolean;
  /** Show social links */
  showSocialLinks?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Show sections */
  showSections?: boolean;
  /** User data */
  user?: UserProfileUser;
  /** Default user data */
  defaultValue?: UserProfileUser;
  /** User actions */
  actions?: UserProfileAction[];
  /** User sections */
  sections?: UserProfileSection[];
  /** Max bio length */
  maxBioLength?: number;
  /** Show verification badge */
  showVerificationBadge?: boolean;
  /** Show online status */
  showOnlineStatus?: boolean;
  /** Show last active */
  showLastActive?: boolean;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Avatar size */
  avatarSize?: ComponentSize;
  /** Cover image height */
  coverImageHeight?: number;
  /** UserProfile onUserClick handler */
  onUserClick?: (user: UserProfileUser) => void;
  /** UserProfile onAvatarClick handler */
  onAvatarClick?: (user: UserProfileUser) => void;
  /** UserProfile onCoverImageClick handler */
  onCoverImageClick?: (user: UserProfileUser) => void;
  /** UserProfile onActionClick handler */
  onActionClick?: (action: UserProfileAction) => void;
  /** UserProfile onSectionToggle handler */
  onSectionToggle?: (section: UserProfileSection) => void;
  /** UserProfile onClick handler */
  onClick?: () => void;
  /** User render */
  userRender?: (user: UserProfileUser) => ReactNode;
  /** Avatar render */
  avatarRender?: (user: UserProfileUser) => ReactNode;
  /** Cover image render */
  coverImageRender?: (user: UserProfileUser) => ReactNode;
  /** Bio render */
  bioRender?: (user: UserProfileUser) => ReactNode;
  /** Stats render */
  statsRender?: (stats: UserProfileStats) => ReactNode;
  /** Social links render */
  socialLinksRender?: (socialLinks: UserProfileSocialLinks) => ReactNode;
  /** Actions render */
  actionsRender?: (actions: UserProfileAction[]) => ReactNode;
  /** Sections render */
  sectionsRender?: (sections: UserProfileSection[]) => ReactNode;
  /** Empty state render */
  emptyRender?: () => ReactNode;
  /** Loading state render */
  loadingRender?: () => ReactNode;
  /** Error state render */
  errorRender?: (error: Error) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom user profile ID */
  id?: string;
  /** UserProfile aria label for accessibility */
  ariaLabel?: string;
  /** UserProfile aria described by */
  ariaDescribedBy?: string;
  /** UserProfile aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * UserProfile style configuration interface
 */
export interface IUserProfileStyleConfig {
  /** UserProfile variant */
  variant?: UserProfileVariant;
  /** UserProfile size */
  size?: ComponentSize;
  /** UserProfile layout type */
  layout?: UserProfileLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has user modifier */
  hasUser?: boolean;
  /** Has avatar modifier */
  hasAvatar?: boolean;
  /** Has cover image modifier */
  hasCoverImage?: boolean;
  /** Has bio modifier */
  hasBio?: boolean;
  /** Has stats modifier */
  hasStats?: boolean;
  /** Has social links modifier */
  hasSocialLinks?: boolean;
  /** Has actions modifier */
  hasActions?: boolean;
  /** Has sections modifier */
  hasSections?: boolean;
}

/**
 * UserProfile component state interface
 */
export interface IUserProfileState {
  /** Whether user profile is mounted */
  isMounted: boolean;
  /** Current user */
  user?: UserProfileUser;
  /** Is loading */
  loading: boolean;
  /** Collapsed sections */
  collapsedSections: Set<string>;
  /** Error state */
  error?: Error;
}

export default IUserProfileProps;
