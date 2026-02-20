/**
 * PostMenu Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostMenu component following
 * enterprise patterns with responsive design and accessibility.
 */

import { css } from '@emotion/react';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Creates post menu container styles
 */
export const createPostMenuStyles = (theme?: ThemeTokens) => {
  const currentTheme = theme || THEME_DEFAULTS;

  return css`
    position: relative;
    display: inline-block;

    .menu-trigger {
      background: none;
      border: none;
      padding: ${currentTheme.spacing.xs};
      border-radius: ${currentTheme.radius.sm};
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${currentTheme.colors.text.secondary};
      font-size: ${currentTheme.typography.fontSize.lg};
      transition: all 0.2s ease;

      &:hover {
        background-color: ${currentTheme.colors.background.secondary};
        color: ${currentTheme.colors.text.primary};
      }

      &:active {
        transform: scale(0.95);
      }

      &:focus {
        outline: none;
        box-shadow: 0 0 0 2px ${currentTheme.colors.brand[100]}40;
      }
    }

    .menu-dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      z-index: 1000;
      min-width: 120px;
      background-color: ${currentTheme.colors.background.primary};
      border: 1px solid ${currentTheme.colors.border.light};
      border-radius: ${currentTheme.radius.md};
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      animation: slideDown 0.2s ease-out;

      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .menu-item {
        width: 100%;
        padding: ${currentTheme.spacing.sm} ${currentTheme.spacing.md};
        border: none;
        background: none;
        text-align: left;
        font-size: ${currentTheme.typography.fontSize.sm};
        color: ${currentTheme.colors.text.primary};
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        gap: ${currentTheme.spacing.xs};

        &:hover {
          background-color: ${currentTheme.colors.background.secondary};
        }

        &:active {
          background-color: ${currentTheme.colors.background.tertiary};
        }

        &:focus {
          outline: none;
          background-color: ${currentTheme.colors.background.secondary};
        }

        &.edit {
          &:hover {
            background-color: ${currentTheme.colors.semantic.info};
            color: ${currentTheme.colors.text.inverse};
          }
        }

        &.delete {
          color: ${currentTheme.colors.semantic.error};

          &:hover {
            background-color: ${currentTheme.colors.semantic.error};
            color: ${currentTheme.colors.text.inverse};
          }
        }

        &.save {
          &:hover {
            background-color: ${currentTheme.colors.semantic.success};
            color: ${currentTheme.colors.text.inverse};
          }
        }

        &.report {
          color: ${currentTheme.colors.semantic.warning};

          &:hover {
            background-color: ${currentTheme.colors.semantic.warning};
            color: ${currentTheme.colors.text.inverse};
          }
        }
      }

      .menu-item + .menu-item {
        border-top: 1px solid ${currentTheme.colors.border.light};
      }
    }

    @media (max-width: 768px) {
      .menu-trigger {
        padding: ${currentTheme.spacing.xs};
        font-size: ${currentTheme.typography.fontSize.base};
      }

      .menu-dropdown {
        min-width: 100px;
        right: -8px;

        .menu-item {
          padding: ${currentTheme.spacing.xs} ${currentTheme.spacing.sm};
          font-size: ${currentTheme.typography.fontSize.xs};
        }
      }
    }
  `;
};

/**
 * Creates menu trigger styles
 */
export const createMenuTriggerStyles = (theme?: ThemeTokens) => {
  const currentTheme = theme || THEME_DEFAULTS;

  return css`
    background: none;
    border: none;
    padding: ${currentTheme.spacing.xs};
    border-radius: ${currentTheme.radius.sm};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${currentTheme.colors.text.secondary};
    font-size: ${currentTheme.typography.fontSize.lg};
    transition: all 0.2s ease;

    &:hover {
      background-color: ${currentTheme.colors.background.secondary};
      color: ${currentTheme.colors.text.primary};
    }

    &:active {
      transform: scale(0.95);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${currentTheme.colors.brand[100]}40;
    }
  `;
};

/**
 * Creates menu dropdown styles
 */
export const createMenuDropdownStyles = (theme?: ThemeTokens) => {
  const currentTheme = theme || THEME_DEFAULTS;

  return css`
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 1000;
    min-width: 120px;
    background-color: ${currentTheme.colors.background.primary};
    border: 1px solid ${currentTheme.colors.border.light};
    border-radius: ${currentTheme.radius.md};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    animation: slideDown 0.2s ease-out;

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .menu-item {
      width: 100%;
      padding: ${currentTheme.spacing.sm} ${currentTheme.spacing.md};
      border: none;
      background: none;
      text-align: left;
      font-size: ${currentTheme.typography.fontSize.sm};
      color: ${currentTheme.colors.text.primary};
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: ${currentTheme.spacing.xs};

      &:hover {
        background-color: ${currentTheme.colors.background.secondary};
      }

      &:active {
        background-color: ${currentTheme.colors.background.tertiary};
      }

      &:focus {
        outline: none;
        background-color: ${currentTheme.colors.background.secondary};
      }

      &.edit {
        &:hover {
          background-color: ${currentTheme.colors.semantic.info};
          color: ${currentTheme.colors.text.inverse};
        }
      }

      &.delete {
        color: ${currentTheme.colors.semantic.error};

        &:hover {
          background-color: ${currentTheme.colors.semantic.error};
          color: ${currentTheme.colors.text.inverse};
        }
      }

      &.save {
        &:hover {
          background-color: ${currentTheme.colors.semantic.success};
          color: ${currentTheme.colors.text.inverse};
        }
      }

      &.report {
        color: ${currentTheme.colors.semantic.warning};

        &:hover {
          background-color: ${currentTheme.colors.semantic.warning};
          color: ${currentTheme.colors.text.inverse};
        }
      }
    }

    .menu-item + .menu-item {
      border-top: 1px solid ${currentTheme.colors.border.light};
    }

    @media (max-width: 768px) {
      min-width: 100px;
      right: -8px;

      .menu-item {
        padding: ${currentTheme.spacing.xs} ${currentTheme.spacing.sm};
        font-size: ${currentTheme.typography.fontSize.xs};
      }
    }
  `;
};
