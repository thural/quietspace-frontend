/**
 * PostList Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostList component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

export const PostListContainer = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  width: 100%;

  @media (max-width: 768px) {
    gap: ${theme.spacing.sm};
  }
`;

export const PostListLoading = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  width: 100%;
`;

export const PostSkeleton = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};

  .skeleton-header {
    height: 24px;
    background: linear-gradient(90deg, ${theme.colors.border.light} 25%, ${theme.colors.border.medium} 50%, ${theme.colors.border.light} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${theme.radius.sm};
    margin-bottom: ${theme.spacing.sm};
  }

  .skeleton-content {
    height: 60px;
    background: linear-gradient(90deg, ${theme.colors.border.light} 25%, ${theme.colors.border.medium} 50%, ${theme.colors.border.light} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${theme.radius.sm};
    margin-bottom: ${theme.spacing.sm};
  }

  .skeleton-meta {
    height: 16px;
    width: 120px;
    background: linear-gradient(90deg, ${theme.colors.border.light} 25%, ${theme.colors.border.medium} 50%, ${theme.colors.border.light} 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: ${theme.radius.sm};
  }

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
  }
`;

export const PostListEmpty = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  text-align: center;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};

  p {
    margin: 0;
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    font-weight: ${theme.typography.fontWeight.medium};
    line-height: 1.3;
  }
`;

export const PostListItem = (theme: ThemeTokens) => css`
  width: 100%;
`;

export const PostListItemCard = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  box-shadow: ${theme.shadows.sm};

  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-2px);
  }

  .post-header {
    margin-bottom: ${theme.spacing.sm};
    padding-bottom: ${theme.spacing.sm};
    border-bottom: ${theme.border.xs} solid ${theme.colors.border.light};

    h3 {
      margin: 0;
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      line-height: 1.3;
    }

    .post-author {
      margin: ${theme.spacing.xs} 0 0 0;
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      font-weight: ${theme.typography.fontWeight.medium};
    }
  }

  .post-content {
    margin-bottom: ${theme.spacing.md};

    p {
      margin: 0;
      font-size: ${theme.typography.fontSize.base};
      color: ${theme.colors.text.primary};
      line-height: 1.6;
      word-wrap: break-word;
    }
  }

  .post-meta {
    padding-top: ${theme.spacing.sm};
    border-top: ${theme.border.xs} solid ${theme.colors.border.light};

    .post-timestamp {
      color: ${theme.colors.text.tertiary};
      font-weight: ${theme.typography.fontWeight.normal};
    }
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};

    .post-header h3 {
      font-size: ${theme.typography.fontSize.base};
    }

    .post-content p {
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;
