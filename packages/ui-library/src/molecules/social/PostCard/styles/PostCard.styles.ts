/**
 * PostCard Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostCard component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates styles for the post card container using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostCardContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  position: relative;
  font-size: ${theme.typography.fontSize.base};
  margin: ${theme.spacing.md} 0;
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  box-shadow: ${theme.shadows.sm};

  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
    margin: ${theme.spacing.sm} 0;
  }
`;

/**
 * Creates styles for the post header section using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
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

  @media (max-width: 768px) {
    h3 {
      font-size: ${theme.typography.fontSize.base};
    }
  }
`;

/**
 * Creates styles for the post author information using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostAuthorStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-weight: ${theme.typography.fontWeight.medium};
`;

/**
 * Creates styles for the post content using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostContentStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.md};
  
  p {
    margin: 0;
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    line-height: 1.6;
    word-wrap: break-word;
  }

  @media (max-width: 768px) {
    p {
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

/**
 * Creates styles for the post metadata section using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostMetaStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-top: ${theme.spacing.sm};
  border-top: ${theme.border.xs} solid ${theme.colors.border.light};
`;

/**
 * Creates styles for the post timestamp using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostTimestampStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.tertiary};
  font-weight: ${theme.typography.fontWeight.normal};
`;

/**
 * Creates styles for the post children section using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostChildrenStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.md};
  border-top: ${theme.border.xs} solid ${theme.colors.border.light};
`;

/**
 * @deprecated Use createPostCardContainerStyles instead
 */
export const postCardContainer = createPostCardContainerStyles;

/**
 * @deprecated Use createPostHeaderStyles instead
 */
export const postHeader = createPostHeaderStyles;

/**
 * @deprecated Use createPostAuthorStyles instead
 */
export const postAuthor = createPostAuthorStyles;

/**
 * @deprecated Use createPostContentStyles instead
 */
export const postContent = createPostContentStyles;

/**
 * @deprecated Use createPostMetaStyles instead
 */
export const postMeta = createPostMetaStyles;

/**
 * @deprecated Use createPostTimestampStyles instead
 */
export const postTimestamp = createPostTimestampStyles;

/**
 * @deprecated Use createPostChildrenStyles instead
 */
export const postChildren = createPostChildrenStyles;
