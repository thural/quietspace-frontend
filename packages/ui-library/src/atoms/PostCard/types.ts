/**
 * PostCard Component Types
 * 
 * Type definitions for PostCard component
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

export interface IPostData {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
    avatarFallback?: string;
    isVerified?: boolean;
    isFollowing?: boolean;
  };
  createdAt: string;
  updatedAt?: string;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  isLiked: boolean;
  isBookmarked?: boolean;
  tags?: string[];
  media?: Array<{
    type: 'image' | 'video' | 'attachment';
    url: string;
    thumbnail?: string;
    alt?: string;
    metadata?: Record<string, any>;
  }>;
  attachments?: any[];
  metadata?: Record<string, any>;
}

export interface IPostCardProps {
  post: IPostData;
  variant?: 'default' | 'compact' | 'detailed' | 'minimal';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  layout?: 'default' | 'stacked' | 'side-by-side' | 'masonry';
  showHeader?: boolean;
  showAuthor?: boolean;
  showTimestamp?: boolean;
  showActions?: boolean;
  showMedia?: boolean;
  showTags?: boolean;
  showContent?: boolean;
  maxContentLines?: number;
  hasError?: boolean;
  errorMessage?: string;
  isLoading?: boolean;
  onLike?: (postId: string) => void;
  onUnlike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
  onBookmark?: (postId: string) => void;
  onEdit?: (postId: string) => void;
  onDelete?: (postId: string) => void;
  onAuthorClick?: (authorId: string) => void;
  onMediaClick?: (media: any) => void;
  onTagClick?: (tag: string) => void;
  keyboardNavigation?: boolean;
  focusManagement?: boolean;
  className?: string;
  testId?: string;
  theme: any;
}
