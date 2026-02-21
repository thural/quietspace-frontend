/**
 * SearchBar Component Styles - Enterprise Emotion CSS
 * 
 * Migrated from styled-components to Emotion CSS with
 * direct theme access for consistent styling across the application.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates search bar container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const searchBarContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  margin: 0 ${theme.spacing.md};
  position: relative;
  min-width: 320px;
  align-items: center;
  justify-content: center;
  border: 1px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.xl};
  background-color: ${theme.colors.background.primary};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  &:focus-within {
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px ${theme.colors.brand[100]};
  }

  .search-bar__icon {
    margin: 0 ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.lg};
    color: ${theme.colors.text.secondary};
    transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  }

  .search-bar__input {
    outline: 0;
    width: 100%;
    min-width: 360px;
    font-size: ${theme.typography.fontSize.base};
    padding: ${theme.spacing.sm} 0;
    border: none;
    background: transparent;
    color: ${theme.colors.text.primary};
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
    
    &:focus {
      outline: none;
    }
  }

  .search-bar__clear {
    background: none;
    border: none;
    cursor: pointer;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    margin-right: ${theme.spacing.sm};
    transition: all 0.2s ease;

    &:hover {
      color: ${theme.colors.semantic.error};
      background-color: ${theme.colors.background.secondary};
    }
  }

  .search-bar__microphone {
    font-size: 1.5rem;
    margin: 0 ${theme.spacing.md};
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    background: none;
    border: none;
    padding: ${theme.spacing.xs};

    &:hover {
      color: ${theme.colors.brand[500]};
      transform: scale(1.1);
    }
    
    &:active {
      transform: scale(0.95);
    }

    &.listening {
      color: ${theme.colors.semantic.error};
      animation: pulse 1.5s infinite;
    }

    @keyframes pulse {
      0% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.1);
      }
      100% {
        transform: scale(1);
      }
    }
  }
`;

/**
 * Creates search icon styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const searchIconStyles = (theme: ThemeTokens): string => css`
  margin: 0 ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.lg};
  color: ${theme.colors.text.secondary};
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates search icon large styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const searchIconLargeStyles = (theme: ThemeTokens): string => css`
  font-size: 2rem;
  margin: 0 ${theme.spacing.md};
  color: ${theme.colors.text.secondary};
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates microphone icon styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const microphoneIconStyles = (theme: ThemeTokens): string => css`
  font-size: 1.5rem;
  margin: 0 ${theme.spacing.md};
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    color: ${theme.colors.brand[500]};
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

// Legacy export for backward compatibility
export const SearchBarStyles = {
  container: searchBarContainerStyles,
  icon: searchIconStyles,
  iconLarge: searchIconLargeStyles,
  microphone: microphoneIconStyles,
};

export default SearchBarStyles;
