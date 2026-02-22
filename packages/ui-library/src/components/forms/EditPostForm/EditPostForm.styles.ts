/**
 * EditPostForm Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for EditPostForm component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates edit post form container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createEditPostFormContainerStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  position: relative;

  .loading-spinner {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${theme.spacing.xl};
    font-size: ${theme.typography.fontSize.lg};
    color: ${theme.colors.text.secondary};
  }

  .error-message {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${theme.spacing.xl};
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.semantic.error};
    background-color: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.md};
    border: ${theme.border.sm} solid ${theme.colors.semantic.error};
  }

  .title-input {
    margin-bottom: ${theme.spacing.md};

    input {
      width: 100%;
      padding: ${theme.spacing.sm};
      border: ${theme.border.sm} solid ${theme.colors.border.light};
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      background-color: ${theme.colors.background.primary};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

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

  .typography-center {
    align-self: center;
  }

  .content-input {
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
      min-height: 3rem;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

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

  .form-controls {
    display: flex;
    gap: ${theme.spacing.sm};
    justify-content: flex-end;
    padding-top: ${theme.spacing.sm};
    border-top: ${theme.border.xs} solid ${theme.colors.border.light};

    .cancel-button, .submit-button {
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
      border: none;
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.medium};
      cursor: pointer;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

      &:active {
        transform: translateY(1px);
      }

      &:disabled {
        cursor: not-allowed;
        transform: none;
      }
    }

    .cancel-button {
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: ${theme.border.xs} solid ${theme.colors.border.light};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.tertiary};
      }
    }

    .submit-button {
      background-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.brand[600]};
      }

      &:disabled {
        background-color: ${theme.colors.border.medium};
        color: ${theme.colors.text.tertiary};
      }
    }
  }

  @media (max-width: 768px) {
    max-width: 100%;
    margin: 0 ${theme.spacing.sm};

    .form-controls {
      flex-direction: column;
      gap: ${theme.spacing.xs};

      .cancel-button, .submit-button {
        width: 100%;
      }
    }
  }
`;

/**
 * @deprecated Use createEditPostFormContainerStyles instead
 */
export const EditPostFormContainer = createEditPostFormContainerStyles;
