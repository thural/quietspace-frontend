/**
 * FormControls Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for FormControls component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates form controls container styles
 */
export const createFormControlsStyles = (theme: ThemeTokens) => css`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};

  &.horizontal {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing.lg};
  }

  .controls-children {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }

  .controls-buttons {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};

    &.vertical {
      flex-direction: column;
      width: 100%;
    }
  }

  .control-button {
    padding: ${theme.spacing.sm} ${theme.spacing.lg};
    border: 1px solid transparent;
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    white-space: nowrap;

    &:focus {
      outline: none;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }

    &.button-primary {
      background-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      border-color: ${theme.colors.brand[500]};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.brand[600]};
        border-color: ${theme.colors.brand[600]};
        transform: translateY(-1px);
      }

      &:focus {
        box-shadow: 0 0 0 2px ${theme.colors.brand[100]}40;
      }

      &:active:not(:disabled) {
        transform: translateY(0);
      }
    }

    &.button-secondary {
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border-color: ${theme.colors.border.medium};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.dark};
      }

      &:focus {
        box-shadow: 0 0 0 2px ${theme.colors.border.medium}40;
      }
    }

    &.button-danger {
      background-color: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      border-color: ${theme.colors.semantic.error};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.brand[600]};
        border-color: ${theme.colors.brand[600]};
        transform: translateY(-1px);
      }

      &:focus {
        box-shadow: 0 0 0 2px ${theme.colors.semantic.error}40;
      }
    }

    &.button-default {
      background-color: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      border-color: ${theme.colors.border.medium};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.secondary};
        border-color: ${theme.colors.border.dark};
      }

      &:focus {
        box-shadow: 0 0 0 2px ${theme.colors.border.medium}40;
      }
    }

    &.cancel {
      min-width: auto;
      padding: ${theme.spacing.xs} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
    }

    &.submit {
      min-width: 120px;
    }
  }

  .button-content {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};

    .loading-spinner {
      display: flex;
      align-items: center;
      justify-content: center;

      .spinner {
        width: 16px;
        height: 16px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
    }
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @media (max-width: 768px) {
    gap: ${theme.spacing.sm};

    &.horizontal {
      flex-direction: column;
      align-items: stretch;
      gap: ${theme.spacing.md};
    }

    .controls-children {
      gap: ${theme.spacing.xs};
    }

    .controls-buttons {
      gap: ${theme.spacing.xs};

      &.vertical {
        gap: ${theme.spacing.sm};
      }
    }

    .control-button {
      padding: ${theme.spacing.xs} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      min-height: 36px;

      &.submit {
        min-width: 100px;
      }

      .button-content {
        .loading-spinner .spinner {
          width: 14px;
          height: 14px;
        }
      }
    }
  }
`;
