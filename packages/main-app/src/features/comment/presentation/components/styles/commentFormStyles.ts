/**
 * Comment Form Styles - Enterprise Emotion CSS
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
 * Creates comment card container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment card container styling
 */
export const createCommentCardContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Creates comment content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment content styling
 */
export const createCommentContentStyles = (theme: ThemeTokens): string => css`
  max-width: 100%;
  margin-right: ${theme.spacing.md};
  flex: 1;
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    margin-right: 0;
    width: 100%;
  }
`;

/**
 * Creates comment controls styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment controls styling
 */
export const createCommentControlsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: flex-end;
  gap: ${theme.spacing.sm};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    width: 100%;
    margin-top: ${theme.spacing.sm};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createCommentCardContainerStyles instead */
export const CommentCardContainer = 'legacy-comment-card-container-style';

/** @deprecated Use createCommentContentStyles instead */
export const CommentContent = 'legacy-comment-content-style';

/** @deprecated Use createCommentControlsStyles instead */
export const CommentControls = 'legacy-comment-controls-style';