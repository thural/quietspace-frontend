/**
 * Post Card Component Export - Enterprise Architecture
 * 
 * Clean barrel export for PostCard component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './PostCard';

// Interface exports
export type {
  PostData,
  IPostCardProps,
  IPostCardStyleConfig,
  IPostCardState
} from './interfaces';

// Style exports
export {
  createPostCardStyles,
  createPostHeaderStyles,
  createPostTitleStyles,
  createPostContentStyles,
  createPostAuthorStyles,
  createPostAvatarStyles,
  createPostAuthorNameStyles,
  createPostTimestampStyles,
  createPostImageStyles,
  createPostMetadataStyles,
  createPostActionsStyles,
  createPostActionButtonStyles,
  createPostCategoryStyles,
  createPostTagsStyles,
  createPostTagStyles,
  createResponsiveStyles
} from './styles';
