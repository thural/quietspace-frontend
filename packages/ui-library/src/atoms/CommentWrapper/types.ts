/**
 * CommentWrapper Component Types
 * 
 * Type definitions for CommentWrapper component
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

export interface ICommentData {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
    avatarFallback?: string;
    isOwner?: boolean;
  };
  createdAt: string;
  updatedAt?: string;
  likeCount?: number;
  isLiked?: boolean;
  replyCount?: number;
  postId?: string;
}

export interface ICommentWrapperProps {
  comment: ICommentData;
  variant?: 'default' | 'compact' | 'detailed';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showAvatar?: boolean;
  showTimestamp?: boolean;
  showLikeButton?: boolean;
  showReplyButton?: boolean;
  showEditControls?: boolean;
  hasError?: boolean;
  errorMessage?: string;
  onLike?: (commentId: string) => void;
  onReply?: (commentId: string) => void;
  onEdit?: (commentId: string) => void;
  onDelete?: (commentId: string) => void;
  onAuthorClick?: (authorId: string) => void;
  onCommentClick?: (comment: ICommentData) => void;
  className?: string;
  testId?: string;
  theme: any;
}
