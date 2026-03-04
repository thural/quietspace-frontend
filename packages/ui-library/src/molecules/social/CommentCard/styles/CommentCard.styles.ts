/**
 * CommentCard Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for CommentCard component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';

/**
 * Creates main comment card container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isReply - Whether comment is a reply
 * @returns {string} CSS string for container styling
 */
export const createCommentCardContainerStyles = (theme: ThemeTokens, isReply: boolean = false): string => css`
  display: flex;
  gap: ${getSpacing(theme, 'md')};
  padding: ${getSpacing(theme, 'lg')};
  background-color: ${getColor(theme, 'background.primary')};
  border-radius: ${getRadius(theme, 'lg')};
  border: 1px solid ${getColor(theme, 'border.primary')};
  transition: all ${theme.animation?.duration?.fast || '0.2s'} ease;
  
  ${isReply && css`
    margin-left: ${getSpacing(theme, 'xl')};
    background-color: ${getColor(theme, 'background.secondary')};
    border-left: 3px solid ${getColor(theme, 'primary')};
  `}
  
  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

/**
 * Creates comment wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for wrapper styling
 */
export const createCommentWrapperStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${getSpacing(theme, 'sm')};
  flex: 1;
`;

/**
 * Creates comment avatar placeholder styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for avatar placeholder styling
 */
export const createCommentAvatarPlaceholderStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${getColor(theme, 'primary')};
  color: ${getColor(theme, 'text.inverse')};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  flex-shrink: 0;
`;

/**
 * Creates comment avatar image styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for avatar image styling
 */
export const createCommentAvatarStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
`;

/**
 * Creates comment header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createCommentHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'sm')};
  margin-bottom: ${getSpacing(theme, 'xs')};
`;

/**
 * Creates comment author name styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for author styling
 */
export const createCommentAuthorStyles = (theme: ThemeTokens): string => css`
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  color: ${getColor(theme, 'text.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
`;

/**
 * Creates comment timestamp styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for timestamp styling
 */
export const createCommentTimestampStyles = (theme: ThemeTokens): string => css`
  font-size: ${getTypography(theme, 'fontSize.sm')};
  color: ${getColor(theme, 'text.tertiary')};
`;

/**
 * Creates comment content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createCommentContentStyles = (theme: ThemeTokens): string => css`
  color: ${getColor(theme, 'text.primary')};
  line-height: 1.5;
`;

/**
 * Creates comment text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for text styling
 */
export const createCommentTextStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${getTypography(theme, 'fontSize.md')};
  word-wrap: break-word;
`;

/**
 * Creates comment actions container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createCommentActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${getSpacing(theme, 'md')};
  margin-top: ${getSpacing(theme, 'sm')};
  flex-wrap: wrap;
`;

/**
 * Creates comment action button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isActive - Whether action is active
 * @param {boolean} isDelete - Whether action is delete
 * @returns {string} CSS string for action button styling
 */
export const createCommentActionStyles = (theme: ThemeTokens, isActive: boolean = false, isDelete: boolean = false): string => css`
  background: none;
  border: none;
  color: ${isDelete ? getColor(theme, 'error.primary') : getColor(theme, 'text.secondary')};
  cursor: pointer;
  font-size: ${getTypography(theme, 'fontSize.sm')};
  padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
  border-radius: ${getRadius(theme, 'md')};
  transition: all ${theme.animation?.duration?.fast || '0.2s'} ease;
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'xs')};
  
  &:hover {
    background-color: ${getColor(theme, 'background.secondary')};
    color: ${isDelete ? getColor(theme, 'error.primary') : getColor(theme, 'primary')};
  }
  
  ${isActive && css`
    color: ${getColor(theme, 'primary')};
    background-color: ${getColor(theme, 'background.secondary')};
  `}
`;

/**
 * Creates compact variant styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for compact styling
 */
export const createCompactVariantStyles = (theme: ThemeTokens): string => css`
  padding: ${getSpacing(theme, 'md')};
  gap: ${getSpacing(theme, 'sm')};
  
  .comment-avatar-placeholder,
  .comment-avatar {
    width: 32px;
    height: 32px;
  }
`;

/**
 * Creates detailed variant styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for detailed styling
 */
export const createDetailedVariantStyles = (theme: ThemeTokens): string => css`
  padding: ${getSpacing(theme, 'xl')};
  gap: ${getSpacing(theme, 'lg')};
  
  .comment-avatar-placeholder,
  .comment-avatar {
    width: 48px;
    height: 48px;
  }
`;

/**
 * Creates responsive styles for mobile devices
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createCommentCardResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints?.md || '768px'}) {
    padding: ${getSpacing(theme, 'md')};
    gap: ${getSpacing(theme, 'sm')};
    
    .comment-avatar-placeholder,
    .comment-avatar {
      width: 32px;
      height: 32px;
    }
    
    .comment-actions {
      gap: ${getSpacing(theme, 'sm')};
    }
  }
`;

// ============================================================================
// LEGACY EXPORTS - @deprecated for backward compatibility only
// ============================================================================

/**
 * @deprecated Use createCommentCardContainerStyles instead
 */
export const commentCardContainerStyles = createCommentCardContainerStyles;

/**
 * @deprecated Use createCommentWrapperStyles instead
 */
export const commentWrapperStyles = createCommentWrapperStyles;

/**
 * @deprecated Use createCommentAvatarPlaceholderStyles instead
 */
export const commentAvatarPlaceholderStyles = createCommentAvatarPlaceholderStyles;

/**
 * @deprecated Use createCommentAvatarStyles instead
 */
export const commentAvatarStyles = createCommentAvatarStyles;

/**
 * @deprecated Use createCommentHeaderStyles instead
 */
export const commentHeaderStyles = createCommentHeaderStyles;

/**
 * @deprecated Use createCommentAuthorStyles instead
 */
export const commentAuthorStyles = createCommentAuthorStyles;

/**
 * @deprecated Use createCommentTimestampStyles instead
 */
export const commentTimestampStyles = createCommentTimestampStyles;

/**
 * @deprecated Use createCommentContentStyles instead
 */
export const commentContentStyles = createCommentContentStyles;

/**
 * @deprecated Use createCommentTextStyles instead
 */
export const commentTextStyles = createCommentTextStyles;

/**
 * @deprecated Use createCommentActionsStyles instead
 */
export const commentActionsStyles = createCommentActionsStyles;

/**
 * @deprecated Use createCommentActionStyles instead
 */
export const commentActionStyles = createCommentActionStyles;
