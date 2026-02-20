/**
 * CommentCard Component Styles - Enterprise Emotion CSS
 * 
 * Enterprise-grade comment card styling using Emotion CSS with
 * theme integration, responsive design, and comprehensive variants.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * CommentCard component variants
 */
type CommentCardVariant = 'default' | 'reply' | 'nested' | 'highlighted';

/**
 * CommentCard component sizes
 */
type CommentCardSize = 'sm' | 'md' | 'lg';

/**
 * CommentCard interaction states
 */
interface CommentCardInteractionProps {
  liked?: boolean;
  deleted?: boolean;
  disabled?: boolean;
  highlighted?: boolean;
}

/**
 * Creates base comment card container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {CommentCardVariant} variant - Style variant for comment card
 * @param {CommentCardSize} size - Size variant for comment card
 * @param {boolean} isReply - Whether this is a reply comment
 * @param {CommentCardInteractionProps} interactions - Interaction states
 * @returns {string} CSS string for styling
 */
export const createCommentCardContainerStyles = (
  theme: ThemeTokens,
  variant: CommentCardVariant = 'default',
  size: CommentCardSize = 'md',
  isReply: boolean = false,
  interactions: CommentCardInteractionProps = {}
): string => css`
  display: flex;
  margin-left: ${isReply ? 'auto' : '0'};
  font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.xs;
      case 'lg': return theme.typography.fontSize.base;
      default: return theme.typography.fontSize.sm;
    }
  })()};
  gap: ${theme.spacing.md};
  opacity: ${interactions.disabled ? '0.6' : '1'};
  pointer-events: ${interactions.disabled ? 'none' : 'auto'};

  ${(() => {
    switch (variant) {
      case 'reply':
        return css`
          margin-left: ${theme.spacing.lg};
          background-color: ${theme.colors.background.secondary};
        `;
      case 'nested':
        return css`
          margin-left: ${theme.spacing.xl};
          background-color: ${theme.colors.background.tertiary};
        `;
      case 'highlighted':
        return css`
          background-color: ${theme.colors.semantic.info}20;
          border: 1px solid ${theme.colors.semantic.info};
        `;
      default:
        return css`
          background-color: ${theme.colors.background.primary};
        `;
    }
  })()}

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Creates comment avatar styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {CommentCardSize} size - Size variant for avatar
 * @param {boolean} isPlaceholder - Whether this is a placeholder avatar
 * @returns {string} CSS string for styling
 */
export const createCommentAvatarStyles = (
  theme: ThemeTokens,
  size: CommentCardSize = 'md',
  isPlaceholder: boolean = false
): string => css`
  width: ${(() => {
    switch (size) {
      case 'sm': return theme.spacing.lg;
      case 'lg': return theme.spacing.xl;
      default: return theme.spacing.xl;
    }
  })()};
  height: ${(() => {
    switch (size) {
      case 'sm': return theme.spacing.lg;
      case 'lg': return theme.spacing.xl;
      default: return theme.spacing.xl;
    }
  })()};
  border-radius: ${theme.radius.full};
  background-color: ${isPlaceholder ? theme.colors.border.light : theme.colors.brand[500]};
  color: ${theme.colors.text.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.base;
      case 'lg': return theme.typography.fontSize.xl;
      default: return theme.typography.fontSize.lg;
    }
  })()};
  font-weight: ${theme.typography.fontWeight.bold};
  flex-shrink: 0;
  object-fit: cover;
  border: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates comment header styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {CommentCardSize} size - Size variant for header
 * @returns {string} CSS string for styling
 */
export const createCommentHeaderStyles = (
  theme: ThemeTokens,
  size: CommentCardSize = 'md'
): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.xs};

  .comment-author {
    font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.xs;
      case 'lg': return theme.typography.fontSize.sm;
      default: return theme.typography.fontSize.sm;
    }
  })()};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
  }

  .comment-timestamp {
    font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.xs;
      case 'lg': return theme.typography.fontSize.sm;
      default: return theme.typography.fontSize.sm;
    }
  })()};
    color: ${theme.colors.text.secondary};
    margin-left: ${theme.spacing.xs};
  }
