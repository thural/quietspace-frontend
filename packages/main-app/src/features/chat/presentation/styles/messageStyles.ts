/**
 * Message Component Styles - Enterprise Emotion CSS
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
 * Creates message container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for message container styling
 */
export const createMessageStyles = (theme: ThemeTokens): string => css`
  max-width: 200px;
  position: relative;
  display: flex;
  cursor: pointer;
  flex-flow: column nowrap;
  justify-items: center;
  box-shadow: 0px 0px 16px -16px rgba(0, 0, 0, 0.1);
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  padding: ${theme.spacing.md} ${theme.spacing.md} ${theme.spacing.md} calc(${theme.spacing.md} * 0.8);
  margin: calc(${theme.spacing.md} * 0.3) 0;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: 0px 4px 20px -16px rgba(0, 0, 0, 0.2);
    transform: translateY(-1px);
  }
  
  & .buttons {
    display: flex;
    margin-left: auto;
    align-items: center;
    flex-flow: row nowrap;
    gap: ${theme.spacing.xs};
  }
  
  & button {
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.background.secondary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
    padding: ${theme.spacing.xs} ${theme.spacing.md};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
      border-color: ${theme.colors.brand[400]};
    }
  }
`;

/**
 * Creates delete button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for delete button styling
 */
export const createDeleteStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  right: 2.5rem;
  cursor: pointer;
  position: absolute;
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.light};
  margin-bottom: calc(${theme.spacing.md} * 0.2);
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    color: #dc2626;
  }
`;

/**
 * Creates message text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for message text styling
 */
export const createTextStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  padding: 0;
  font-size: 0.9rem;
  font-weight: ${theme.typography.fontWeight.normal};
  line-height: ${theme.typography.lineHeight.normal};
  color: ${theme.colors.text.primary};
  
  & p {
    margin: 0;
    padding: 0;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createMessageStyles instead */
export const Message = 'legacy-message-style';

/** @deprecated Use createDeleteStyles instead */
export const Delete = 'legacy-delete-style';

/** @deprecated Use createTextStyles instead */
export const Text = 'legacy-text-style';

export const messageStyles = {
  message: Message,
  delete: Delete,
  text: Text,
};
export default messageStyles;
