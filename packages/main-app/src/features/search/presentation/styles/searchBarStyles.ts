/**
 * Search Bar Component Styles (Alternative) - Enterprise Emotion CSS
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
 * Creates search bar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for search bar styling
 */
export const createSearchBarStyles = (theme: ThemeTokens): string => css`
  display: flex;
  margin: ${theme.spacing.md} 0;
  position: relative;
  min-width: 320px;
  align-items: center;
  justify-content: center;
  border: ${theme.border.sm} solid ${theme.colors.border.light};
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
`;

/**
 * Creates search bar secondary styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for search bar secondary styling
 */
export const createSearchBarSecondaryStyles = (theme: ThemeTokens): string => css`
  display: flex;
  margin: ${theme.spacing.md} 0;
  position: relative;
  min-width: 320px;
  align-items: center;
  justify-content: center;
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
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
`;

/**
 * Creates search input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for search input styling
 */
export const createSearchInputStyles = (theme: ThemeTokens): string => css`
  outline: 0;
  width: 100%;
  min-width: 360px;
  font-size: ${theme.typography.fontSize.base};
  padding: ${theme.spacing.sm} 0;
  border: none;
  background: transparent;
  color: ${theme.colors.text.primary};
  
  &::placeholder {
    color: ${theme.colors.text.secondary};
  }
  
  &:focus {
    outline: none;
  }
`;

/**
 * Creates search icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for search icon styling
 */
export const createSearchIconStyles = (theme: ThemeTokens): string => css`
  margin: 0 ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.lg};
  color: ${theme.colors.text.secondary};
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates search icon large styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for search icon large styling
 */
export const createSearchIconLargeStyles = (theme: ThemeTokens): string => css`
  font-size: 2rem;
  margin: 0 ${theme.spacing.md};
  color: ${theme.colors.text.secondary};
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates microphone icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for microphone icon styling
 */
export const createMicrophoneIconStyles = (theme: ThemeTokens): string => css`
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

// Legacy export for backward compatibility during migration
/** @deprecated Use createSearchBarStyles instead */
export const SearchBar = 'legacy-search-bar-style';

/** @deprecated Use createSearchBarSecondaryStyles instead */
export const SearchBarSecondary = 'legacy-search-bar-secondary-style';

/** @deprecated Use createSearchInputStyles instead */
export const SearchInput = 'legacy-search-input-style';

/** @deprecated Use createSearchIconStyles instead */
export const SearchIcon = 'legacy-search-icon-style';

/** @deprecated Use createSearchIconLargeStyles instead */
export const SearchIconLarge = 'legacy-search-icon-large-style';

/** @deprecated Use createMicrophoneIconStyles instead */
export const MicrophoneIcon = 'legacy-microphone-icon-style';

export const SearchBarStylesAlt = {
  searchbar: SearchBar,
  searchbarSecondary: SearchBarSecondary,
  searchInput: SearchInput,
  searchIcon: SearchIcon,
  searchIconLarge: SearchIconLarge,
  microphoneIcon: MicrophoneIcon,
};

export default SearchBarStylesAlt;