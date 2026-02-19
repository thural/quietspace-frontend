/**
 * PostMenu Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for PostMenu component following
 * enterprise patterns with responsive design and accessibility.
 */

import styled from 'styled-components';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

export const PostMenuContainer = styled.div<{ theme?: ThemeTokens }>`
  position: relative;
  display: inline-block;

  .menu-trigger {
    background: none;
    border: none;
    padding: ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs};
    border-radius: ${(props) => (props.theme || THEME_DEFAULTS).radius.sm};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.secondary};
    font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.lg};
    transition: all 0.2s ease;

    &:hover {
      background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.secondary};
      color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.primary};
    }

    &:active {
      transform: scale(0.95);
    }

    &:focus {
      outline: none;
      box-shadow: 0 0 0 2px ${(props) => (props.theme || THEME_DEFAULTS).colors.brand[100]}40;
    }
  }

  .menu-dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 1000;
    min-width: 120px;
    background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.primary};
    border: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};
    border-radius: ${(props) => (props.theme || THEME_DEFAULTS).radius.md};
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
      padding: ${(props) => `${(props.theme || THEME_DEFAULTS).spacing.sm} ${(props.theme || THEME_DEFAULTS).spacing.md}`};
      border: none;
      background: none;
      text-align: left;
      font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.sm};
      color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.primary};
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs};

      &:hover {
        background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.secondary};
      }

      &:active {
        background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.tertiary};
      }

      &:focus {
        outline: none;
        background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.background.secondary};
      }

      &.edit {
        &:hover {
          background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.semantic.info};
          color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.inverse};
        }
      }

      &.delete {
        color: ${(props) => (props.theme || THEME_DEFAULTS).colors.semantic.error};

        &:hover {
          background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.semantic.error};
          color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.inverse};
        }
      }

      &.save {
        &:hover {
          background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.semantic.success};
          color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.inverse};
        }
      }

      &.report {
        color: ${(props) => (props.theme || THEME_DEFAULTS).colors.semantic.warning};

        &:hover {
          background-color: ${(props) => (props.theme || THEME_DEFAULTS).colors.semantic.warning};
          color: ${(props) => (props.theme || THEME_DEFAULTS).colors.text.inverse};
        }
      }
    }

    .menu-item + .menu-item {
      border-top: 1px solid ${(props) => (props.theme || THEME_DEFAULTS).colors.border.light};
    }
  }

  @media (max-width: 768px) {
    .menu-trigger {
      padding: ${(props) => (props.theme || THEME_DEFAULTS).spacing.xs};
      font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.base};
    }

    .menu-dropdown {
      min-width: 100px;
      right: -8px;

      .menu-item {
        padding: ${(props) => `${(props.theme || THEME_DEFAULTS).spacing.xs} ${(props.theme || THEME_DEFAULTS).spacing.sm}`};
        font-size: ${(props) => (props.theme || THEME_DEFAULTS).typography.fontSize.xs};
      }
    }
  }
`;
