/**
 * FormControls Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for FormControls component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { ThemeTokens } from '@quiet-space/core-theming';

export const FormControlsContainer = styled.div<{ theme: ThemeTokens }>`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${(props) => props.theme.spacing.md};

  &.horizontal {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${(props) => props.theme.spacing.lg};
  }

  .controls-children {
    display: flex;
    align-items: center;
    gap: ${(props) => props.theme.spacing.sm};
  }

  .controls-buttons {
    display: flex;
    align-items: center;
    gap: ${(props) => props.theme.spacing.sm};

    &.vertical {
      flex-direction: column;
      width: 100%;
    }
  }

  .control-button {
    padding: ${(props) => `${props.theme.spacing.sm} ${props.theme.spacing.lg}`};
    border: 1px solid transparent;
    border-radius: ${(props) => props.theme.radius.md};
    font-size: ${(props) => props.theme.typography.fontSize.base};
    font-weight: ${(props) => props.theme.typography.fontWeight.medium};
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
      background-color: ${(props) => props.theme.colors.brand[500]};
      color: ${(props) => props.theme.colors.text.inverse};
      border-color: ${(props) => props.theme.colors.brand[500]};

      &:hover:not(:disabled) {
        background-color: ${(props) => props.theme.colors.brand[600]};
        border-color: ${(props) => props.theme.colors.brand[600]};
        transform: translateY(-1px);
      }

      &:focus {
        box-shadow: 0 0 0 2px ${(props) => props.theme.colors.brand[100]}40;
      }

      &:active:not(:disabled) {
        transform: translateY(0);
      }
    }

    &.button-secondary {
      background-color: ${(props) => props.theme.colors.background.secondary};
      color: ${(props) => props.theme.colors.text.primary};
      border-color: ${(props) => props.theme.colors.border.medium};

      &:hover:not(:disabled) {
        background-color: ${(props) => props.theme.colors.background.tertiary};
        border-color: ${(props) => props.theme.colors.border.dark};
      }

      &:focus {
        box-shadow: 0 0 0 2px ${(props) => props.theme.colors.border.medium}40;
      }
    }

    &.button-danger {
      background-color: ${(props) => props.theme.colors.semantic.error};
      color: ${(props) => props.theme.colors.text.inverse};
      border-color: ${(props) => props.theme.colors.semantic.error};

      &:hover:not(:disabled) {
        background-color: ${(props) => props.theme.colors.semantic.error};
        border-color: ${(props) => props.theme.colors.semantic.error};
        transform: translateY(-1px);
      }

      &:focus {
        box-shadow: 0 0 0 2px ${(props) => props.theme.colors.semantic.error}40;
      }
    }

    &.button-default {
      background-color: ${(props) => props.theme.colors.background.primary};
      color: ${(props) => props.theme.colors.text.primary};
      border-color: ${(props) => props.theme.colors.border.medium};

      &:hover:not(:disabled) {
        background-color: ${(props) => props.theme.colors.background.secondary};
        border-color: ${(props) => props.theme.colors.border.dark};
      }

      &:focus {
        box-shadow: 0 0 0 2px ${(props) => props.theme.colors.border.medium}40;
      }
    }

    &.cancel {
      min-width: auto;
      padding: ${(props) => `${props.theme.spacing.xs} ${props.theme.spacing.md}`};
      font-size: ${(props) => props.theme.typography.fontSize.sm};
    }

    &.submit {
      min-width: 120px;
    }
  }

  .button-content {
    display: flex;
    align-items: center;
    gap: ${(props) => props.theme.spacing.xs};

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
    gap: ${(props) => props.theme.spacing.sm};

    &.horizontal {
      flex-direction: column;
      align-items: stretch;
      gap: ${(props) => props.theme.spacing.md};
    }

    .controls-children {
      gap: ${(props) => props.theme.spacing.xs};
    }

    .controls-buttons {
      gap: ${(props) => props.theme.spacing.xs};

      &.vertical {
        gap: ${(props) => props.theme.spacing.sm};
      }
    }

    .control-button {
      padding: ${(props) => `${props.theme.spacing.xs} ${props.theme.spacing.md}`};
      font-size: ${(props) => props.theme.typography.fontSize.sm};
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
