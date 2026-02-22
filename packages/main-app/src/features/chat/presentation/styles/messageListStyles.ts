/**
 * Message List Component Styles - Enterprise Emotion CSS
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
 * Creates messages container styles with custom scrollbar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for messages container styling
 */
export const createMessagesStyles = (theme: ThemeTokens): string => css`
  display: flex;
  padding: 0 4%;
  grid-row: 1/2;
  overflow: auto;
  flex-direction: column-reverse;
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
  
  /* Smooth scrolling behavior */
  scroll-behavior: smooth;
  
  /* Hide scrollbar when not hovering */
  scrollbar-width: thin;
  scrollbar-color: ${theme.colors.border.light} ${theme.colors.background.secondary};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createMessagesStyles instead */
export const Messages = 'legacy-messages-style';

export const messageListStyles = {
  messages: Messages,
};

export default messageListStyles;
