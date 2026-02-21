/**
 * Comment Panel Component Styles - Enterprise Emotion CSS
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
 * Creates comment section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment section styling
 */
export const createCommentSectionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-flow: column nowrap;
  font-size: ${theme.typography.fontSize.base};
  margin-top: ${theme.spacing.sm};
  gap: ${theme.spacing.sm};

  /* React Input Emoji Styles */
  .react-input-emoji--container {
    font-size: ${theme.typography.fontSize.base};
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    padding: 0;
    margin: ${theme.spacing.sm};
    position: relative;
  }

  .react-input-emoji--button {
    display: flex;
    font: inherit;
    cursor: pointer;
    font-size: ${theme.typography.fontSize.base};
    margin-left: 0;
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    background-color: ${theme.colors.background.primary};
    padding: ${theme.spacing.xs};
    transition: all 0.2s ease;

    &:hover {
      background-color: ${theme.colors.background.secondary};
      border-color: ${theme.colors.border.medium};
    }

    &:active {
      transform: scale(0.95);
    }

    svg {
      color: ${theme.colors.text.secondary};
    }
  }

  .react-input-emoji--input {
    margin: 0;
    padding: 0;
    font-weight: ${theme.typography.fontWeight.light};
    max-height: 100px;
    min-height: 20px;
    outline: none;
    overflow-x: hidden;
    overflow-y: auto;
    position: relative;
    white-space: pre-wrap;
    word-wrap: break-word;
    z-index: 1;
    width: 100%;
    user-select: text;
    text-align: left;
    color: ${theme.colors.text.primary};
    background-color: transparent;
    border: none;
    resize: none;
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    line-height: ${theme.typography.lineHeight.normal};

    &::placeholder {
      color: ${theme.colors.text.secondary};
      opacity: 0.7;
    }

    &:focus {
      outline: ${theme.border.sm} solid ${theme.colors.brand[500]};
      outline-offset: 2px;
      border-radius: ${theme.radius.sm};
    }
  }

  .react-input-emoji--placeholder {
    left: 0;
    z-index: 1;
    color: ${theme.colors.text.secondary};
    opacity: 0.7;
    position: absolute;
    pointer-events: none;
    top: 0;
    padding: ${theme.spacing.xs};
  }
`;

/**
 * Creates comment input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment input styling
 */
export const createCommentInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  border: none;
  height: auto;
  resize: none;
  outline: none;
  padding: ${theme.spacing.sm};
  overflow: hidden;
  box-sizing: border-box;
  max-height: 200px;
  border-radius: ${theme.radius.sm};
  background-color: transparent;
  font-size: ${theme.typography.fontSize.base};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  color: ${theme.colors.text.primary};
  line-height: ${theme.typography.lineHeight.normal};
  transition: all 0.2s ease;

  &::placeholder {
    color: ${theme.colors.text.secondary};
    opacity: 0.7;
  }

  &:focus {
    outline: ${theme.border.sm} solid ${theme.colors.brand[500]};
    outline-offset: 2px;
    background-color: ${theme.colors.background.secondary};
  }

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates comment panel container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment panel container styling
 */
export const createCommentPanelContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates comment panel header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment panel header styling
 */
export const createCommentPanelHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};

  h3 {
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
    margin: 0;
  }
`;

/**
 * Creates comment panel actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment panel actions styling
 */
export const createCommentPanelActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  justify-content: flex-end;
  padding-top: ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.md};
  }
`;

/**
 * Creates emoji picker wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOpen - Whether emoji picker is open
 * @returns {string} CSS string for emoji picker wrapper styling
 */
export const createEmojiPickerWrapperStyles = (theme: ThemeTokens, isOpen: boolean = false): string => css`
  position: relative;
  display: flex;
  align-items: center;

  .emoji-picker-container {
    position: absolute;
    bottom: 100%;
    left: 0;
    background-color: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    box-shadow: ${theme.shadows.md};
    z-index: 1000;
    opacity: ${isOpen ? 1 : 0};
    visibility: ${isOpen ? 'visible' : 'hidden'};
    transform: ${isOpen ? 'translateY(0)' : 'translateY(10px)'};
    transition: all 0.3s ease;
    margin-bottom: ${theme.spacing.xs};
    max-height: 300px;
    overflow-y: auto;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createCommentSectionStyles instead */
export const CommentSection = 'legacy-comment-section-style';

/** @deprecated Use createCommentInputStyles instead */
export const CommentInput = 'legacy-comment-input-style';

/** @deprecated Use createCommentPanelContainerStyles instead */
export const CommentPanelContainer = 'legacy-comment-panel-container-style';

/** @deprecated Use createCommentPanelHeaderStyles instead */
export const CommentPanelHeader = 'legacy-comment-panel-header-style';

/** @deprecated Use createCommentPanelActionsStyles instead */
export const CommentPanelActions = 'legacy-comment-panel-actions-style';

/** @deprecated Use createEmojiPickerWrapperStyles instead */
export const EmojiPickerWrapper = 'legacy-emoji-picker-wrapper-style';

export const CommentPanelStyles = {
  commentSection: CommentSection,
  commentInput: CommentInput,
  container: CommentPanelContainer,
  header: CommentPanelHeader,
  actions: CommentPanelActions,
  emojiPicker: EmojiPickerWrapper,
};

export default CommentPanelStyles;