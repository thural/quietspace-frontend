import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Comment author interface
 */
export interface ICommentAuthor {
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
 * Comment interface
 */
export interface IComment {
  /** Comment ID */
  id: string;
  
  /** Comment content */
  content: string;
  
  /** Comment author */
  author: ICommentAuthor;
  
  /** Comment date */
  date: string;
  
  /** Comment likes count */
  likes?: number;
  
  /** Comment replies */
  replies?: IComment[];
  
  /** Whether user has liked comment */
  isLiked?: boolean;
  
  /** Comment level (for nesting) */
  level?: number;
  
  /** Comment parent ID */
  parentId?: string;
}

/**
 * Comment form interface
 */
export interface ICommentForm {
  /** Form placeholder */
  placeholder?: string;
  
  /** Submit button text */
  submitText?: string;
  
  /** Cancel button text */
  cancelText?: string;
  
  /** Minimum height */
  minHeight?: string;
  
  /** Maximum height */
  maxHeight?: string;
}

/**
 * Comment section component props interface
 */
export interface ICommentSectionProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  
  /** Comment section variant */
  variant?: ComponentVariant | 'default';
  
  /** Comment section size */
  size?: ComponentSize;
  
  /** Comments array */
  comments?: IComment[];
  
  /** Default sort option */
  defaultSort?: string;
  
  /** Show author avatars */
  showAvatars?: boolean;
  
  /** Show comment dates */
  showDates?: boolean;
  
  /** Show comment actions */
  showActions?: boolean;
  
  /** Show reply forms */
  showReplyForm?: boolean;
  
  /** Comment form configuration */
  commentForm?: ICommentForm;
  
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
  
  /** Comment like handler */
  onCommentLike?: (commentId: string) => void;
  
  /** Reply start handler */
  onReplyStart?: (commentId: string) => void;
  
  /** Comment submit handler */
  onCommentSubmit?: (content: string, parentId?: string) => void;
  
  /** Load more handler */
  onLoadMore?: () => void;
}

/**
 * Comment section component state interface
 */
export interface ICommentSectionState {
  /** Loading state */
  isLoading: boolean;
  
  /** Has more comments to load */
  hasMore: boolean;
  
  /** Currently replying to comment ID */
  replyingTo: string | null;
  
  /** Current sort option */
  sortBy: string;
}

/**
 * Comment section layout interface
 */
export interface ICommentSectionLayout {
  /** Comment layout */
  commentLayout?: 'threaded' | 'flat' | 'nested';
  
  /** Avatar position */
  avatarPosition?: 'left' | 'right' | 'top';
  
  /** Reply form position */
  replyFormPosition?: 'inline' | 'below' | 'modal';
}

/**
 * Comment section theme tokens interface
 */
export interface ICommentSectionThemeTokens {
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
  
  /** Active background */
  activeBackgroundColor: string;
}

/**
 * Comment section responsive configuration
 */
export interface ICommentSectionResponsive {
  /** Mobile breakpoint */
  mobileBreakpoint: string;
  
  /** Tablet breakpoint */
  tabletBreakpoint: string;
  
  /** Desktop breakpoint */
  desktopBreakpoint: string;
  
  /** Mobile layout behavior */
  mobileLayout?: 'stacked' | 'compact' | 'minimal';
}
