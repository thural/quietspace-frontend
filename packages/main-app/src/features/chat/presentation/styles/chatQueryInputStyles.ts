/**
 * Chat Query Input Component Styles - Enterprise Emotion CSS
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
 * Creates chat query input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chat query input styling
 */
export const createChatQueryStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  margin: auto;
  display: flex;
  align-items: center;
  height: fit-content;
  flex-flow: row nowrap;
  box-sizing: border-box;
  color: ${theme.colors.text.primary};
  background-color: transparent;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:focus-within {
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
  }
  
  &:hover {
    border-color: ${theme.colors.brand[300]};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createChatQueryStyles instead */
export const ChatQuery = 'legacy-chat-query-style';

export const chatQueryInputStyles = {
  chatQuery: ChatQuery,
};

export default chatQueryInputStyles;