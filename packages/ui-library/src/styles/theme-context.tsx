/**
 * Theme Context and Provider
 * 
 * React context for providing theme to UI library components
 */

import React, { createContext, useContext } from 'react';
import { EnhancedTheme, defaultTheme } from '../utils/theme-utils';

/**
 * Theme context interface
 */
export interface ThemeContextValue {
  theme: EnhancedTheme;
  updateTheme?: (theme: Partial<EnhancedTheme>) => void;
}

/**
 * Theme context
 */
const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme
});

/**
 * Theme provider props
 */
export interface ThemeProviderProps {
  children: React.ReactNode;
  theme?: Partial<EnhancedTheme>;
  updateTheme?: (theme: Partial<EnhancedTheme>) => void;
}

/**
 * Theme provider component
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  theme: customTheme,
  updateTheme
}) => {
  // Merge custom theme with default theme
  const mergedTheme = React.useMemo(() => {
    if (!customTheme) return defaultTheme;

    return {
      ...defaultTheme,
      ...customTheme,
      colors: {
        ...defaultTheme.colors,
        ...customTheme.colors,
        brand: {
          ...defaultTheme.colors.brand,
          ...customTheme.colors?.brand
        },
        semantic: {
          ...defaultTheme.colors.semantic,
          ...customTheme.colors?.semantic
        }
      },
      typography: {
        ...defaultTheme.typography,
        ...customTheme.typography,
        fontFamily: {
          ...defaultTheme.typography.fontFamily,
          ...customTheme.typography?.fontFamily
        }
      },
      radius: {
        ...defaultTheme.radius,
        ...customTheme.radius
      },
      shadows: {
        ...defaultTheme.shadows,
        ...customTheme.shadows
      },
      animation: {
        ...defaultTheme.animation,
        duration: {
          ...defaultTheme.animation.duration,
          ...customTheme.animation?.duration
        },
        easing: {
          ...defaultTheme.animation.easing,
          ...customTheme.animation?.easing
        }
      },
      breakpoints: {
        ...defaultTheme.breakpoints,
        ...customTheme.breakpoints
      }
    };
  }, [customTheme]);

  const contextValue: ThemeContextValue = {
    theme: mergedTheme,
    updateTheme
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook to use theme
 */
export const useTheme = (): EnhancedTheme => {
  const context = useContext(ThemeContext);

  if (!context) {
    console.warn('useTheme must be used within a ThemeProvider, using default theme');
    return defaultTheme;
  }

  return context.theme;
};

/**
 * Hook to use theme context value
 */
export const useThemeContext = (): ThemeContextValue => {
  const context = useContext(ThemeContext);

  if (!context) {
    console.warn('useThemeContext must be used within a ThemeProvider, using default context');
    return {
      theme: defaultTheme
    };
  }

  return context;
};

/**
 * Hook to use theme tokens (convenience hook for accessing theme tokens)
 */
export const useThemeTokens = (): EnhancedTheme => {
  return useTheme();
};
