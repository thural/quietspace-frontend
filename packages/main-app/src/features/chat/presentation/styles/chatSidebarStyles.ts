/**
 * Chat Sidebar Component Styles - Enterprise Emotion CSS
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
 * Creates chat container styles with custom scrollbar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chat container styling
 */
export const createChatContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  width: 24rem;
  flex-flow: column nowrap;
  border-right: ${theme.border.sm} solid ${theme.colors.border.light};
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  background-color: ${theme.colors.background.primary};
  
  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${theme.colors.background.secondary};
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border.light};
    border-radius: ${theme.radius.full};
    
    &:hover {
      background: ${theme.colors.brand[400]};
    }
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createChatContainerStyles instead */
export const ChatContainer = 'legacy-chat-container-style';

export const chatSidebarStyles = {
  chatContainer: ChatContainer,
};

export default chatSidebarStyles;
