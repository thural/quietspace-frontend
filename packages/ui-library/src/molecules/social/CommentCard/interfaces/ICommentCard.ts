import { IBaseComponentProps, IBaseComponentState } from '../../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Comment author interface
 */
export interface ICommentAuthor {
  /** Author name */
  name: string;
  /** Author avatar URL */
  avatar?: string;
}

/**
 * Comment variant types
 */
export type CommentVariant = 'default' | 'compact' | 'detailed';

/**
 * CommentCard component props interface
 */
export interface ICommentCardProps extends IBaseComponentProps {
  /** Comment content */
  content: string;
  /** Author information */
  author: ICommentAuthor;
  /** Comment timestamp */
  timestamp?: string;
  /** Whether this is a reply to another comment */
  isReply?: boolean;
  /** Reply action handler */
  onReply?: () => void;
  /** Like action handler */
  onLike?: () => void;
  /** Edit action handler */
  onEdit?: () => void;
  /** Delete action handler */
  onDelete?: () => void;
  /** Number of likes */
  likes?: number;
  /** Whether the current user liked this comment */
  isLiked?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Comment variant */
  variant?: CommentVariant;
  /** Theme tokens object */
  theme?: ThemeTokens;
}

/**
 * CommentCard component state interface
 */
export interface ICommentCardState extends IBaseComponentState {
  /** Whether the comment is liked */
  isLiked: boolean;
  /** Whether the user is replying */
  isReplying: boolean;
}
