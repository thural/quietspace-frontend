/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IPostCardStyleConfig } from '../interfaces/IPostCard';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for PostCard component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPostCardStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createPostCardStyles = (theme: ThemeTokens, config: IPostCardStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const variantStyles = {
    default: css`
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.lg};
      box-shadow: ${theme.shadows.md};
      transition: all 0.2s ease;
    `,
    compact: css`
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      box-shadow: ${theme.shadows.sm};
      padding: ${theme.spacing.lg};
    `,
    detailed: css`
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.lg};
      box-shadow: ${theme.shadows.lg};
      padding: ${theme.spacing.xl};
    `
  };

  return css`
    display: flex;
    flex-direction: column;
    background: ${variantStyles[config.variant || 'default']};
    border-radius: ${theme.radius.lg};
    padding: ${sizeMap[config.size || 'md']};
    margin-bottom: ${theme.spacing.lg};
    transition: all 0.2s ease;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.xl};
    }
    
    ${config.isHovered ? css`
      transform: translateY(-2px) scale(1.02);
      box-shadow: ${theme.shadows.xl};
    ` : ''}
    
    ${config.isClicked ? css`
      transform: translateY(-2px) scale(0.98);
    ` : ''}
  `;
};

/**
 * Creates styles for post header
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.sm};
  padding-bottom: ${theme.spacing.sm};
  border-bottom: 1px solid ${theme.colors.border.light};
`;

/**
 * Creates styles for post title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin: 0 0 ${theme.spacing.sm} 0;
  line-height: ${theme.typography.lineHeight.tight};
  cursor: pointer;
  
  &:hover {
    color: ${theme.colors.brand[500]};
  }
`;

/**
 * Creates styles for post content
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} maxLength - Maximum content length
 * @returns {string} CSS string for styling
 */
export const createPostContentStyles = (theme: ThemeTokens, maxLength?: number): string => css`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.normal};
  margin-bottom: ${theme.spacing.sm};
  word-wrap: break-word;
  overflow-wrap: break-word;
  ${maxLength ? css`
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  ` : ''}
`;

/**
 * Creates styles for post author section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostAuthorStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates styles for author avatar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostAvatarStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border-radius: ${theme.radius.full};
  object-fit: cover;
  background: ${theme.colors.background.secondary};
  border: 2px solid ${theme.colors.border.medium};
`;

/**
 * Creates styles for author name
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostAuthorNameStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates styles for post timestamp
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostTimestampStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.tertiary};
  margin-left: auto;
`;

/**
 * Creates styles for post image
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostImageStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: ${theme.radius.md};
  margin-bottom: ${theme.spacing.sm};
  background: ${theme.colors.background.secondary};
`;

/**
 * Creates styles for post metadata
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostMetadataStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.sm};
`;

/**
 * Creates styles for post actions
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.lg};
  padding-top: ${theme.spacing.sm};
  border-top: 1px solid ${theme.colors.border.light};
`;

/**
 * Creates styles for action button
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant
 * @returns {string} CSS string for styling
 */
export const createPostActionButtonStyles = (theme: ThemeTokens, variant: 'like' | 'comment' | 'bookmark' | 'share' = 'like'): string => {
  const variantStyles = {
    like: css`
      background: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.error};
    `,
    comment: css`
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.brand[500]};
    `,
    bookmark: css`
      background: ${theme.colors.semantic.warning};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.warning};
    `,
    share: css`
      background: ${theme.colors.semantic.info};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.info};
    `
  };

  return css`
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.xs};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.md};
    }
    
    &:active {
      transform: translateY(0);
    }
    
    ${variantStyles[variant]}
  `;
};

/**
 * Creates styles for category badge
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostCategoryStyles = (theme: ThemeTokens): string => css`
  display: inline-block;
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background: ${theme.colors.brand[100]};
  color: ${theme.colors.text.inverse};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates styles for tags
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostTagsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates styles for tag
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostTagStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background: ${theme.colors.background.secondary};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates responsive styles for PostCard
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .post-card {
      padding: ${theme.spacing.lg};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .post-title {
      font-size: ${theme.typography.fontSize.md};
    }
    
    .post-actions {
      flex-direction: column;
      gap: ${theme.spacing.xs};
    }
  }
`;
