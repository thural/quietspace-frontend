/**
 * ToggleFormSection Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for ToggleFormSection component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

export const ToggleFormSectionContainer = styled.div<{ theme?: ThemeTokens }>`
  width: 100%;
  padding: ${(props) => (props.theme || THEME_DEFAULTS).spacing.md};
  background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.primary};
  border-radius: ${(props) => (props.theme || THEME_DEFAULTS).radius.md};
  border: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.border.medium};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .form-content {
    display: flex;
    align-items: center;
    gap: ${(props) => (props.theme || THEME_DEFAULTS).spacing.md};

    &.vertical {
      flex-direction: column;
      align-items: stretch;
      gap: ${(props) => (props.theme || THEME_DEFAULTS).spacing.sm};
    }

    &.stacked {
      flex-direction: column;
      align-items: center;
      gap: ${(props) => (props.theme || THEME_DEFAULTS).spacing.lg};
    }
  }

  .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};
    flex-shrink: 0;
  }

  .user-avatar-placeholder {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[100]};
    color: ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[900]};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.base};
    font-weight: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontWeight.semibold};
    border: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};
    flex-shrink: 0;
  }

  .form-input {
    flex: 1;
    padding: ${(props) => `${(props.theme || THEME_DEFAULTS).spacing.sm} ${(props.theme || THEME_DEFAULTS).spacing.md}`};
    border: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};
    border-radius: ${(props) => (props.theme || THEME_DEFAULTS).radius.md};
    background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.secondary};
    color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.primary};
    font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.base};
    transition: all 0.2s ease;

    &:focus {
      outline: none;
      border-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[500]};
      box-shadow: 0 0 0 2px ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[100]}40;
    }

    &:disabled {
      background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.tertiary};
      cursor: not-allowed;
      opacity: 0.6;
    }

    &::placeholder {
      color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.secondary};
    }
  }

  .form-button {
    padding: ${(props) => `${(props.theme || THEME_DEFAULTS).spacing.sm} ${(props.theme || THEME_DEFAULTS).spacing.lg}`};
    border: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[500]};
    border-radius: ${(props) => (props.theme || THEME_DEFAULTS).radius.md};
    background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[500]};
    color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.inverse};
    font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.base};
    font-weight: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;

    &:hover:not(:disabled) {
      background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[600]};
      border-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[600]};
      transform: translateY(-1px);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[100]}40;
    }

    &:disabled {
      background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.tertiary};
      border-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};
      color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.secondary};
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  &.vertical {
    .form-content {
      .form-input {
        width: 100%;
      }

      .form-button {
        width: 100%;
        justify-self: stretch;
      }
    }
  }

  &.stacked {
    .form-content {
      .form-input {
        width: 100%;
        max-width: 400px;
      }

      .form-button {
        width: auto;
        min-width: 120px;
      }
    }
  }

  @media (max-width: 768px) {
    padding: ${(props) => (props.theme || THEME_DEFAULTS).spacing.sm};

    .form-content {
      gap: ${(props) => (props.theme || THEME_DEFAULTS).spacing.sm};

      &.vertical {
        gap: ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs};
      }

      &.stacked {
        gap: ${(props) => (props.theme || THEME_DEFAULTS).spacing.md};
      }
    }

    .user-avatar,
    .user-avatar-placeholder {
      width: 32px;
      height: 32px;
      font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.sm};
    }

    .form-input {
      padding: ${(props) => `${(props.theme || THEME_DEFAULTS).spacing.xs} ${(props.theme || THEME_DEFAULTS).spacing.sm}`};
      font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.sm};
    }

    .form-button {
      padding: ${(props) => `${(props.theme || THEME_DEFAULTS).spacing.xs} ${(props.theme || THEME_DEFAULTS).spacing.md}`};
      font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.sm};
    }
  }
`;
