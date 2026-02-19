/**
 * CommentCard Component Styles - Enterprise Emotion CSS
 * 
 * Migrated from feed feature implementations to provide
 * consistent styling across the application.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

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

// Legacy export for backward compatibility
export const commentCardStyles = {
  container: commentCardContainer,
  replyCard: commentReplyCard,
};

export default commentCardStyles;
