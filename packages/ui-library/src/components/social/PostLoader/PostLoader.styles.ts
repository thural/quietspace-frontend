/**
 * PostLoader Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostLoader component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

export const postLoaderContainer = (theme: ThemeTokens) => css`
  width: 100%;
  position: relative;
`;

export const postLoaderLoading = (theme: ThemeTokens) => css`
  width: 100%;
`;

export const postLoaderSkeleton = (theme: ThemeTokens) => css`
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

export const postLoaderError = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};

  p {
    margin: 0;
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.secondary};
    font-weight: ${theme.typography.fontWeight.medium};
    line-height: 1.3;
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
  }
`;

export const postLoaderRetry = (theme: ThemeTokens) => css`
  margin-top: ${theme.spacing.sm};
  text-align: center;

  button {
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border-radius: ${theme.radius.md};
    background-color: ${theme.colors.brand[500]};
    border: ${theme.border.sm} solid ${theme.colors.brand[500]};
    color: ${theme.colors.text.primary};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};

    &:hover {
      background-color: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.md};
    }

    &:active {
      transform: translateY(0);
      box-shadow: ${theme.shadows.sm};
    }
  }
`;

export const postLoaderEmpty = (theme: ThemeTokens) => css`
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

  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
  }
`;
