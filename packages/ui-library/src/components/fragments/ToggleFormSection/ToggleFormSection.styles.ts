/**
 * ToggleFormSection Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for ToggleFormSection component following
 * enterprise patterns with responsive design and accessibility.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates toggle form section container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createToggleFormSectionStyles = (theme: ThemeTokens): string => {
  return css`
    width: 100%;
    padding: ${theme.spacing.md};
    background-color: ${theme.colors.background.primary};
    border-radius: ${theme.radius.md};
    border: 1px solid ${theme.colors.border.light};
    transition: all 0.2s ease;

    &:hover {
      border-color: ${theme.colors.border.medium};
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .form-content {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.md};

      &.vertical {
        flex-direction: column;
        align-items: flex-start;
        gap: ${theme.spacing.sm};
      }
    }

    .form-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: ${theme.spacing.sm};

      .title {
        font-size: ${theme.typography.fontSize.lg};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
      }

      .toggle-button {
        background: none;
        border: none;
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        border-radius: ${theme.radius.sm};
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
        color: ${theme.colors.text.secondary};
        font-size: ${theme.typography.fontSize.sm};
        transition: all 0.2s ease;

        &:hover {
          background-color: ${theme.colors.background.secondary};
          color: ${theme.colors.text.primary};
        }

        &:active {
          transform: scale(0.95);
        }

        .icon {
          transition: transform 0.2s ease;

          &.expanded {
            transform: rotate(180deg);
          }
        }
      }
    }

    .form-body {
      margin-bottom: ${theme.spacing.md};

      &.collapsed {
        display: none;
      }
    }

    @media (max-width: 768px) {
      padding: ${theme.spacing.sm};

      .form-content {
        gap: ${theme.spacing.sm};

        &.vertical {
          gap: ${theme.spacing.xs};
        }
      }

      .form-header {
        flex-direction: column;
        align-items: flex-start;
        gap: ${theme.spacing.sm};

        .toggle-button {
          align-self: flex-end;
        }
      }
    }
  `;
};
