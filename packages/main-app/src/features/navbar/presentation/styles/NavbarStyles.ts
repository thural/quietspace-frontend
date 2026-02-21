/**
 * Navbar Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates navbar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for navbar styling
 */
export const createNavbarStyles = (theme: ThemeTokens): string => css`
  top: 0;
  z-index: 4;
  width: 100%;
  margin: 0;
  display: flex;
  position: fixed;
  flex-wrap: nowrap;
  align-items: center;
  box-sizing: border-box;
  backdrop-filter: blur(8px);
  color: ${theme.colors.text.primary};
  justify-content: space-between;
  -webkit-backdrop-filter: blur(8px);
  background-color: ${theme.colors.background.transparent};
  font-weight: ${theme.typography.fontWeight.thin};
  height: ${theme.spacing.xl};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.transparent}dd;
  }

  & .badge {
    position: absolute;
    background-color: ${theme.colors.brand[500]};
    height: ${theme.spacing.sm};
    width: ${theme.spacing.sm};
    left: ${theme.spacing.xl};
    bottom: ${theme.spacing.md};
    border-radius: 50%;
    transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  }

  & .navbar-item > a > img {
    width: 100%;
    display: block;
    text-align: center;
  }

  & nav {
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: ${theme.typography.fontWeight.normal};
  }

  & .navbar-item {
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    width: ${theme.spacing.xl};
    margin: 0 ${theme.spacing.lg};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

    &:hover {
      transform: translateY(-2px);
    }

    & > a > svg {
      display: block;
      color: ${theme.colors.text.primary};
      width: ${theme.spacing.xl};
      font-size: ${theme.typography.fontSize.lg};
      margin: 0 ${theme.spacing.lg};
      transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    }

    &.menu {
      margin: auto;
    }
  }

  & .title {
    margin: auto;
    color: ${theme.colors.text.primary};
    font-weight: ${theme.typography.fontWeight.bold};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

    &:hover {
      color: ${theme.colors.brand[500]};
    }
  }

  & a,
  & a:hover,
  & a:focus,
  & a:active {
    color: inherit;
    text-decoration: none;
  }

  & a:focus {
    outline: 2px solid ${theme.colors.brand[400]};
    outline-offset: 2px;
    border-radius: ${theme.radius.sm};
  }

  & ul {
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${theme.typography.fontSize['3xl']};
    font-weight: ${theme.typography.fontWeight.thin};
  }

  & li:first-of-type {
    margin-left: 0;
  }

  & li {
    list-style: none;
    margin: 0 ${theme.spacing.xl};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};

    &:hover {
      transform: translateY(-1px);
    }
  }

  @media (max-width: 768px) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    height: ${theme.spacing.lg};

    & .navbar-item {
      width: ${theme.spacing.lg};
      margin: 0 ${theme.spacing.md};

      & > a > svg {
        width: ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.base};
        margin: 0 ${theme.spacing.md};
      }
    }

    & .title {
      font-size: ${theme.typography.fontSize.lg};
    }

    & ul {
      font-size: ${theme.typography.fontSize.xl};
    }

    & li {
      margin: 0 ${theme.spacing.lg};
    }

    & .badge {
      height: ${theme.spacing.xs};
      width: ${theme.spacing.xs};
      left: ${theme.spacing.lg};
      bottom: ${theme.spacing.sm};
    }
  }

  @media (max-width: 480px) {
    & .navbar-item {
      width: ${theme.spacing.md};
      margin: 0 ${theme.spacing.sm};

      & > a > svg {
        width: ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.sm};
        margin: 0 ${theme.spacing.sm};
      }
    }

    & .title {
      font-size: ${theme.typography.fontSize.base};
    }

    & .badge {
      height: 6px;
      width: 6px;
      left: ${theme.spacing.md};
      bottom: ${theme.spacing.xs};
    }
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createNavbarStyles instead */
export const Navbar = 'legacy-navbar-style';

export const NavbarStyles = {
  navbar: Navbar,
};
