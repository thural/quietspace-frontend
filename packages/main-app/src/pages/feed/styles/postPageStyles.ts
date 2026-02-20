/**
 * Post Page Styles - Enterprise Emotion CSS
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
 * Creates feed page container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for feed page container styling
 */
export const createFeedPageContainerStyles = (theme: ThemeTokens): string => css`
  flex-grow: 1;
  padding: 1vh 10vw;
  background-color: ${theme.colors.background.primary};
  
  & .add-post-btn {
    margin-top: ${theme.spacing.md};
    width: fit-content;
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    padding: 4px 8px;
    border-radius: ${theme.radius.full};
    border: ${theme.border.sm} solid ${theme.colors.brand[500]};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    margin-bottom: ${theme.spacing.md};
    cursor: pointer;
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    &:hover {
      background-color: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.md};
    }
    
    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
    }
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createFeedPageContainerStyles instead */
export const FeedPageContainer = 'legacy-feed-page-container-style';

const styles = () => ({
  posts: '',
});

export default styles;