`;

/**
 * Creates comment content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {CommentCardSize} size - Size variant for content
 * @returns {string} CSS string for styling
 */
export const createCommentContentStyles = (
  theme: ThemeTokens,
  size: CommentCardSize = 'md'
): string => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};

  .comment-text {
    font-size: ${(() => {
    switch (size) {
      case 'sm': return theme.typography.fontSize.xs;
      case 'lg': return theme.typography.fontSize.sm;
      default: return theme.typography.fontSize.sm;
    }
  })()};
    color: ${theme.colors.text.primary};
    line-height: ${theme.typography.lineHeight.normal};
    margin: 0;
    word-wrap: break-word;

    @media (max-width: ${theme.breakpoints.sm}) {
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

/**
 * Creates comment actions styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {CommentCardInteractionProps} interactions - Interaction states
 * @returns {string} CSS string for styling
 */
export const createCommentActionsStyles = (
  theme: ThemeTokens,
  interactions: CommentCardInteractionProps = {}
): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.sm};

  @media (max-width: ${theme.breakpoints.sm}) {
    justify-content: space-between;
  }

  .comment-action {
    background: none;
    border: none;
    cursor: pointer;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    opacity: ${interactions.disabled ? '0.5' : '1'};
    pointer-events: ${interactions.disabled ? 'none' : 'auto'};

    &:hover:not(:disabled) {
      color: ${theme.colors.brand[500]};
      background-color: ${theme.colors.background.secondary};
    }

    &:active:not(:disabled) {
      transform: scale(0.95);
    }

    ${interactions.liked ? css`
      color: ${theme.colors.semantic.error};
    ` : ''}

    ${interactions.deleted ? css`
      color: ${theme.colors.semantic.error};
      
      &:hover {
        color: ${theme.colors.semantic.error}cc;
      }
    ` : ''}

    ${interactions.highlighted ? css`
      color: ${theme.colors.semantic.info};
      background-color: ${theme.colors.semantic.info}20;
    ` : ''}
  }
`;

/**
 * Creates reply card styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCommentReplyStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
  margin-top: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-left: ${theme.spacing.md};
  }
`;

/**
 * Creates comprehensive comment card styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} props - Comment card properties
 * @returns {string} CSS string for styling
 */
export const createCommentCardStyles = (
  theme: ThemeTokens,
  props: {
    variant?: CommentCardVariant;
    size?: CommentCardSize;
    isReply?: boolean;
    isPlaceholder?: boolean;
    interactions?: CommentCardInteractionProps;
  } = {}
): string => {
  const {
    variant = 'default',
    size = 'md',
    isReply = false,
    isPlaceholder = false,
    interactions = {}
  } = props;

  return css`
    ${createCommentCardContainerStyles(theme, variant, size, isReply, interactions)}
    ${createCommentAvatarStyles(theme, size, isPlaceholder)}
    ${createCommentHeaderStyles(theme, size)}
    ${createCommentContentStyles(theme, size)}
    ${createCommentActionsStyles(theme, interactions)}
    ${isReply ? createCommentReplyStyles(theme) : ''}
  `;
};

// Legacy exports for backward compatibility
/**
 * @deprecated Use createCommentCardContainerStyles instead
 */
export const commentCardContainer = (theme: ThemeTokens, isReply: boolean = false) => css`
  display: flex;
  margin-left: ${isReply ? 'auto' : '0'};
  font-size: ${theme.typography.fontSize.sm};
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }

  &.reply {
    margin-left: ${theme.spacing.lg};
  }

  .comment-avatar {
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
    object-fit: cover;
  }

  .comment-avatar-placeholder {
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
  }

  .comment-wrapper {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xs};
  }

  .comment-header {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    margin-bottom: ${theme.spacing.xs};

    .comment-author {
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.bold};
      color: ${theme.colors.text.primary};
    }

    .comment-timestamp {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      margin-left: ${theme.spacing.xs};
    }
  }

  .comment-content {
    .comment-text {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.primary};
      line-height: ${theme.typography.lineHeight.normal};
      margin: 0;
      word-wrap: break-word;

      @media (max-width: ${theme.breakpoints.sm}) {
        font-size: ${theme.typography.fontSize.sm};
      }
    }
  }

  .comment-actions {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    margin-top: ${theme.spacing.sm};

    @media (max-width: ${theme.breakpoints.sm}) {
      justify-content: space-between;
    }

    .comment-action {
      background: none;
      border: none;
      cursor: pointer;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};

      &:hover {
        color: ${theme.colors.brand[500]};
        background-color: ${theme.colors.background.secondary};
      }

      &.liked {
        color: ${theme.colors.semantic.error};
      }

      &.active {
        color: ${theme.colors.brand[500]};
      }

      &.delete {
        &:hover {
          color: ${theme.colors.semantic.error};
        }
      }

      &:active {
        transform: scale(0.95);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
  }
`;

/**
 * @deprecated Use createCommentReplyStyles instead
 */
export const commentReplyCard = (theme: ThemeTokens) => css`
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
  margin-top: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-left: ${theme.spacing.md};
  }
`;

/**
 * @deprecated Use createCommentCardStyles instead
 */
export const commentCardStyles = {
  container: commentCardContainer,
  replyCard: commentReplyCard,
};

export default commentCardStyles;
