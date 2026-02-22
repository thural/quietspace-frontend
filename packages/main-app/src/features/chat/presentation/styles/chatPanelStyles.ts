/**
 * Chat Panel Component Styles - Enterprise Emotion CSS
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
 * Creates chat board styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chat board styling
 */
export const createChatBoardStyles = (theme: ThemeTokens): string => css`
  display: flex;
  overflow: hidden;
  flex-flow: column nowrap;
  width: 100%;
  background-color: ${theme.colors.background.primary};
  
  & .add-post-btn {
    margin-top: ${theme.spacing.md};
    width: fit-content;
    background-color: ${theme.colors.brand[600]};
    color: ${theme.colors.text.inverse};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border-radius: ${theme.radius.full};
    border: ${theme.border.sm} solid ${theme.colors.brand[600]};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    margin-bottom: ${theme.spacing.md};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background-color: ${theme.colors.brand[700]};
      border-color: ${theme.colors.brand[700]};
      transform: translateY(-1px);
    }
    
    &:active {
      transform: translateY(0);
    }
  }
  
  & .system-message {
    margin-top: 100%;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
    text-align: center;
    padding: ${theme.spacing.md};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createChatBoardStyles instead */
export const ChatBoard = 'legacy-chat-board-style';

export const chatPanelStyles = {
  chatboard: ChatBoard,
};

export default chatPanelStyles;
