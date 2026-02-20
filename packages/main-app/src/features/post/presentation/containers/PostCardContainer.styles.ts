/**
 * Post Card Container Component Styles - Enterprise Emotion CSS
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
 * Creates post card container wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container wrapper styling
 */
export const createPostCardContainerWrapperStyles = (): string => css`
  width: 100%;
  position: relative;
`;

/**
 * Creates post card loading styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading styling
 */
export const createPostCardLoadingStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.md};
  
  .post-skeleton {
    padding: ${theme.spacing.md};
    border-radius: ${theme.radius.md};
    background-color: ${theme.colors.background.secondary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
  }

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
    margin-bottom: ${theme.spacing.sm};
  }

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
`;

/**
 * Creates post card error styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createPostCardErrorStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  text-align: center;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.semantic.error};
  
  .error-message {
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.semantic.error};
    font-weight: ${theme.typography.fontWeight.medium};
    margin-bottom: ${theme.spacing.md};
  }

  .retry-button {
    padding: ${theme.spacing.xs} ${theme.spacing.md};
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    border: none;
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background-color: ${theme.colors.brand[600]};
    }
    
    &:active {
      transform: translateY(1px);
    }
  }
`;

/**
 * Creates post card editing styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for editing styling
 */
export const createPostCardEditingStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.brand[500]};
  
  h3 {
    margin: 0 0 ${theme.spacing.md} 0;
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.text.primary};
  }

  .edit-textarea {
    width: 100%;
    min-height: 120px;
    padding: ${theme.spacing.sm};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.background.primary};
    resize: vertical;
    margin-bottom: ${theme.spacing.md};
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 2px ${theme.colors.brand[500]}20;
    }
  }

  .edit-actions {
    display: flex;
    gap: ${theme.spacing.sm};
    justify-content: flex-end;
    margin-top: ${theme.spacing.md};
  }

  .save-button, .cancel-button {
    padding: ${theme.spacing.xs} ${theme.spacing.md};
    border: none;
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  }

  .save-button {
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    
    &:hover {
      background-color: ${theme.colors.brand[600]};
    }
    
    &:active {
      transform: translateY(1px);
    }
  }

  .cancel-button {
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
    }
    
    &:active {
      transform: translateY(1px);
    }
  }
`;

/**
 * Creates post card actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createPostCardActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.sm} 0;
  border-top: ${theme.border.xs} solid ${theme.colors.border.light};
  margin-top: ${theme.spacing.sm};
  
  .action-button {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border: none;
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
    }
    
    &:active {
      transform: translateY(1px);
    }
  }

  .edit-button {
    color: ${theme.colors.brand[500]};
    border: ${theme.border.xs} solid ${theme.colors.brand[500]};
    
    &:hover {
      background-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
    }
  }

  .delete-button {
    color: ${theme.colors.semantic.error};
    border: ${theme.border.xs} solid ${theme.colors.semantic.error};
    
    &:hover {
      background-color: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
    }
  }

  .share-button {
    color: ${theme.colors.text.secondary};
    border: ${theme.border.xs} solid ${theme.colors.border.medium};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
    }
  }

  .repost-button {
    color: ${theme.colors.text.secondary};
    border: ${theme.border.xs} solid ${theme.colors.border.medium};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
    }
  }

  @media (max-width: 768px) {
    flex-wrap: wrap;
    gap: ${theme.spacing.xs};
    
    .action-button {
      font-size: ${theme.typography.fontSize.xs};
      padding: ${theme.spacing.xs} ${theme.spacing.xs};
    }
  }
`;

/**
 * Creates post card interactions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for interactions styling
 */
export const createPostCardInteractionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} 0;
  border-top: ${theme.border.xs} solid ${theme.colors.border.light};
  margin-top: ${theme.spacing.sm};
  
  .interaction-button {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border: none;
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
    }
    
    &:active {
      transform: translateY(1px);
    }
  }

  .like-button:hover {
    background-color: ${theme.colors.semantic.success};
    color: ${theme.colors.text.inverse};
  }

  .comment-button:hover {
    background-color: ${theme.colors.semantic.info};
    color: ${theme.colors.text.inverse};
  }

  @media (max-width: 768px) {
    gap: ${theme.spacing.xs};
    
    .interaction-button {
      font-size: ${theme.typography.fontSize.xs};
      padding: ${theme.spacing.xs} ${theme.spacing.xs};
    }
  }
`;

// Legacy export for backward compatibility
/** @deprecated Use createPostCardContainerWrapperStyles instead */
export const PostCardContainerWrapper = 'legacy-post-card-container-wrapper';

/** @deprecated Use createPostCardLoadingStyles instead */
export const PostCardLoading = 'legacy-post-card-loading';

/** @deprecated Use createPostCardErrorStyles instead */
export const PostCardError = 'legacy-post-card-error';

/** @deprecated Use createPostCardEditingStyles instead */
export const PostCardEditing = 'legacy-post-card-editing';

/** @deprecated Use createPostCardActionsStyles instead */
export const PostCardActions = 'legacy-post-card-actions';

/** @deprecated Use createPostCardInteractionsStyles instead */
export const PostCardInteractions = 'legacy-post-card-interactions';
