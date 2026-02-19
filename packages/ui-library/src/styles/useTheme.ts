/**
 * Theme Hook for UI Library
 * 
 * Simple theme hook that provides access to the current theme
 * with fallback to default values.
 */

import { useContext } from 'react';
import { ThemeContext } from '@emotion/react';
import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

/**
 * Hook to access the current theme with fallbacks
 */
export const useTheme = (): OptionalTheme => {
  const theme = useContext(ThemeContext) as OptionalTheme;
  return theme || THEME_DEFAULTS;
};
