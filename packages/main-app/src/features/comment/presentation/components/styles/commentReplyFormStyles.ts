/**
 * Comment Reply Form Styles - Enterprise Emotion CSS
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
 * Creates reply wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for reply wrapper styling
 */
export const createReplyWrapperStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-flow: row nowrap;
  gap: ${theme.spacing.xs};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Creates reply input wrapper styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for reply input wrapper styling
 */
export const createReplyInputWrapperStyles = (theme: ThemeTokens): string => css`
  position: relative;
  width: 16rem;
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    width: 100%;
  }
`;

/**
 * Creates reply input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for reply input styling
 */
export const createReplyInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  color: ${theme.colors.text.primary};
  background: transparent;
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Creates reply button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for reply button styling
 */
export const createReplyButtonStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.inverse};
  background: ${theme.colors.brand[500]};
  border: none;
  border-radius: ${theme.radius.md};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.brand[600]};
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  &:disabled {
    background: ${theme.colors.border.medium};
    color: ${theme.colors.text.tertiary};
    cursor: not-allowed;
    transform: none;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createReplyWrapperStyles instead */
export const ReplyWrapper = 'legacy-reply-wrapper-style';

/** @deprecated Use createReplyInputWrapperStyles instead */
export const ReplyInputWrapper = 'legacy-reply-input-wrapper-style';

/** @deprecated Use createReplyInputStyles instead */
export const ReplyInput = 'legacy-reply-input-style';

/** @deprecated Use createReplyButtonStyles instead */
export const ReplyButton = 'legacy-reply-button-style';