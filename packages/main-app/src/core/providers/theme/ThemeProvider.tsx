/**
 * Base Theme Provider Component
 *
 * Provides theme context to the application using the enterprise theme system.
 * This is the basic provider that handles theme switching and context provision.
 */

import * as React from 'react';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { themeSystem, createMockTheme } from '@quiet-space/core-theming';
import type { ThemeProviderProps, ThemeContextValue } from '@quiet-space/core-theming/types/ProviderTypes';

/**
 * Theme context for the application
 */
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * Theme Provider Component
 * 
 * Provides theme context to child components with enterprise theme system integration.
 * Handles theme switching, loading states, and error management.
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultVariant = 'light',
  overrides
}) => {
  const [currentVariant, setCurrentVariant] = useState(defaultVariant);
  const [theme, setTheme] = useState(() => {
    // Initialize with default theme synchronously
    return themeSystem.createTheme('default', overrides) || createMockTheme(overrides);
  });

  // Update theme when variant or overrides change
  useEffect(() => {
    const updateTheme = async () => {
      const newTheme = await themeSystem.createTheme(currentVariant, overrides);
      if (newTheme) {
        setTheme(newTheme);
      }
    };
    updateTheme();
  }, [currentVariant, overrides]);

  // Set variant function
  const setVariant = (variant: string) => {
    setCurrentVariant(variant);
  };

  // Get available variants
  const availableVariants = themeSystem.getAvailableVariants();

  // Context value
  const contextValue: ThemeContextValue = {
    theme,
    currentVariant,
    setVariant,
    availableVariants
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook to use theme context
 * 
 * @returns Theme context value
 * @throws Error if used outside ThemeProvider
 */
export const useThemeContext = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};

/**
 * Display name for debugging
 */
ThemeProvider.displayName = 'ThemeProvider';
