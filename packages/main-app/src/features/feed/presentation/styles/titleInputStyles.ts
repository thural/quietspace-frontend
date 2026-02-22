/**
 * Title Input Component Styles - Enterprise Emotion CSS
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
 * Creates title input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Input variant ('h1' | 'h2' | 'h3')
 * @returns {string} CSS string for title input styling
 */
export const createTitleInputStyles = (theme: ThemeTokens, variant: 'h1' | 'h2' | 'h3' = 'h1'): string => css`
  width: 100%;
  border: none;
  height: ${theme.spacing.lg};
  box-sizing: border-box;
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing.sm};
  background-color: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  font-size: ${variant === 'h1' ? theme.typography.fontSize['3xl'] : variant === 'h2' ? theme.typography.fontSize['2xl'] : theme.typography.fontSize.xl};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  line-height: ${theme.typography.lineHeight.normal};
  padding: 0 ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  transition: all 0.2s ease;
  
  &::placeholder {
    color: ${theme.colors.text.secondary};
    opacity: 0.7;
    font-weight: ${theme.typography.fontWeight.normal};
  }
  
  &:focus {
    outline: none;
    border: ${theme.border.sm} solid ${theme.colors.brand[500]};
    background-color: ${theme.colors.background.secondary};
    box-shadow: ${theme.shadows.sm};
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: ${theme.colors.background.primary};
    color: ${theme.colors.text.secondary};
  }
  
  &:invalid {
    border-color: #dc2626;
    background-color: #dc262610;
  }
`;

/**
 * Creates title input container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title input container styling
 */
export const createTitleInputContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  
  .input-label {
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.normal};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.xs};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
  }
  
  .required-indicator {
    color: #dc2626;
    font-weight: ${theme.typography.fontWeight.bold};
  }
  
  .character-count {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    text-align: right;
    margin-top: ${theme.spacing.xs};
    align-self: flex-end;
  }
  
  .helper-text {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    margin-top: ${theme.spacing.xs};
  }
  
  .error-message {
    font-size: ${theme.typography.fontSize.sm};
    color: #dc2626;
    margin-top: ${theme.spacing.xs};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Creates title input wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasError - Whether has error
 * @returns {string} CSS string for title input wrapper styling
 */
export const createTitleInputWrapperStyles = (theme: ThemeTokens, hasError: boolean = false): string => css`
  position: relative;
  width: 100%;
  
  ${createTitleInputStyles(theme)} {
    border: ${theme.border.sm} solid ${hasError ? '#dc2626' : 'transparent'};
  }
  
  &:focus {
    ${createTitleInputStyles(theme)} {
      border-color: ${hasError ? '#dc2626' : theme.colors.brand[500]};
    }
    &:focus {
      outline: 2px solid ${(props: any) => props.theme.colors.brand[500]};
      outline-offset: 2px;
    }
  }
`;

export const TitleInputPreview = styled.div<{ theme: EnhancedTheme }>`
  margin-top: ${(props: any) => props.theme.spacing.md};
  padding: ${(props: any) => props.theme.spacing.md};
  background-color: ${(props: any) => props.theme.colors.background.secondary};
  border-radius: ${(props: any) => props.theme.radius.md};
  border: 1px solid ${(props: any) => props.theme.colors.border.light};
  
  .preview-title {
    font-size: ${(props: any) => props.theme.typography.fontSize.base};
    font-weight: ${(props: any) => props.theme.typography.fontWeight.bold};
    color: ${(props: any) => props.theme.colors.text.primary};
    margin-bottom: ${(props: any) => props.theme.spacing.sm};
  }

  .preview-content {
    font-size: ${(props: any) => props.theme.typography.fontSize.base};
    color: ${(props: any) => props.theme.colors.text.secondary};
    line-height: ${(props: any) => props.theme.typography.lineHeight.normal};
  }
`;

// Modern export for backward compatibility
export const TitleInputStyles = {
  titleInput: TitleInput,
  container: TitleInputContainer,
  wrapper: TitleInputWrapper,
  preview: TitleInputPreview,
};

export default TitleInputStyles;
