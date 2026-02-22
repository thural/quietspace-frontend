/**
 * CreateRepostForm Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for CreateRepostForm component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates create repost form container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createRepostFormContainerStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  position: relative;

  .repost-input {
    display: flex;
    margin-bottom: ${theme.spacing.md};

    textarea {
      width: 100%;
      padding: ${theme.spacing.sm};
      border: ${theme.border.sm} solid ${theme.colors.border.light};
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.base};
      font-family: inherit;
      color: ${theme.colors.text.primary};
      background-color: ${theme.colors.background.primary};
      resize: vertical;
      transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};

      &::placeholder {
        color: ${theme.colors.text.tertiary};
      }

      &:focus {
        outline: none;
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
      }

      &:disabled {
        background-color: ${theme.colors.background.secondary};
        color: ${theme.colors.text.tertiary};
        cursor: not-allowed;
      }
    }
  }

  .original-post-preview {
    margin-bottom: ${theme.spacing.md};
    padding: ${theme.spacing.sm};
    background-color: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.sm};
    border: ${theme.border.xs} solid ${theme.colors.border.light};
    opacity: 0.8;

    .post-card {
      background-color: ${theme.colors.background.primary};
      border: ${theme.border.xs} solid ${theme.colors.border.light};
      opacity: 0.8;
    }
  }

  .form-controls {
    display: flex;
    justify-content: flex-end;
    padding-top: ${theme.spacing.sm};
    border-top: ${theme.border.xs} solid ${theme.colors.border.light};

    .submit-button {
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
      background-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      border: none;
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.semibold};
      cursor: pointer;
      transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.brand[600]};
        transform: translateY(-1px);
      }

      &:active:not(:disabled) {
        transform: translateY(1px);
      }

      &:disabled {
        background-color: ${theme.colors.border.medium};
        color: ${theme.colors.text.tertiary};
        cursor: not-allowed;
        transform: none;
      }
    }
  }

  @media (max-width: 768px) {
    max-width: 100%;
    margin: 0 ${theme.spacing.sm};

    .original-post-preview {
      padding: ${theme.spacing.xs};
    }

    .form-controls {
      .submit-button {
        width: 100%;
      }
    }
  }
`;

/**
 * Creates textarea styles with dynamic minHeight using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} minHeight - Minimum height for textarea
 * @returns {string} CSS string for styling
 */
export const createRepostTextareaStyles = (theme: ThemeTokens, minHeight?: string | number): string => css`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  font-family: inherit;
  color: ${theme.colors.text.primary};
  background-color: ${theme.colors.background.primary};
  resize: vertical;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  min-height: ${minHeight || '80px'};

  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }

  &:disabled {
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.tertiary};
    cursor: not-allowed;
  }
`;

/**
 * @deprecated Use createRepostTextareaStyles instead
 */
export const createRepostFormContainer_legacy = createRepostFormContainerStyles;
