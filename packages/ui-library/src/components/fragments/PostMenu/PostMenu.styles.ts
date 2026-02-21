/**
 * PostMenu Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for PostMenu component following
 * enterprise patterns with responsive design and accessibility.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates post menu container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPostMenuStyles = (theme: ThemeTokens): string => {
  return css`
    position: relative;
    display: inline-block;

    .menu-trigger {
      background: none;
      border: none;
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.lg};
      transition: all 0.2s ease;

      &:hover {
        background-color: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
      }

      &:active {
        transform: scale(0.95);
      }

      &:focus {
        outline: none;
        box-shadow: 0 0 0 2px ${theme.colors.brand[100]}40;
      }
    }

    .menu-dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      z-index: 1000;
      min-width: 120px;
      background-color: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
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
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        border: none;
        background: none;
        text-align: left;
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.primary};
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};

        &:hover {
          background-color: ${theme.colors.background.secondary};
        }

        &:active {
          background-color: ${theme.colors.background.tertiary};
        }

        &:focus {
          outline: none;
          background-color: ${theme.colors.background.secondary};
        }

        &.edit {
          &:hover {
            background-color: ${theme.colors.semantic.info};
            color: ${theme.colors.text.inverse};
          }
        }

        &.delete {
          color: ${theme.colors.semantic.error};

          &:hover {
            background-color: ${theme.colors.semantic.error};
            color: ${theme.colors.text.inverse};
          }
        }

        &.save {
          &:hover {
            background-color: ${theme.colors.semantic.success};
            color: ${theme.colors.text.inverse};
          }
        }

        &.report {
          color: ${theme.colors.semantic.warning};

          &:hover {
            background-color: ${theme.colors.semantic.warning};
            color: ${theme.colors.text.inverse};
          }
        }
      }

      .menu-item + .menu-item {
        border-top: 1px solid ${theme.colors.border.light};
      }
    }

    @media (max-width: 768px) {
      .menu-trigger {
        padding: ${theme.spacing.xs};
        font-size: ${theme.typography.fontSize.base};
      }

      .menu-dropdown {
        min-width: 100px;
        right: -8px;

        .menu-item {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          font-size: ${theme.typography.fontSize.xs};
        }
      }
    }
  `;
};

/**
 * Creates menu trigger styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMenuTriggerStyles = (theme: ThemeTokens): string => {
  return css`
    background: none;
    border: none;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.lg};
    transition: all 0.2s ease;

    &:hover {
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }

    &:active {
      transform: scale(0.95);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${theme.colors.brand[100]}40;
    }
  `;
};

/**
 * Creates menu dropdown styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMenuDropdownStyles = (theme: ThemeTokens): string => {
  return css`
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 1000;
    min-width: 120px;
    background-color: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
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
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      border: none;
      background: none;
      text-align: left;
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.primary};
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};

      &:hover {
        background-color: ${theme.colors.background.secondary};
      }

      &:active {
        background-color: ${theme.colors.background.tertiary};
      }

      &:focus {
        outline: none;
        background-color: ${theme.colors.background.secondary};
      }

      &.edit {
        &:hover {
          background-color: ${theme.colors.semantic.info};
          color: ${theme.colors.text.inverse};
        }
      }

      &.delete {
        color: ${theme.colors.semantic.error};

        &:hover {
          background-color: ${theme.colors.semantic.error};
          color: ${theme.colors.text.inverse};
        }
      }

      &.save {
        &:hover {
          background-color: ${theme.colors.semantic.success};
          color: ${theme.colors.text.inverse};
        }
      }

      &.report {
        color: ${theme.colors.semantic.warning};

        &:hover {
          background-color: ${theme.colors.semantic.warning};
          color: ${theme.colors.text.inverse};
        }
      }
    }

    .menu-item + .menu-item {
      border-top: 1px solid ${theme.colors.border.light};
    }

    @media (max-width: 768px) {
      min-width: 100px;
      right: -8px;

      .menu-item {
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  `;
};
