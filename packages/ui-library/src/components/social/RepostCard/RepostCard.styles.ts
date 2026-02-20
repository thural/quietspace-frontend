/**
 * RepostCard Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for RepostCard component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates styles for the repost card container using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createRepostCardContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  box-shadow: ${theme.shadows.sm};
  position: relative;

  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Creates styles for the repost header section using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createRepostHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.sm};
  padding-bottom: ${theme.spacing.sm};
  border-bottom: ${theme.border.xs} solid ${theme.colors.border.light};
`;

/**
 * Creates styles for the repost information section using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createRepostInfoStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};

  .repost-icon {
    font-size: ${theme.typography.fontSize.base};
  }

  .repost-text {
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.primary};
  }

  .repost-timestamp {
    font-size: ${theme.typography.fontSize.xs};
    color: ${theme.colors.text.tertiary};
  }

  @media (max-width: 768px) {
    flex-wrap: wrap;
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Creates styles for the original post content using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createOriginalPostStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.sm};
  border-left: 3px solid ${theme.colors.brand[500]};

  .post-header {
    margin-bottom: ${theme.spacing.sm};
  }

  h4 {
    margin: 0;
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.text.primary};
    line-height: 1.3;
  }

  .post-author {
    margin: ${theme.spacing.xs} 0 0;
    font-size: ${theme.typography.fontSize.xs};
    color: ${theme.colors.text.tertiary};
    font-weight: ${theme.typography.fontWeight.normal};
  }

  .post-content {
    margin-bottom: ${theme.spacing.sm};

    p {
      margin: 0;
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.primary};
      line-height: 1.5;
      word-wrap: break-word;
    }
  }

  .post-meta {
    .post-timestamp {
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
      font-weight: ${theme.typography.fontWeight.normal};
    }
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.xs};

    .post-header h4 {
      font-size: ${theme.typography.fontSize.sm};
    }

    .post-content p {
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;

/**
 * Creates styles for the repost children section using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createRepostChildrenStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.md};
  border-top: ${theme.border.xs} solid ${theme.colors.border.light};
`;

/**
 * @deprecated Use createRepostCardContainerStyles instead
 */
export const repostCardContainer = createRepostCardContainerStyles;

/**
 * @deprecated Use createRepostHeaderStyles instead
 */
export const repostHeader = createRepostHeaderStyles;

/**
 * @deprecated Use createRepostInfoStyles instead
 */
export const repostInfo = createRepostInfoStyles;

/**
 * @deprecated Use createOriginalPostStyles instead
 */
export const originalPost = createOriginalPostStyles;

/**
 * @deprecated Use createRepostChildrenStyles instead
 */
export const repostChildren = createRepostChildrenStyles;
