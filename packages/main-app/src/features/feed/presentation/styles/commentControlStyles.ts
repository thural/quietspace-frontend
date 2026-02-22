/**
 * Comment Control Component Styles - Enterprise Emotion CSS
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
 * Creates comment options styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment options styling
 */
export const createCommentOptionsStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  justify-content: flex-start;
  gap: ${theme.spacing.sm};
  color: ${theme.colors.text.primary};
  display: flex;
  flex-flow: row nowrap;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }

  & > * {
    cursor: pointer;
    transition: all 0.2s ease;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};

    &:hover {
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.brand[500]};
    }

    &:active {
      transform: scale(0.95);
    }
  }

  & p {
    margin: 0;
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    font-weight: ${theme.typography.fontWeight.normal};
  }

  svg {
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.secondary};
    transition: all 0.2s ease;
  }

  &:hover svg {
    color: ${theme.colors.brand[500]};
  }
`;

/**
 * Creates comment control item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Variant type ('default' | 'danger')
 * @returns {string} CSS string for comment control item styling
 */
export const createCommentControlItemStyles = (theme: ThemeTokens, variant: 'default' | 'danger' = 'default'): string => css`
  background: none;
  border: none;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.normal};
  color: ${variant === 'danger' ? '#dc2626' : theme.colors.text.secondary};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${variant === 'danger' ? 'rgba(220, 38, 38, 0.1)' : theme.colors.background.secondary};
    color: ${variant === 'danger' ? theme.colors.text.primary : theme.colors.brand[500]};
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    color: ${theme.colors.text.secondary};
  }

  svg {
    font-size: ${theme.typography.fontSize.base};
  }
`;

/**
 * Creates comment control separator styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment control separator styling
 */
export const createCommentControlSeparatorStyles = (theme: ThemeTokens): string => css`
  width: 1px;
  height: ${theme.spacing.lg};
  background-color: ${theme.colors.border.light};
  margin: 0 ${theme.spacing.xs};
`;

/**
 * Creates comment control group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for comment control group styling
 */
export const createCommentControlGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates comment control dropdown styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOpen - Whether dropdown is open
 * @returns {string} CSS string for comment control dropdown styling
 */
export const createCommentControlDropdownStyles = (theme: ThemeTokens, isOpen: boolean = false): string => css`
  position: relative;
  display: flex;
  align-items: center;

  .dropdown-menu {
    position: absolute;
    top: 100%;
    right: 0;
    background-color: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
    box-shadow: ${theme.shadows.md};
    z-index: 1000;
    min-width: ${theme.spacing.xl};
    opacity: ${isOpen ? 1 : 0};
    visibility: ${isOpen ? 'visible' : 'hidden'};
    transform: ${isOpen ? 'translateY(0)' : 'translateY(-10px)'};
    transition: all 0.3s ease;
    margin-top: ${theme.spacing.xs};

    .dropdown-item {
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};

      &:hover {
        background-color: ${theme.colors.background.secondary};
      }

      &:first-child {
        border-radius: ${theme.radius.md} ${theme.radius.md} 0 0;
      }

      &:last-child {
        border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
      }
    }
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createCommentOptionsStyles instead */
export const CommentOptions = 'legacy-comment-options-style';

/** @deprecated Use createCommentControlItemStyles instead */
export const CommentControlItem = 'legacy-comment-control-item-style';

/** @deprecated Use createCommentControlSeparatorStyles instead */
export const CommentControlSeparator = 'legacy-comment-control-separator-style';

/** @deprecated Use createCommentControlGroupStyles instead */
export const CommentControlGroup = 'legacy-comment-control-group-style';

/** @deprecated Use createCommentControlDropdownStyles instead */
export const CommentControlDropdown = 'legacy-comment-control-dropdown-style';

export const CommentControlStyles = {
  commentOptions: CommentOptions,
  controlItem: CommentControlItem,
  separator: CommentControlSeparator,
  controlGroup: CommentControlGroup,
  dropdown: CommentControlDropdown,
};

export default CommentControlStyles;