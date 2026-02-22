/**
 * PostLoader Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostLoader component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates styles for the post loader container using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostLoaderContainerStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  position: relative;
`;

/**
 * Creates styles for the post loader loading state using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostLoaderLoadingStyles = (theme: ThemeTokens): string => css`
  width: 100%;
`;

/**
 * Creates styles for the post loader skeleton using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostLoaderSkeletonStyles = (theme: ThemeTokens): string => css`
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

/**
 * Creates styles for the post loader error state using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostLoaderErrorStyles = (theme: ThemeTokens): string => css`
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

/**
 * Creates styles for the post loader retry button using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostLoaderRetryStyles = (theme: ThemeTokens): string => css`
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

/**
 * Creates styles for the post loader empty state using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostLoaderEmptyStyles = (theme: ThemeTokens): string => css`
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

/**
 * @deprecated Use createPostLoaderContainerStyles instead
 */
export const postLoaderContainer = createPostLoaderContainerStyles;

/**
 * @deprecated Use createPostLoaderLoadingStyles instead
 */
export const postLoaderLoading = createPostLoaderLoadingStyles;

/**
 * @deprecated Use createPostLoaderSkeletonStyles instead
 */
export const postLoaderSkeleton = createPostLoaderSkeletonStyles;

/**
 * @deprecated Use createPostLoaderErrorStyles instead
 */
export const postLoaderError = createPostLoaderErrorStyles;

/**
 * @deprecated Use createPostLoaderRetryStyles instead
 */
export const postLoaderRetry = createPostLoaderRetryStyles;

/**
 * @deprecated Use createPostLoaderEmptyStyles instead
 */
export const postLoaderEmpty = createPostLoaderEmptyStyles;
