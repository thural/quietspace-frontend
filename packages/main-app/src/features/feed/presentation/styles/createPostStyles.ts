/**
 * Create Post Component Styles - Enterprise Emotion CSS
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
 * Creates button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant ('primary' | 'secondary' | 'danger')
 * @returns {string} CSS string for button styling
 */
export const createButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' | 'danger' = 'primary'): string => css`
  display: block;
  padding: 0 ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  margin-top: ${theme.spacing.md};
  margin-left: auto;
  border-radius: ${theme.radius.xl};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  border: none;
  outline: none;
  
  /* Variant styles */
  ${variant === 'secondary' ? css`
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.primary};
    }
    
    &:focus {
      outline: ${theme.border.sm} solid ${theme.colors.border.medium};
      outline-offset: 2px;
    }
  ` : variant === 'danger' ? css`
    background-color: #dc2626;
    color: ${theme.colors.text.inverse};
    
    &:hover {
      background-color: #dc2626;
      opacity: 0.8;
      color: ${theme.colors.text.inverse};
    }
    
    &:focus {
      outline: ${theme.border.sm} solid #dc2626;
      outline-offset: 2px;
    }
  ` : css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    
    &:hover {
      background-color: ${theme.colors.brand[600]};
      color: ${theme.colors.text.inverse};
    }
    
    &:focus {
      outline: ${theme.border.sm} solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
  `}
`;

/**
 * Creates control area styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for control area styling
 */
export const createControlAreaStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};

  svg {
    font-size: ${theme.typography.fontSize.xl};
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * Creates access controls styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for access controls styling
 */
export const createAccessControlsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Creates poll toggle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll toggle styling
 */
export const createPollToggleStyles = (theme: ThemeTokens): string => css`
  cursor: pointer;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};

  &:hover {
    background-color: ${theme.colors.background.tertiary};
    border-color: ${theme.colors.border.medium};
  }

  &:active {
    transform: scale(0.95);
  }
`;

/**
 * Creates form container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form container styling
 */
export const createFormContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-flow: column nowrap;
  gap: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates create post header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for create post header styling
 */
export const createCreatePostHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};
  padding-bottom: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates create post title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for create post title styling
 */
export const createCreatePostTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin: 0;
`;

/**
 * Creates character count styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOverLimit - Whether character count is over limit
 * @returns {string} CSS string for character count styling
 */
export const createCharacterCountStyles = (theme: ThemeTokens, isOverLimit: boolean = false): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${isOverLimit ? '#dc2626' : theme.colors.text.secondary};
  font-weight: ${theme.typography.fontWeight.medium};
  
  ${isOverLimit && css`
    font-weight: ${theme.typography.fontWeight.semibold};
  `}
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createButtonStyles instead */
export const Button = 'legacy-button-style';

/** @deprecated Use createControlAreaStyles instead */
export const ControlArea = 'legacy-control-area-style';

/** @deprecated Use createAccessControlsStyles instead */
export const AccessControls = 'legacy-access-controls-style';

/** @deprecated Use createPollToggleStyles instead */
export const PollToggle = 'legacy-poll-toggle-style';

/** @deprecated Use createFormContainerStyles instead */
export const FormContainer = 'legacy-form-container-style';

/** @deprecated Use createCreatePostHeaderStyles instead */
export const CreatePostHeader = 'legacy-create-post-header-style';

/** @deprecated Use createCreatePostTitleStyles instead */
export const CreatePostTitle = 'legacy-create-post-title-style';

/** @deprecated Use createCharacterCountStyles instead */
export const CharacterCount = 'legacy-character-count-style';

export const CreatePostStyles = {
  button: Button,
  controlArea: ControlArea,
  accessControls: AccessControls,
  pollToggle: PollToggle,
  form: FormContainer,
  header: CreatePostHeader,
  title: CreatePostTitle,
  characterCount: CharacterCount,
};

export default CreatePostStyles;
