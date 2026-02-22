/**
 * Chat Page Styles - Enterprise Emotion CSS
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
 * Creates chat page container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chat page container styling
 */
export const createChatPageContainerStyles = (theme: ThemeTokens): string => css`
  height: 100%;
  display: flex;
  padding-top: 4rem;
  background-color: ${theme.colors.background.primary};
`;

/**
 * Creates chat contacts panel styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chat contacts panel styling
 */
export const createChatContactsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  border-right: ${theme.border.sm} solid ${theme.colors.border.medium};
  grid-column: 1/2;
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates chat messages panel styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chat messages panel styling
 */
export const createChatMessagesStyles = (theme: ThemeTokens): string => css`
  padding: 0 10%;
  width: 100%;
  flex-basis: min-content;
  flex-grow: 1;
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
/** @deprecated Use createChatPageContainerStyles instead */
export const ChatPageContainer = 'legacy-chat-page-container-style';

/** @deprecated Use createChatContactsStyles instead */
export const ChatContacts = 'legacy-chat-contacts-style';

/** @deprecated Use createChatMessagesStyles instead */
export const ChatMessages = 'legacy-chat-messages-style';

const styles = () => ({
  container: '',
  contacts: '',
  messages: '',
});

export default styles;
