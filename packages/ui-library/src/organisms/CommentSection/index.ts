/**
 * CommentSection Organism Barrel Export
 * 
 * Enterprise-grade comment section component with complete exports
 * following modular architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main component export
export { default as CommentSection } from './CommentSection';

// Interface exports
export type {
  ICommentSectionProps,
  ICommentSectionState,
  IComment,
  ICommentAuthor,
  ICommentForm,
  ICommentSectionLayout,
  ICommentSectionThemeTokens,
  ICommentSectionResponsive
} from './interfaces';

// Style exports
export {
  createCommentSectionStyles,
  createCommentStyles,
  createReplyStyles,
  createCommentFormStyles,
  createLoadMoreStyles,
  createResponsiveStyles
} from './styles';
