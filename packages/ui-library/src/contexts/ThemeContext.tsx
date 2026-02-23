/**
 * Theme Context Provider
 * 
 * Provides centralized theme management for the UI library with
 * support for theme switching, custom themes, and theme persistence.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Theme context interface
 */
export interface ThemeContextValue {
    /** Current theme tokens */
    theme: ThemeTokens;
    /** Current theme name */
    themeName: string;
    /** Available themes */
    availableThemes: Record<string, ThemeTokens>;
    /** Switch to a different theme */
    setTheme: (themeName: string) => void;
    /** Register a new theme */
    registerTheme: (name: string, theme: ThemeTokens) => void;
    /** Check if dark mode is active */
    isDarkMode: boolean;
    /** Toggle dark mode */
    toggleDarkMode: () => void;
}

/**
 * Default light theme (fallback)
 */
const defaultLightTheme: ThemeTokens = {
    colors: {
        primary: '#3b82f6',
        secondary: '#64748b',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#06b6d4',
        background: {
            primary: '#ffffff',
            secondary: '#f8fafc',
            tertiary: '#f1f5f9',
        },
        text: {
            primary: '#1e293b',
            secondary: '#475569',
            tertiary: '#64748b',
            inverse: '#ffffff',
        },
        border: {
            light: '#e2e8f0',
            medium: '#cbd5e1',
            dark: '#94a3b8',
        },
        brand: {
            '50': '#eff6ff',
            '100': '#dbeafe',
            '200': '#bfdbfe',
            '300': '#93c5fd',
            '400': '#60a5fa',
            '500': '#3b82f6',
            '600': '#2563eb',
            '700': '#1d4ed8',
            '800': '#1e40af',
            '900': '#1e3a8a',
        },
        semantic: {
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444',
            info: '#06b6d4',
        }
    },
    spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
    },
    typography: {
        fontSize: {
            xs: '0.75rem',
            sm: '0.875rem',
            base: '1rem',
            lg: '1.125rem',
            xl: '1.25rem',
            '2xl': '1.5rem',
            '3xl': '1.875rem',
        },
        fontWeight: {
            light: '300',
            normal: '400',
            medium: '500',
            semibold: '600',
            bold: '700',
        },
        lineHeight: {
            tight: '1.25',
            normal: '1.5',
            relaxed: '1.75',
        },
    },
    radius: {
        sm: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
    },
    border: {
        sm: '1px',
        md: '2px',
        lg: '3px',
    },
    shadows: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },
    animation: {
        duration: {
            fast: '150ms',
            normal: '300ms',
            slow: '500ms',
        },
        easing: {
            ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
            easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
            easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
            easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        },
    },
    breakpoints: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
    },
    zIndex: {
        base: '0',
        overlay: '10',
        modal: '100',
        popover: '200',
        tooltip: '300',
    }
};

/**
 * Default dark theme
 */
const defaultDarkTheme: ThemeTokens = {
    ...defaultLightTheme,
    colors: {
        ...defaultLightTheme.colors,
        background: {
            primary: '#0f172a',
            secondary: '#1e293b',
            tertiary: '#334155',
        },
        text: {
            primary: '#f8fafc',
            secondary: '#cbd5e1',
            tertiary: '#94a3b8',
            inverse: '#0f172a',
        },
        border: {
            light: '#334155',
            medium: '#475569',
            dark: '#64748b',
        },
    }
};

/**
 * Theme context
 */
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * Theme provider props
 */
export interface ThemeProviderProps {
    /** Children components */
    children: ReactNode;
    /** Default theme name */
    defaultTheme?: string;
    /** Custom themes */
    themes?: Record<string, ThemeTokens>;
    /** Enable dark mode */
    enableDarkMode?: boolean;
    /** Persist theme choice */
    persistTheme?: boolean;
    /** Storage key for persistence */
    storageKey?: string;
}

/**
 * Theme Provider Component
 * 
 * Provides theme context to child components with support for
 * theme switching, dark mode, and theme persistence.
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
    children,
    defaultTheme = 'light',
    themes = {},
    enableDarkMode = true,
    persistTheme = true,
    storageKey = 'ui-library-theme',
}) => {
    const [currentThemeName, setCurrentThemeName] = useState<string>(defaultTheme);
    const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

    // Merge default themes with custom themes
    const availableThemes: Record<string, ThemeTokens> = {
        light: defaultLightTheme,
        dark: defaultDarkTheme,
        ...themes,
    };

    // Load persisted theme on mount
    useEffect(() => {
        if (persistTheme && typeof window !== 'undefined') {
            try {
                const stored = localStorage.getItem(storageKey);
                if (stored) {
                    const { theme, darkMode } = JSON.parse(stored);
                    if (theme && availableThemes[theme]) {
                        setCurrentThemeName(theme);
                    }
                    if (enableDarkMode && typeof darkMode === 'boolean') {
                        setIsDarkMode(darkMode);
                    }
                }
            } catch (error) {
                console.warn('Failed to load theme from localStorage:', error);
            }
        }
    }, [persistTheme, storageKey, enableDarkMode]);

    // Save theme changes to localStorage
    useEffect(() => {
        if (persistTheme && typeof window !== 'undefined') {
            try {
                localStorage.setItem(storageKey, JSON.stringify({
                    theme: currentThemeName,
                    darkMode: isDarkMode,
                }));
            } catch (error) {
                console.warn('Failed to save theme to localStorage:', error);
            }
        }
    }, [currentThemeName, isDarkMode, persistTheme, storageKey]);

    /**
     * Switch to a different theme
     */
    const setTheme = (themeName: string) => {
        if (availableThemes[themeName]) {
            setCurrentThemeName(themeName);
        } else {
            console.warn(`Theme "${themeName}" not found`);
        }
    };

    /**
     * Register a new theme
     */
    const registerTheme = (name: string, theme: ThemeTokens) => {
        availableThemes[name] = theme;
    };

    /**
     * Toggle dark mode
     */
    const toggleDarkMode = () => {
        if (enableDarkMode) {
            setIsDarkMode(!isDarkMode);
        }
    };

    // Get current theme (apply dark mode if enabled)
    const theme = enableDarkMode && isDarkMode 
        ? availableThemes.dark 
        : availableThemes[currentThemeName] || availableThemes.light;

    const contextValue: ThemeContextValue = {
        theme,
        themeName: currentThemeName,
        availableThemes,
        setTheme,
        registerTheme,
        isDarkMode,
        toggleDarkMode,
    };

    return (
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
};

/**
 * Hook to access theme context
 * 
 * @returns Theme context value
 * @throws Error if used outside ThemeProvider
 */
export const useTheme = (): ThemeContextValue => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

/**
 * Hook to access theme tokens
 * 
 * @returns Current theme tokens
 */
export const useThemeTokens = (): ThemeTokens => {
    const { theme } = useTheme();
    return theme;
};

/**
 * Hook to access theme context with optional fallback
 * 
 * @param fallbackTheme Optional fallback theme
 * @returns Theme context value or fallback
 */
export const useThemeContext = (fallbackTheme?: ThemeTokens): ThemeContextValue | undefined => {
    const context = useContext(ThemeContext);
    if (context === undefined && fallbackTheme) {
        return {
            theme: fallbackTheme,
            themeName: 'fallback',
            availableThemes: { fallback: fallbackTheme },
            setTheme: () => {},
            registerTheme: () => {},
            isDarkMode: false,
            toggleDarkMode: () => {},
        };
    }
    return context;
};

export default ThemeProvider;
