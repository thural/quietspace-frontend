/**
 * Post Component Styles - Enterprise Emotion CSS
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
 * Creates post card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post card styling
 */
export const createPostCardStyles = (theme: ThemeTokens): string => css`
  padding: 0;
  position: relative;
  font-size: ${theme.typography.fontSize.base};
  margin: ${theme.spacing.md} 0;
  
  .badge {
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
    z-index: 1000;
    
    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(45deg);
      width: 0;
      height: 0;
      border-left: 3px solid ${theme.colors.border.light};
      border-bottom: 3px solid ${theme.colors.border.light};
    }
    
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-45deg);
      width: 0;
      height: 0;
      border-right: 3px solid ${theme.colors.border.light};
      border-top: 3px solid ${theme.colors.border.light};
    }
    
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
  }
`;

/**
 * Creates post content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post content styling
 */
export const createPostContentStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  margin-bottom: ${theme.spacing.sm};
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates post header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post header styling
 */
export const createPostHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.md};
`;

/**
 * Creates post title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post title styling
 */
export const createPostTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0;
  line-height: ${theme.typography.lineHeight.tight};
`;

/**
 * Creates post meta styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post meta styling
 */
export const createPostMetaStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates post body styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post body styling
 */
export const createPostBodyStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.primary};
  line-height: ${theme.typography.lineHeight.normal};
  margin: 0 0 ${theme.spacing.sm} 0;
  
  p {
    margin: 0 0 ${theme.spacing.sm} 0;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`;

/**
 * Creates post footer styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post footer styling
 */
export const createPostFooterStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
`;

/**
 * Creates post actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post actions styling
 */
export const createPostActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates post timestamp styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post timestamp styling
 */
export const createPostTimestampStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-weight: ${theme.typography.fontWeight.normal};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createPostCardStyles instead */
export const PostCard = 'legacy-post-card-style';

/** @deprecated Use createPostContentStyles instead */
export const PostContent = 'legacy-post-content-style';

/** @deprecated Use createPostHeaderStyles instead */
export const PostHeader = 'legacy-post-header-style';

/** @deprecated Use createPostTitleStyles instead */
export const PostTitle = 'legacy-post-title-style';

/** @deprecated Use createPostMetaStyles instead */
export const PostMeta = 'legacy-post-meta-style';

/** @deprecated Use createPostBodyStyles instead */
export const PostBody = 'legacy-post-body-style';

/** @deprecated Use createPostFooterStyles instead */
export const PostFooter = 'legacy-post-footer-style';

/** @deprecated Use createPostActionsStyles instead */
export const PostActions = 'legacy-post-actions-style';

/** @deprecated Use createPostTimestampStyles instead */
export const PostTimestamp = 'legacy-post-timestamp-style';

export const PostStyles = {
  postCard: PostCard,
  content: PostContent,
  header: PostHeader,
  title: PostTitle,
  meta: PostMeta,
  body: PostBody,
  footer: PostFooter,
  actions: PostActions,
  timestamp: PostTimestamp,
};

export default PostStyles;
