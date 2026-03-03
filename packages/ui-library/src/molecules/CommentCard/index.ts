/**
 * Comment Card Component Export - Enterprise Architecture
 * 
 * Clean barrel export for CommentCard component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default as default } from './CommentCard';

// Interface exports
export type {
  CommentData,
  ICommentCardProps,
  ICommentCardStyleConfig,
  ICommentCardState
} from './interfaces';

// Style exports
export {
  createCommentCardStyles,
  createCommentHeaderStyles,
  createAvatarStyles,
  createAuthorInfoStyles,
  createAuthorNameStyles,
  createTimestampStyles,
  createContentStyles,
  createInteractionControlsStyles,
  createInteractionButtonStyles,
  createResponsiveStyles
} from './styles';
