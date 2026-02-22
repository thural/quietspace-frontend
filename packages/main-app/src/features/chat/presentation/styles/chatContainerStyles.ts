/**
 * Chat Container Component Styles - Enterprise Emotion CSS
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
 * Creates container styles for chat layout
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  height: 100%;
  display: flex;
  padding-top: ${theme.spacing.xl};
`;

/**
 * Creates contacts panel styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for contacts panel styling
 */
export const createContactsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-flow: column nowrap;
  border-right: ${theme.border.sm} solid ${theme.colors.border.light};
  grid-column: 1/2;
  background-color: ${theme.colors.background.primary};
`;

/**
 * Creates messages panel styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for messages panel styling
 */
export const createMessagesStyles = (theme: ThemeTokens): string => css`
  padding: 0 ${theme.spacing.xl};
  width: 100%;
  flex-basis: min-content;
  flex-grow: 1;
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
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createContainerStyles instead */
export const Container = 'legacy-container-style';

/** @deprecated Use createContactsStyles instead */
export const Contacts = 'legacy-contacts-style';

/** @deprecated Use createMessagesStyles instead */
export const Messages = 'legacy-messages-style';

export const chatContainerStyles = {
  container: Container,
  contacts: Contacts,
  messages: Messages,
};

export default chatContainerStyles;
