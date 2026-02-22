/**
 * CreatePostForm Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for CreatePostForm component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates create post form container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostFormContainerStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  position: relative;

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

  .text-input {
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
      min-height: 120px;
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

  .image-preview {
    margin-bottom: ${theme.spacing.md};
    text-align: center;
    border-radius: ${theme.radius.md};
    overflow: hidden;
    background-color: ${theme.colors.background.secondary};
    max-height: 50vh;
  }

  .typography-center {
    align-self: center;
  }

  .cursor-pointer {
    cursor: pointer;
  }

  .poll-form {
    margin-bottom: ${theme.spacing.md};
    padding: ${theme.spacing.sm};
    background-color: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.sm};
    border: ${theme.border.xs} solid ${theme.colors.border.light};

    h5 {
      margin: 0 0 ${theme.spacing.sm} 0;
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
    }

    input {
      width: 100%;
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      border: ${theme.border.xs} solid ${theme.colors.border.light};
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.primary};
      background-color: ${theme.colors.background.primary};
      margin-bottom: ${theme.spacing.xs};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

      &:focus {
        outline: none;
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 1px ${theme.colors.brand[200]};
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
    flex-direction: column;
    gap: ${theme.spacing.md};

    .submit-button {
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
      background-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      border: none;
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.semibold};
      cursor: pointer;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      align-self: flex-end;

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

    .form-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${theme.spacing.sm};
      flex-wrap: wrap;

      select {
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        border: ${theme.border.xs} solid ${theme.colors.border.light};
        border-radius: ${theme.radius.sm};
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.primary};
        background-color: ${theme.colors.background.primary};
        cursor: pointer;
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

        &:focus {
          outline: none;
          border-color: ${theme.colors.brand[500]};
          box-shadow: 0 0 0 1px ${theme.colors.brand[200]};
        }

        &:disabled {
          background-color: ${theme.colors.background.secondary};
          color: ${theme.colors.text.tertiary};
          cursor: not-allowed;
        }
      }

      svg {
        font-size: ${theme.typography.fontSize.lg};
        color: ${theme.colors.text.secondary};
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

        &:hover {
          color: ${theme.colors.brand[500]};
        }

        &:disabled {
          color: ${theme.colors.text.tertiary};
          cursor: not-allowed;
        }
      }
    }
  }

  @media (max-width: 768px) {
    max-width: 100%;
    margin: 0 ${theme.spacing.sm};

    .form-controls {
      .form-actions {
        flex-direction: column;
        align-items: stretch;
        gap: ${theme.spacing.sm};

        select {
          width: 100%;
        }
      }
    }
  }
`;

/**
 * @deprecated Use createPostFormContainerStyles instead
 */
export const createPostFormContainerStyles_legacy = createPostFormContainerStyles;
