/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICommentCardStyleConfig } from '../interfaces/ICommentCard';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for CommentCard component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ICommentCardStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createCommentCardStyles = (theme: ThemeTokens, config: ICommentCardStyleConfig = {}): string => css`
  display: flex;
  flex-direction: column;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  padding: ${config.compact ? theme.spacing.sm : theme.spacing.md};
  margin-bottom: ${theme.spacing.sm};
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: ${theme.shadows.sm};
  }
  
  &:focus-within {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Creates styles for comment header section
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ICommentCardStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createCommentHeaderStyles = (theme: ThemeTokens, config: ICommentCardStyleConfig = {}): string => css`
  display: flex;
  align-items: center;
  margin-bottom: ${theme.spacing.sm};
  gap: ${theme.spacing.sm};
`;

/**
 * Creates styles for author avatar
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Avatar size
 * @returns {string} CSS string for styling
 */
export const createAvatarStyles = (theme: ThemeTokens, size: ComponentSize = 'md'): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: '24px',
    sm: '32px',
    md: '40px',
    lg: '48px',
    xl: '56px'
  };
  
  return css`
    width: ${sizeMap[size]};
    height: ${sizeMap[size]};
    background: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: ${theme.typography.fontWeight.medium};
    font-size: ${theme.typography.fontSize.sm};
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.brand[600]};
      transform: scale(1.05);
    }
  `;
};

/**
 * Creates styles for author information section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createAuthorInfoStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
`;

/**
 * Creates styles for author name
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createAuthorNameStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin: 0 0 2px 0;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    color: ${theme.colors.brand[500]};
  }
`;

/**
 * Creates styles for timestamp
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createTimestampStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.tertiary};
  margin: 0;
`;

/**
 * Creates styles for comment content
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ICommentCardStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createContentStyles = (theme: ThemeTokens, config: ICommentCardStyleConfig = {}): string => css`
  color: ${theme.colors.text.primary};
  line-height: ${theme.typography.lineHeight.relaxed};
  margin-bottom: ${theme.spacing.sm};
  white-space: pre-wrap;
  word-wrap: break-word;
  font-size: ${config.compact ? theme.typography.fontSize.sm : theme.typography.fontSize.lg};
`;

/**
 * Creates styles for interaction controls
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createInteractionControlsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xxs};
  align-items: center;
  flex-wrap: wrap;
`;

/**
 * Creates styles for interaction button
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant
 * @returns {string} CSS string for styling
 */
export const createInteractionButtonStyles = (theme: ThemeTokens, variant: 'like' | 'reply' | 'edit' | 'delete' = 'like'): string => {
  const variantStyles = {
    like: css`
      color: ${theme.colors.text.tertiary};
      &:hover {
        color: ${theme.colors.semantic.error};
      }
    `,
    reply: css`
      color: ${theme.colors.text.tertiary};
      &:hover {
        color: ${theme.colors.brand[500]};
      }
    `,
    edit: css`
      color: ${theme.colors.text.tertiary};
      &:hover {
        color: ${theme.colors.semantic.warning};
      }
    `,
    delete: css`
      color: ${theme.colors.text.tertiary};
      &:hover {
        color: ${theme.colors.semantic.error};
      }
    `
  };
  
  return css`
    padding: ${theme.spacing.xxs} ${theme.spacing.sm};
    background: transparent;
    border: none;
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.xs};
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xxs};
    
    ${variantStyles[variant]}
    
    &:hover {
      background: ${theme.colors.background.secondary};
    }
    
    &:focus {
      outline: 2px solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
  `;
};

/**
 * Creates responsive styles for CommentCard
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .comment-card {
      padding: ${theme.spacing.sm};
      margin-bottom: ${theme.spacing.xs};
    }
    
    .comment-header {
      margin-bottom: ${theme.spacing.xs};
    }
    
    .interaction-controls {
      gap: ${theme.spacing.xxs};
    }
  }
`;
