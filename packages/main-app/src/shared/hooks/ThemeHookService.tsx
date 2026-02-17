/**
 * Theme Hook Service
 * 
 * Provides theme management functionality with React hooks integration
 * following the enterprise hook service pattern.
 */

import React, { useCallback, useRef } from 'react';

export interface ThemeState {
    theme: 'light' | 'dark';
    mode: 'light' | 'dark' | 'auto';
    systemPreference: 'light' | 'dark';
    isTransitioning: boolean;
}

export interface ThemeHookService {
    // State management
    getState(): ThemeState;
    setState(state: Partial<ThemeState>): void;

    // Theme control
    setThemeMode(isDark: boolean): void;
    setTheme(mode: 'light' | 'dark' | 'auto'): void;
    toggleTheme(): void;

    // System preference
    updateSystemPreference(): void;

    // Transition effects
    startTransition(): void;
    endTransition(): void;

    // Persistence
    saveToStorage(): void;
    loadFromStorage(): void;

    // Event listeners
    subscribe(listener: (state: ThemeState) => void): () => void;

    // Cleanup
    destroy(): void;
}

// Global service instance
let themeHookServiceInstance: ThemeHookService | null = null;

/**
 * Create Theme Hook Service
 */
export function createThemeHookService(): ThemeHookService {
    if (themeHookServiceInstance) {
        return themeHookServiceInstance;
    }

    const listeners = new Set<(state: ThemeState) => void>();
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    // Initial state
    let state: ThemeState = {
        theme: 'light',
        mode: 'auto',
        systemPreference: mediaQuery.matches ? 'dark' : 'light',
        isTransitioning: false
    };

    const notifyListeners = useCallback(() => {
        listeners.forEach(listener => listener({ ...state }));
    }, []);

    const updateThemeBasedOnMode = useCallback(() => {
        const newTheme = state.mode === 'auto' ? state.systemPreference : state.mode;
        if (newTheme !== state.theme) {
            state.theme = newTheme;
            notifyListeners();
        }
    }, [state.mode, state.systemPreference]);

    const service: ThemeHookService = {
        getState(): ThemeState {
            return { ...state };
        },

        setState(newState: Partial<ThemeState>): void {
            state = { ...state, ...newState };
            updateThemeBasedOnMode();
            notifyListeners();
        },

        setThemeMode(isDark: boolean): void {
            const newMode = isDark ? 'dark' : 'light';
            if (newMode !== state.mode) {
                state.mode = newMode;
                updateThemeBasedOnMode();
                this.saveToStorage();
            }
        },

        setTheme(mode: 'light' | 'dark' | 'auto'): void {
            if (mode !== state.mode) {
                state.mode = mode;
                updateThemeBasedOnMode();
                this.saveToStorage();
            }
        },

        toggleTheme(): void {
            const newMode = state.theme === 'light' ? 'dark' : 'light';
            this.setTheme(newMode);
        },

        updateSystemPreference(): void {
            const newPreference = mediaQuery.matches ? 'dark' : 'light';
            if (newPreference !== state.systemPreference) {
                state.systemPreference = newPreference;
                updateThemeBasedOnMode();
            }
        },

        startTransition(): void {
            if (!state.isTransitioning) {
                state.isTransitioning = true;
                notifyListeners();
            }
        },

        endTransition(): void {
            if (state.isTransitioning) {
                state.isTransitioning = false;
                notifyListeners();
            }
        },

        saveToStorage(): void {
            try {
                localStorage.setItem('app-theme', JSON.stringify({
                    mode: state.mode,
                    theme: state.theme
                }));
            } catch (error) {
                console.warn('Failed to save theme to storage:', error);
            }
        },

        loadFromStorage(): void {
            try {
                const stored = localStorage.getItem('app-theme');
                if (stored) {
                    const config = JSON.parse(stored);
                    this.setState({
                        mode: config.mode || 'auto',
                        theme: config.theme || 'light'
                    });
                }
            } catch (error) {
                console.warn('Failed to load theme from storage:', error);
            }
        },

        subscribe(listener: (state: ThemeState) => void): () => void {
            listeners.add(listener);
            listener({ ...state });

            return () => {
                listeners.delete(listener);
            };
        },

        destroy(): void {
            listeners.clear();
        }
    };

    // Listen for system preference changes
    const handleMediaChange = () => {
        service.updateSystemPreference();
    };

    if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleMediaChange);
    } else {
        // Fallback for older browsers
        mediaQuery.addListener(handleMediaChange);
    }

    // Initialize from storage
    service.loadFromStorage();

    themeHookServiceInstance = service;
    return service;
}

/**
 * Get Theme Hook Service (singleton)
 */
export function getThemeHookService(): ThemeHookService {
    if (!themeHookServiceInstance) {
        return createThemeHookService();
    }
    return themeHookServiceInstance;
}

/**
 * React Hook for Theme Service
 */
export function useThemeHookService(): ThemeHookService {
    const serviceRef = useRef<ThemeHookService | null>(null);
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);

    if (!serviceRef.current) {
        serviceRef.current = getThemeHookService();
    }

    // Subscribe to state changes
    React.useEffect(() => {
        const service = serviceRef.current!;
        const unsubscribe = service.subscribe(() => {
            forceUpdate();
        });

        return unsubscribe;
    }, [serviceRef.current]);

    return serviceRef.current;
}

/**
 * Simplified Theme Hook
 */
export function useTheme() {
    const service = useThemeHookService();
    const state = service.getState();

    return {
        ...state,
        isDark: state.theme === 'dark',
        setTheme: service.setTheme.bind(service),
        setThemeMode: service.setThemeMode.bind(service),
        toggleTheme: service.toggleTheme.bind(service)
    };
}

export default createThemeHookService;
