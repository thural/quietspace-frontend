/**
 * PostCard Component Styles - Enterprise Emotion CSS
 * 
 * Migrated from styled-components to Emotion CSS with
 * simple, readable direct theme access pattern.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

// Type definitions for component props
interface PostCardProps {
  onClick?: boolean;
}

interface PostCardThemeProps {
  theme: ThemeTokens;
}

/**
 * PostCard container styles
 */
export const PostCardContainer = (theme: ThemeTokens, props: PostCardProps) => css`
  padding: 0;
  position: relative;
  font-size: ${theme.typography.fontSize.base};
  margin: ${theme.spacing.md} 0;
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: ${props.onClick ? 'pointer' : 'default'};

  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.sm};
  }

  &.hovered {
    transform: translateY(-2px);
  }
`;

/**
 * PostCard badge styles
 */
export const PostCardBadge = (theme: ThemeTokens) => css`
  position: absolute;
  left: ${theme.spacing.sm};
  bottom: ${theme.spacing.lg};
  min-width: ${theme.spacing.sm};
  height: ${theme.spacing.sm};
  border-radius: ${theme.radius.full};
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  box-shadow: ${theme.shadows.sm};
  z-index: ${10};

  .badge-content {
    background-color: ${theme.colors.border.light};
    color: ${theme.colors.text.primary};
    border-radius: ${theme.radius.sm};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.normal};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: ${theme.spacing.xl};
  }
`;

/**
 * PostCard header styles
 */
export const PostCardHeader = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.md};

  .author-info {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }

  .author-avatar {
    width: ${theme.spacing.lg};
    height: ${theme.spacing.lg};
    border-radius: ${theme.radius.full};
    object-fit: cover;
  }

  .author-name {
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.primary};
  }

  .post-timestamp {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * PostCard title styles
 */
export const PostCardTitle = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0;
  line-height: ${theme.typography.lineHeight.tight};
`;

/**
 * PostCard content styles
 */
export const PostCardContent = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  margin-bottom: ${theme.spacing.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.sm};
  }

  .post-body {
    color: ${theme.colors.text.primary};
    line-height: ${theme.typography.lineHeight.normal};
    margin-bottom: ${theme.spacing.sm};

    p {
      margin: 0 0 ${theme.spacing.sm} 0;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
`;

/**
 * PostCard footer styles
 */
export const PostCardFooter = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};

  .post-actions {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }

  .action-button {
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

    &:hover {
      color: ${theme.colors.brand[500]};
      background-color: ${theme.colors.background.secondary};
    }

    &:active {
      transform: scale(0.95);
    }
  }

  .liked {
    color: ${theme.colors.semantic.error};
  }
`;

// Legacy export for backward compatibility
export const PostCardStyles = {
  container: PostCardContainer,
  badge: PostCardBadge,
  header: PostCardHeader,
  title: PostCardTitle,
  content: PostCardContent,
  footer: PostCardFooter,
};

export default PostCardStyles;
