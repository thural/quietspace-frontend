/**
 * ToggleFormSection Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for ToggleFormSection component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/react';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Creates toggle form section container styles
 */
export const createToggleFormSectionStyles = (theme?: ThemeTokens) => {
  const currentTheme = theme || THEME_DEFAULTS;
  
  return css`
    width: 100%;
    padding: ${currentTheme.spacing.md};
    background-color: ${currentTheme.colors.background.primary};
    border-radius: ${currentTheme.radius.md};
    border: 1px solid ${currentTheme.colors.border.light};
    transition: all 0.2s ease;

    &:hover {
      border-color: ${currentTheme.colors.border.medium};
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .form-content {
      display: flex;
      align-items: center;
      gap: ${currentTheme.spacing.md};

      &.vertical {
        flex-direction: column;
        align-items: flex-start;
        gap: ${currentTheme.spacing.sm};
      }
    }

    .form-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: ${currentTheme.spacing.sm};

      .title {
        font-size: ${currentTheme.typography.fontSize.lg};
        font-weight: ${currentTheme.typography.fontWeight.semibold};
        color: ${currentTheme.colors.text.primary};
      }

      .toggle-button {
        background: none;
        border: none;
        padding: ${currentTheme.spacing.xs} ${currentTheme.spacing.sm};
        border-radius: ${currentTheme.radius.sm};
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: ${currentTheme.spacing.xs};
        color: ${currentTheme.colors.text.secondary};
        font-size: ${currentTheme.typography.fontSize.sm};
        transition: all 0.2s ease;

        &:hover {
          background-color: ${currentTheme.colors.background.secondary};
          color: ${currentTheme.colors.text.primary};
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
      margin-bottom: ${currentTheme.spacing.md};

      &.collapsed {
        display: none;
      }
    }

    @media (max-width: 768px) {
      padding: ${currentTheme.spacing.sm};

      .form-content {
        gap: ${currentTheme.spacing.sm};

        &.vertical {
          gap: ${currentTheme.spacing.xs};
        }
      }

      .form-header {
        flex-direction: column;
        align-items: flex-start;
        gap: ${currentTheme.spacing.sm};

        .toggle-button {
          align-self: flex-end;
        }
      }
    }
  `;
};
