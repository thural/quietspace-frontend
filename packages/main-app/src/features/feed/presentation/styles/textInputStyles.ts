/**
 * Text Input Component Styles - Enterprise Emotion CSS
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
 * Creates textarea styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} minHeight - Minimum height
 * @param {boolean} hasError - Whether has error
 * @param {boolean} disabled - Whether disabled
 * @returns {string} CSS string for textarea styling
 */
export const createTextareaStyles = (theme: ThemeTokens, minHeight: string = '18vh', hasError: boolean = false, disabled: boolean = false): string => css`
  width: 100%;
  outline: none;
  box-sizing: border-box;
  border: ${theme.border.sm} solid ${hasError ? '#dc2626' : theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.sm};
  background-color: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.base};
  resize: vertical;
  min-height: ${minHeight};
  transition: all 0.2s ease;
  
  &::placeholder {
    color: ${theme.colors.text.secondary};
    opacity: 0.7;
  }
  
  &:focus {
    outline: ${theme.border.sm} solid ${hasError ? '#dc2626' : theme.colors.brand[500]};
    outline-offset: 2px;
    background-color: ${hasError ? theme.colors.background.secondary : theme.colors.background.primary};
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: ${theme.colors.background.primary};
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * Creates text input container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for text input container styling
 */
export const createTextInputContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates text input label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for text input label styling
 */
export const createTextInputLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
  font-weight: ${theme.typography.fontWeight.normal};
`;

/**
 * Creates text input wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasError - Whether has error
 * @returns {string} CSS string for text input wrapper styling
 */
export const createTextInputWrapperStyles = (theme: ThemeTokens, hasError: boolean = false): string => css`
  position: relative;
  width: 100%;
  
  textarea {
    border: ${theme.border.sm} solid ${hasError ? '#dc2626' : theme.colors.border.light};
  }
  
  .character-count {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    text-align: right;
    margin-top: ${theme.spacing.xs};
  }
  
  .error-message {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.semantic.error};
    margin-top: ${theme.spacing.xs};
  }
  
  .icon-wrapper {
    position: absolute;
    top: ${theme.spacing.sm};
    right: ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .clear-button {
    position: absolute;
    top: ${theme.spacing.sm};
    right: ${theme.spacing.sm};
    background: none;
    border: none;
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;
    
    &:focus {
      outline: ${theme.border.sm} solid ${hasError ? '#dc2626' : theme.colors.brand[500]};
      outline-offset: 2px;
      background-color: ${hasError ? theme.colors.background.secondary : theme.colors.background.primary};
    }
  }
`;

/**
 * Creates character count styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for character count styling
 */
export const createCharacterCountStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  text-align: right;
  margin-top: ${theme.spacing.xs};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createTextareaStyles instead */
export const Textarea = 'legacy-textarea-style';

/** @deprecated Use createTextInputContainerStyles instead */
export const TextInputContainer = 'legacy-text-input-container-style';

/** @deprecated Use createTextInputLabelStyles instead */
export const TextInputLabel = 'legacy-text-input-label-style';

/** @deprecated Use createTextInputWrapperStyles instead */
export const TextInputWrapper = 'legacy-text-input-wrapper-style';

/** @deprecated Use createCharacterCountStyles instead */
export const CharacterCount = 'legacy-character-count-style';

export const TextInputStyles = {
  textarea: Textarea,
  container: TextInputContainer,
  label: TextInputLabel,
  wrapper: TextInputWrapper,
  characterCount: CharacterCount,
};

export default TextInputStyles;
