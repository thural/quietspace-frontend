/**
 * Message Input Component Styles - Enterprise Emotion CSS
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
 * Creates input section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for input section styling
 */
export const createInputSectionStyles = (): string => css`
  z-index: 1;
  margin-top: auto;
`;

/**
 * Creates message input textarea styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for message input styling
 */
export const createMessageInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  border: none;
  height: auto;
  resize: none;
  outline: none;
  padding: 10px;
  overflow: hidden;
  box-sizing: border-box;
  max-height: 200px;
  border-radius: ${theme.radius.sm};
  background-color: transparent;
  color: ${theme.colors.text.primary};
  font-family: inherit;
  font-size: ${theme.typography.fontSize.base};
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Creates input form styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for input form styling
 */
export const createInputFormStyles = (theme: ThemeTokens): string => css`
  gap: ${theme.spacing.md};
  color: ${theme.colors.text.primary};
  width: 100%;
  height: 100%;
  margin: auto;
  display: flex;
  flex-flow: row nowrap;
  box-sizing: border-box;
  align-items: center;
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  & button {
    color: ${theme.colors.text.inverse};
    width: fit-content;
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    display: flex;
    background-color: ${theme.colors.brand[600]};
    border: ${theme.border.sm} solid ${theme.colors.brand[600]};
    border-radius: ${theme.radius.sm};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background-color: ${theme.colors.brand[700]};
      border-color: ${theme.colors.brand[700]};
    }
    
    &:active {
      transform: translateY(1px);
    }
  }

  & .input {
    display: flex;
    flex-flow: column nowrap;
    gap: ${theme.spacing.xs};
  }

  & input {
    box-sizing: border-box;
    width: 100%;
    padding: 10px;
    height: 1.8rem;
    background-color: ${theme.colors.background.secondary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.lg};
    color: ${theme.colors.text.primary};
    font-family: inherit;
    font-size: ${theme.typography.fontSize.sm};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

    &:focus {
      outline: none;
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
    }
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createInputSectionStyles instead */
export const InputSection = 'legacy-input-section-style';

/** @deprecated Use createMessageInputStyles instead */
export const MessageInput = 'legacy-message-input-style';

/** @deprecated Use createInputFormStyles instead */
export const InputForm = 'legacy-input-form-style';

export const messageInputStyles = {
  inputSection: InputSection,
  messageInput: MessageInput,
  inputForm: InputForm,
};

export default messageInputStyles;
