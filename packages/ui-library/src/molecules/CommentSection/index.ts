/**
 * CommentSection Component Export - Enterprise Architecture
 * 
 * Clean barrel export for CommentSection component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './CommentSection';

// Interface exports
export type {
  ICommentSectionProps,
  ICommentSectionStyleConfig,
  ICommentSectionState,
  CommentSectionComment,
  CommentSectionVariant,
  CommentSectionLayout,
  CommentSectionSortOption,
  CommentSectionAction,
  CommentSectionPagination
} from './interfaces';

// Style exports
export {
  createCommentSectionStyles,
  createResponsiveStyles,
  createCommentSectionAnimations
} from './styles';
