/**
 * Poll Form Component Styles - Enterprise Emotion CSS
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
 * Creates poll form styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isVisible - Whether form is visible
 * @returns {string} CSS string for poll form styling
 */
export const createPollFormStyles = (theme: ThemeTokens, isVisible: boolean = true): string => css`
  display: ${isVisible ? 'flex' : 'none'};
  flex-flow: column nowrap;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
  }
  
  input {
    width: 100%;
    height: 2.5rem;
    box-sizing: border-box;
    font-weight: ${theme.typography.fontWeight.bold};
    padding: 0 ${theme.spacing.sm};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    background-color: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    transition: all 0.2s ease;
    
    &::placeholder {
      color: ${theme.colors.text.secondary};
      opacity: 0.7;
    }
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 2px ${theme.colors.brand[500]}20;
      background-color: ${theme.colors.background.secondary};
    }
    
    &:hover {
      border-color: ${theme.colors.border.medium};
      background-color: ${theme.colors.background.primary};
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      background-color: ${theme.colors.background.secondary};
    }
    
    &:invalid {
      border-color: #dc2626;
      background-color: #dc262610;
    }
  }
  
  .close-poll {
    cursor: pointer;
    font-size: 0.9rem;
    margin-left: auto;
    color: ${theme.colors.text.secondary};
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    min-height: 24px;
    
    &:hover {
      background-color: ${theme.colors.background.secondary};
      color: #dc2626;
    }
    
    &:active {
      transform: scale(0.95);
    }
    
    svg {
      font-size: ${theme.typography.fontSize.base};
    }
  }
`;

/**
 * Creates poll form header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll form header styling
 */
export const createPollFormHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};
  
  h3 {
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
    margin: 0;
  }
`;

/**
 * Creates poll form body styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll form body styling
 */
export const createPollFormBodyStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

/**
 * Creates poll form footer styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll form footer styling
 */
export const createPollFormFooterStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing.sm};
  padding-top: ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.md};
  }
`;

/**
 * Creates poll option input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasError - Whether has error
 * @returns {string} CSS string for poll option input styling
 */
export const createPollOptionInputStyles = (theme: ThemeTokens, hasError: boolean = false): string => css`
  width: 100%;
  height: 2.5rem;
  box-sizing: border-box;
  font-weight: ${theme.typography.fontWeight.normal};
  padding: 0 ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${hasError ? '#dc2626' : theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.primary};
  transition: all 0.2s ease;
  
  &::placeholder {
    color: ${theme.colors.text.secondary};
    opacity: 0.7;
  }
  
  &:focus {
    outline: none;
    border-color: ${hasError ? '#dc2626' : theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${hasError ? '#dc2626' : theme.colors.brand[500]}20;
    background-color: ${theme.colors.background.secondary};
  }
  
  &:hover {
    border-color: ${hasError ? '#dc2626' : theme.colors.border.medium};
    background-color: ${theme.colors.background.primary};
  }
`;

/**
 * Creates poll option container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll option container styling
 */
export const createPollOptionContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  position: relative;
  
  .option-number {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.primary};
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.bold};
    flex-shrink: 0;
  }
  
  .remove-option {
    cursor: pointer;
    color: #dc2626;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;
    
    &:hover {
      background-color: #dc262610;
    }
    
    &:active {
      transform: scale(0.95);
    }
  }
`;

/**
 * Creates add option button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for add option button styling
 */
export const createAddOptionButtonStyles = (theme: ThemeTokens): string => css`
  background: none;
  border: ${theme.border.sm} dashed ${theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.sm};
  cursor: pointer;
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  
  &:hover {
    border-color: ${theme.colors.brand[500]};
    color: ${theme.colors.brand[500]};
    background-color: ${theme.colors.brand[500]}10;
  }
  
  &:active {
    transform: scale(0.98);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  svg {
    font-size: ${theme.typography.fontSize.base};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createPollFormStyles instead */
export const PollForm = 'legacy-poll-form-style';

/** @deprecated Use createPollFormHeaderStyles instead */
export const PollFormHeader = 'legacy-poll-form-header-style';

/** @deprecated Use createPollFormBodyStyles instead */
export const PollFormBody = 'legacy-poll-form-body-style';

/** @deprecated Use createPollFormFooterStyles instead */
export const PollFormFooter = 'legacy-poll-form-footer-style';

/** @deprecated Use createPollOptionInputStyles instead */
export const PollOptionInput = 'legacy-poll-option-input-style';

/** @deprecated Use createPollOptionContainerStyles instead */
export const PollOptionContainer = 'legacy-poll-option-container-style';

/** @deprecated Use createAddOptionButtonStyles instead */
export const AddOptionButton = 'legacy-add-option-button-style';

export const PollIFormStyles = {
  pollForm: PollForm,
  header: PollFormHeader,
  body: PollFormBody,
  footer: PollFormFooter,
  optionInput: PollOptionInput,
  optionContainer: PollOptionContainer,
  addOptionButton: AddOptionButton,
};

export default PollIFormStyles;
