import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * User profile stats interface
 */
export interface IUserProfileStats {
  /** Number of followers */
  followers?: number;
  
  /** Number of following */
  following?: number;
  
  /** Number of posts */
  posts?: number;
  
  /** Number of likes */
  likes?: number;
  
  /** Number of views */
  views?: number;
  
  /** Profile completion percentage */
  completion?: number;
}

/**
 * User profile media interface
 */
export interface IUserProfileMedia {
  /** Unique identifier */
  id?: string;
  
  /** Media type */
  type: 'image' | 'video';
  
  /** Media URL */
  url: string;
  
  /** Media caption */
  caption?: string;
  
  /** Upload date */
  date?: string;
  
  /** Media dimensions */
  dimensions?: {
    width: number;
    height: number;
  };
}

/**
 * User profile post interface
 */
export interface IUserProfilePost {
  /** Unique identifier */
  id?: string;
  
  /** Post content */
  content: ReactNode;
  
  /** Post date */
  date?: string;
  
  /** Post likes count */
  likes?: number;
  
  /** Post comments count */
  comments?: number;
  
  /** Post media */
  media?: IUserProfileMedia[];
}

/**
 * User profile social links interface
 */
export interface IUserProfileSocial {
  /** Platform name */
  platform: string;
  
  /** Profile URL */
  url: string;
  
  /** Icon component */
  icon?: ReactNode;
}

/**
 * User profile data interface
 */
export interface IUserProfileData {
  /** Unique user ID */
  id: string;
  
  /** Display name */
  name: string;
  
  /** Username/handle */
  username?: string;
  
  /** Profile avatar URL */
  avatar?: string;
  
  /** Profile bio/description */
  bio?: string;
  
  /** User email */
  email?: string;
  
  /** User location */
  location?: string;
  
  /** User website */
  website?: string;
  
  /** Join date */
  joinDate?: string;
  
  /** Online status */
  isOnline?: boolean;
  
  /** Verification status */
  isVerified?: boolean;
  
  /** Profile stats */
  stats?: IUserProfileStats;
  
  /** Recent posts */
  posts?: IUserProfilePost[];
  
  /** Profile media */
  media?: IUserProfileMedia[];
  
  /** Social links */
  social?: IUserProfileSocial[];
}

/**
 * User profile component props interface
 */
export interface IUserProfileProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  
  /** Profile variant */
  variant?: ComponentVariant | 'default';
  
  /** Profile size */
  size?: ComponentSize;
  
  /** User profile data */
  user: IUserProfileData;
  
  /** Available tabs */
  tabs?: string[];
  
  /** Default active tab */
  defaultTab?: string;
  
  /** Default following state */
  defaultFollowing?: boolean;
  
  /** Show profile stats */
  showStats?: boolean;
  
  /** Show follow button */
  showFollowButton?: boolean;
  
  /** Show message button */
  showMessageButton?: boolean;
  
  /** Show edit button */
  showEditButton?: boolean;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Custom inline styles */
  style?: React.CSSProperties;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Follow toggle handler */
  onFollowToggle?: (isFollowing: boolean) => void;
  
  /** Edit toggle handler */
  onEditToggle?: (isEditing: boolean) => void;
  
  /** Tab change handler */
  onTabChange?: (tab: string) => void;
  
  /** Message handler */
  onMessage?: (userId: string) => void;
}

/**
 * User profile component state interface
 */
export interface IUserProfileState {
  /** Following status */
  isFollowing: boolean;
  
  /** Edit mode status */
  isEditing: boolean;
  
  /** Currently active tab */
  activeTab: string;
}

/**
 * User profile layout interface
 */
export interface IUserProfileLayout {
  /** Header layout */
  header?: 'center' | 'left' | 'right';
  
  /** Stats layout */
  stats?: 'grid' | 'horizontal' | 'vertical';
  
  /** Content layout */
  content?: 'single' | 'grid' | 'masonry';
  
  /** Actions layout */
  actions?: 'center' | 'left' | 'right';
}

/**
 * User profile theme tokens interface
 */
export interface IUserProfileThemeTokens {
  /** Background color */
  backgroundColor: string;
  
  /** Text color */
  textColor: string;
  
  /** Border color */
  borderColor: string;
  
  /** Accent color */
  accentColor: string;
  
  ** Success color */
  successColor: string;
  
  /** Warning color */
  warningColor: string;
}

/**
 * User profile responsive configuration
 */
export interface IUserProfileResponsive {
  /** Mobile breakpoint */
  mobileBreakpoint: string;
  
  /** Tablet breakpoint */
  tabletBreakpoint: string;
  
  /** Desktop breakpoint */
  desktopBreakpoint: string;
  
  /** Mobile layout behavior */
  mobileLayout: 'stacked' | 'compact' | 'minimal';
}
