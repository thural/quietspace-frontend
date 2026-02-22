/**
 * Enhanced Theme Provider Component
 *
 * Provides advanced theme context with additional features like
 * theme persistence, system preference detection, and enhanced animations.
 */

import * as React from 'react';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { themeSystem } from '@quiet-space/core-theming';
import type { ThemeProviderProps, ThemeContextValue, EnhancedTheme } from '@quiet-space/core-theming/types/ProviderTypes';

/**
 * Theme context for the application (reusing from base provider)
 */
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * Enhanced theme context interface
 */
interface EnhancedThemeContextValue extends ThemeContextValue {
  systemPreference: string;
  isSystemTheme: boolean;
  resetToDefault: () => void;
  toggleSystemTheme: () => void;
  themeHistory: string[];
}

/**
 * Enhanced Theme Provider Component
 * 
 * Provides advanced theme context with system preference detection,
 * theme persistence, and enhanced user experience features.
 */
export const EnhancedThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultVariant = 'light',
  overrides
}) => {
  const [currentVariant, setCurrentVariant] = useState(defaultVariant);
  const [theme, setTheme] = useState(() => themeSystem.createTheme(defaultVariant, overrides));
  const [systemPreference, setSystemPreference] = useState('light');
  const [isSystemTheme, setIsSystemTheme] = useState(false);
  const [themeHistory, setThemeHistory] = useState([defaultVariant]);

  // Detect system preference
  useEffect(() => {
    const detectSystemPreference = () => {
      if (typeof window !== 'undefined' && window.matchMedia) {
        const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const preference = darkModeQuery.matches ? 'dark' : 'light';
        setSystemPreference(preference);

        // Listen for system theme changes
        const handleChange = (e: MediaQueryListEvent) => {
          const newPreference = e.matches ? 'dark' : 'light';
          setSystemPreference(newPreference);

          // Auto-switch if system theme is enabled
          if (isSystemTheme) {
            setVariant(newPreference);
          }
        };

        darkModeQuery.addEventListener('change', handleChange);
        return () => darkModeQuery.removeEventListener('change', handleChange);
      }
    };

    detectSystemPreference();
  }, [isSystemTheme]);

  // Load saved theme from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem('enhanced-theme');
      const systemFlag = localStorage.getItem('enhanced-theme-system');

      if (saved) {
        setCurrentVariant(saved);
      }
      if (systemFlag) {
        setIsSystemTheme(systemFlag === 'true');
      }
    }
  }, []);

  // Update theme when variant or overrides change
  useEffect(() => {
    const newTheme = themeSystem.createTheme(currentVariant, overrides);
    setTheme(newTheme);

    // Save to localStorage
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('enhanced-theme', currentVariant);
      localStorage.setItem('enhanced-theme-system', isSystemTheme.toString());
    }

    // Update history
    setThemeHistory(prev => [...prev, currentVariant].slice(-10));
  }, [currentVariant, overrides, isSystemTheme]);

  // Set variant function with persistence
  const setVariant = (variant: string) => {
    setCurrentVariant(variant);
    setIsSystemTheme(false); // Disable system theme when manually setting
  };

  // Get available variants
  const availableVariants = themeSystem.getAvailableVariants();

  // Reset to default theme
  const resetToDefault = () => {
    setVariant(defaultVariant);
  };

  // Toggle system theme
  const toggleSystemTheme = () => {
    const newSystemThemeState = !isSystemTheme;
    setIsSystemTheme(newSystemThemeState);

    if (newSystemThemeState) {
      // Switch to system preference
      setVariant(systemPreference);
    }
  };

  // Enhanced context value
  const contextValue: EnhancedThemeContextValue = {
    theme,
    currentVariant,
    setVariant,
    availableVariants,
    systemPreference,
    isSystemTheme,
    resetToDefault,
    toggleSystemTheme,
    themeHistory
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook to use enhanced theme context
 * 
 * @returns Enhanced theme context value
 * @throws Error if used outside EnhancedThemeProvider
 */
export const useEnhancedThemeContext = (): EnhancedThemeContextValue => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useEnhancedThemeContext must be used within an EnhancedThemeProvider');
  }
  return context as EnhancedThemeContextValue;
};

/**
 * Display name for debugging
 */
EnhancedThemeProvider.displayName = 'EnhancedThemeProvider';
