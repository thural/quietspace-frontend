/**
 * Chat Headline Component Styles - Enterprise Emotion CSS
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
 * Creates chat headline styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chat headline styling
 */
export const createChatHeadlineStyles = (theme: ThemeTokens): string => css`
  gap: ${theme.spacing.md};
  position: relative;
  padding: 0 ${theme.spacing.sm} ${theme.spacing.md} ${theme.spacing.sm};
  align-items: center;
  background-color: ${theme.colors.background.primary};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  
  & .title {
    width: 100%;
    position: relative;
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.semibold};
    line-height: ${theme.typography.lineHeight.tight};
    color: ${theme.colors.text.primary};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createChatHeadlineStyles instead */
export const ChatHeadline = 'legacy-chat-headline-style';

export const chatHeadlineStyles = {
  chatHeadline: ChatHeadline,
};

export default chatHeadlineStyles;
