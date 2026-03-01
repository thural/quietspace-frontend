import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Feed post author interface
 */
export interface IFeedPostAuthor {
  /** Author ID */
  id: string;
  
  /** Author name */
  name: string;
  
  /** Author username */
  username: string;
  
  /** Author avatar URL */
  avatar: string;
}

/**
 * Feed post media interface
 */
export interface IFeedPostMedia {
  /** Media ID */
  id?: string;
  
  /** Media type */
  type: 'image' | 'video';
  
  /** Media URL */
  url: string;
  
  /** Media caption */
  caption?: string;
  
  /** Media dimensions */
  dimensions?: {
    width: number;
    height: number;
  };
}

/**
 * Feed post interface
 */
export interface IFeedPost {
  /** Post ID */
  id: string;
  
  /** Post content */
  content: ReactNode;
  
  /** Post author */
  author?: IFeedPostAuthor;
  
  /** Post date */
  date?: string;
  
  /** Post likes count */
  likes?: number;
  
  /** Post comments count */
  comments?: number;
  
  /** Post shares count */
  shares?: number;
  
  /** Post media */
  media?: IFeedPostMedia[];
  
  /** Whether user has liked the post */
  isLiked?: boolean;
  
  /** Whether post is bookmarked */
  isBookmarked?: boolean;
  
  /** Post tags */
  tags?: string[];
  
  /** Post visibility */
  visibility?: 'public' | 'friends' | 'private';
}

/**
 * Feed filter option interface
 */
export interface IFeedFilter {
  /** Filter ID */
  id: string;
  
  /** Filter label */
  label: string;
  
  /** Filter value */
  value: string;
  
  /** Filter icon */
  icon?: ReactNode;
  
  /** Filter count */
  count?: number;
}

/**
 * Feed sort option interface
 */
export interface IFeedSort {
  /** Sort ID */
  id: string;
  
  /** Sort label */
  label: string;
  
  /** Sort value */
  value: string;
  
  /** Sort icon */
  icon?: ReactNode;
}

/**
 * Feed component props interface
 */
export interface IFeedSectionProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  
  /** Feed variant */
  variant?: ComponentVariant | 'default';
  
  /** Feed size */
  size?: ComponentSize;
  
  /** Feed title */
  title?: string;
  
  /** Feed posts array */
  posts?: IFeedPost[];
  
  /** Available filters */
  filters?: IFeedFilter[];
  
  /** Available sort options */
  sortOptions?: IFeedSort[];
  
  /** Default active filter */
  defaultFilter?: string;
  
  /** Default active sort */
  defaultSort?: string;
  
  /** Show author info */
  showAuthor?: boolean;
  
  /** Show post dates */
  showDate?: boolean;
  
  /** Show post actions */
  showActions?: boolean;
  
  /** Show load more button */
  showLoadMore?: boolean;
  
  /** Load more text */
  loadMoreText?: string;
  
  /** Empty state message */
  emptyMessage?: string;
  
  /** Empty state icon */
  emptyIcon?: ReactNode;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Custom inline styles */
  style?: React.CSSProperties;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Filter change handler */
  onFilterChange?: (filter: string) => void;
  
  /** Sort change handler */
  onSortChange?: (sort: string) => void;
  
  /** Load more handler */
  onLoadMore?: () => void;
  
  /** Post interaction handler */
  onPostInteraction?: (postId: string, action: string, data?: any) => void;
}

/**
 * Feed component state interface
 */
export interface IFeedSectionState {
  /** Loading state */
  isLoading: boolean;
  
  /** Has more posts to load */
  hasMore: boolean;
  
  /** Currently active filter */
  activeFilter: string;
  
  /** Currently active sort */
  sortBy: string;
}

/**
 * Feed layout interface
 */
export interface IFeedLayout {
  /** Post layout */
  postLayout?: 'grid' | 'list' | 'masonry';
  
  /** Grid columns */
  gridColumns?: number;
  
  /** Grid gap */
  gridGap?: string;
  
  /** Header layout */
  headerLayout?: 'center' | 'left' | 'right';
}

/**
 * Feed theme tokens interface
 */
export interface IFeedThemeTokens {
  /** Background color */
  backgroundColor: string;
  
  /** Text color */
  textColor: string;
  
  /** Border color */
  borderColor: string;
  
  /** Accent color */
  accentColor: string;
  
  /** Hover background */
  hoverBackgroundColor: string;
}

/**
 * Feed responsive configuration
 */
export interface IFeedResponsive {
  /** Mobile breakpoint */
  mobileBreakpoint: string;
  
  /** Tablet breakpoint */
  tabletBreakpoint: string;
  
  /** Desktop breakpoint */
  desktopBreakpoint: string;
  
  /** Mobile layout behavior */
  mobileLayout?: 'stacked' | 'single' | 'minimal';
}
