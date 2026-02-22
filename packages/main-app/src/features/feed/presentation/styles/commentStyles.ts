/**
 * Comment Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates comment wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isReply - Whether comment is a reply
 * @returns {string} CSS string for comment wrapper styling
 */
export const createCommentWrapperStyles = (theme: ThemeTokens, isReply: boolean = false): string => css`
  display: flex;
  margin-left: ${isReply ? 'auto' : '0'};
  font-size: ${theme.typography.fontSize.sm};
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Creates comment avatar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment avatar styling
 */
export const createCommentAvatarStyles = (theme: ThemeTokens): string => css`
  width: ${theme.spacing.xl};
  height: ${theme.spacing.xl};
  border-radius: ${theme.radius.full};
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  flex-shrink: 0;
`;

/**
 * Creates comment content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment content styling
 */
export const createCommentContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates comment header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment header styling
 */
export const createCommentHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates comment author styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment author styling
 */
export const createCommentAuthorStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates comment timestamp styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment timestamp styling
 */
export const createCommentTimestampStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin-left: ${theme.spacing.xs};
`;

/**
 * Creates comment text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment text styling
 */
export const createCommentTextStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.primary};
  line-height: ${theme.typography.lineHeight.normal};
  margin: 0;
  word-wrap: break-word;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * Creates comment actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment actions styling
 */
export const createCommentActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.sm};

  @media (max-width: ${theme.breakpoints.sm}) {
    justify-content: space-between;
  }
`;

/**
 * Creates comment action styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment action styling
 */
export const createCommentActionStyles = (theme: ThemeTokens): string => css`
  background: none;
  border: none;
  cursor: pointer;
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};

  &:hover {
    color: ${theme.colors.brand[500]};
    background-color: ${theme.colors.background.secondary};
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/**
 * Creates comment reply card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment reply card styling
 */
export const createCommentReplyCardStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
  margin-top: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-left: ${theme.spacing.md};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createCommentWrapperStyles instead */
export const CommentWrapper = 'legacy-comment-wrapper-style';

/** @deprecated Use createCommentAvatarStyles instead */
export const CommentAvatar = 'legacy-comment-avatar-style';

/** @deprecated Use createCommentContentStyles instead */
export const CommentContent = 'legacy-comment-content-style';

/** @deprecated Use createCommentHeaderStyles instead */
export const CommentHeader = 'legacy-comment-header-style';

/** @deprecated Use createCommentAuthorStyles instead */
export const CommentAuthor = 'legacy-comment-author-style';

/** @deprecated Use createCommentTimestampStyles instead */
export const CommentTimestamp = 'legacy-comment-timestamp-style';

/** @deprecated Use createCommentTextStyles instead */
export const CommentText = 'legacy-comment-text-style';

/** @deprecated Use createCommentActionsStyles instead */
export const CommentActions = 'legacy-comment-actions-style';

/** @deprecated Use createCommentActionStyles instead */
export const CommentAction = 'legacy-comment-action-style';

/** @deprecated Use createCommentReplyCardStyles instead */
export const CommentReplyCard = 'legacy-comment-reply-card-style';

export const CommentStyles = {
  wrapper: CommentWrapper,
  avatar: CommentAvatar,
  content: CommentContent,
  header: CommentHeader,
  author: CommentAuthor,
  timestamp: CommentTimestamp,
  text: CommentText,
  actions: CommentActions,
  action: CommentAction,
  replyCard: CommentReplyCard,
};

export default CommentStyles;
