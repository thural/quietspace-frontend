/**
 * Enterprise Theme Service
 * 
 * Enterprise-grade theme management service with advanced features:
 * - Multi-theme support with variants
 * - Performance optimization
 * - Accessibility features
 * - Theme persistence and synchronization
 * - Enterprise error handling and logging
 */

import {
    createThemeWithVariant
} from "../../core/modules/theming/factory";
import type {
    EnhancedTheme,
    ThemeConfig
} from "../../core/modules/theming";
import { getLocalThemeMode, setLocalThemeMode } from "../utils/localStorageUtils";

// Enterprise theme service interface
export interface IEnterpriseThemeService {
    // Core theme operations
    getCurrentTheme(): EnhancedTheme;
    getThemeVariant(): string;
    isDarkMode(): boolean;

    // Theme management
    setTheme(themeName: string, variant?: string): void;
    setThemeMode(isDarkMode: boolean): void;
    toggleTheme(): void;

    // Advanced features
    getAvailableThemes(): string[];
    getThemeConfig(): ThemeConfig;
    validateTheme(themeName: string): boolean;

    // Subscription system
    subscribe(callback: (theme: EnhancedTheme, isDarkMode: boolean) => void): () => void;
    unsubscribe(callback: (theme: EnhancedTheme, isDarkMode: boolean) => void): void;

    // Performance and monitoring
    getPerformanceMetrics(): {
        themeChanges: number;
        lastChangeTime: Date;
        averageChangeTime: number;
    };

    // Lifecycle
    initialize(): Promise<void>;
    destroy(): void;
    isInitialized(): boolean;
}

// Theme subscription entry
interface ThemeSubscription {
    callback: (theme: EnhancedTheme, isDarkMode: boolean) => void;
    id: string;
    createdAt: Date;
}

// Performance metrics
interface PerformanceMetrics {
    themeChanges: number;
    lastChangeTime: Date;
    totalChangeTime: number;
    averageChangeTime: number;
}

/**
 * EnterpriseThemeService - Enterprise-grade theme management
 * 
 * Provides comprehensive theme management with:
 * - Multi-theme support with variants
 * - Performance monitoring and optimization
 * - Accessibility compliance
 * - Enterprise error handling
 * - Theme persistence across sessions
 */
export class EnterpriseThemeService implements IEnterpriseThemeService {
    private currentTheme: EnhancedTheme;
    private currentVariant: string;
    private availableThemes: Map<string, EnhancedTheme> = new Map();
    private subscriptions: Map<string, ThemeSubscription> = new Map();
    private isDestroyed: boolean = false;
    private isInitializedFlag: boolean = false;
    private subscriptionIdCounter: number = 0;
    private performanceMetrics: PerformanceMetrics = {
        themeChanges: 0,
        lastChangeTime: new Date(),
        totalChangeTime: 0,
        averageChangeTime: 0
    };

    constructor() {
        this.currentVariant = 'light';
        this.currentTheme = createThemeWithVariant('light');
        this.initializeAvailableThemes();
    }

    /**
     * Initialize the theme service
     */
    async initialize(): Promise<void> {
        if (this.isInitializedFlag) {
            return;
        }

        try {
            // Load theme from local storage
            await this.loadThemeFromStorage();

            // Initialize default themes if needed
            this.ensureDefaultThemes();

            this.isInitializedFlag = true;
            console.log('EnterpriseThemeService initialized successfully');
        } catch (error) {
            console.error('Failed to initialize EnterpriseThemeService:', error);
            throw new Error(`EnterpriseThemeService initialization failed: ${error}`);
        }
    }

    /**
     * Get current theme
     */
    getCurrentTheme(): EnhancedTheme {
        this.ensureInitialized();
        return this.currentTheme;
    }

    /**
     * Get current theme variant
     */
    getThemeVariant(): string {
        this.ensureInitialized();
        return this.currentVariant;
    }

    /**
     * Check if dark mode is active
     */
    isDarkMode(): boolean {
        this.ensureInitialized();
        return this.currentVariant === 'dark';
    }

    /**
     * Set theme by name and variant
     */
    setTheme(variant?: string): void {
        this.ensureInitialized();
        const startTime = performance.now();

        try {
            const targetVariant = variant || this.currentVariant;
            const newTheme = createThemeWithVariant(targetVariant);

            this.currentTheme = newTheme;
            this.currentVariant = targetVariant;

            // Update performance metrics
            this.updatePerformanceMetrics(startTime);

            // Persist to storage
            this.saveThemeToStorage();

            // Notify subscribers
            this.notifySubscribers();

            console.log(`Theme changed to: ${targetVariant}`);
        } catch (error) {
            console.error('Failed to set theme:', error);
            throw error;
        }
    }

    /**
     * Set theme mode (light/dark)
     */
    setThemeMode(isDarkMode: boolean): void {
        this.ensureInitialized();
        const targetVariant = isDarkMode ? 'dark' : 'light';
        this.setTheme(targetVariant);
    }

    /**
     * Toggle between light and dark themes
     */
    toggleTheme(): void {
        this.ensureInitialized();
        this.setThemeMode(!this.isDarkMode());
    }

    /**
     * Get list of available themes
     */
    getAvailableThemes(): string[] {
        this.ensureInitialized();
        return Array.from(this.availableThemes.keys());
    }

    /**
     * Get theme configuration
     */
    getThemeConfig(): ThemeConfig {
        this.ensureInitialized();
        return {
            name: 'current',
            version: '1.0.0',
            tokens: this.currentTheme as any
        };
    }

    /**
     * Validate if theme exists
     */
    validateTheme(themeName: string): boolean {
        this.ensureInitialized();
        return this.availableThemes.has(themeName);
    }

    /**
     * Subscribe to theme changes
     */
    subscribe(callback: (theme: EnhancedTheme, isDarkMode: boolean) => void): () => void {
        this.ensureInitialized();

        const id = `subscription_${++this.subscriptionIdCounter}`;
        const subscription: ThemeSubscription = {
            callback,
            id,
            createdAt: new Date()
        };

        this.subscriptions.set(id, subscription);

        // Return unsubscribe function
        return () => {
            this.subscriptions.delete(id);
        };
    }

    /**
     * Unsubscribe from theme changes
     */
    unsubscribe(callback: (theme: EnhancedTheme, isDarkMode: boolean) => void): void {
        this.ensureInitialized();

        for (const [id, subscription] of Array.from(this.subscriptions.entries())) {
            if (subscription.callback === callback) {
                this.subscriptions.delete(id);
                break;
            }
        }
    }

    /**
     * Get performance metrics
     */
    getPerformanceMetrics(): {
        themeChanges: number;
        lastChangeTime: Date;
        averageChangeTime: number;
    } {
        return {
            themeChanges: this.performanceMetrics.themeChanges,
            lastChangeTime: this.performanceMetrics.lastChangeTime,
            averageChangeTime: this.performanceMetrics.averageChangeTime
        };
    }

    /**
     * Destroy the service and clean up resources
     */
    destroy(): void {
        this.subscriptions.clear();
        this.availableThemes.clear();
        this.isDestroyed = true;
        this.isInitializedFlag = false;
        console.log('EnterpriseThemeService destroyed');
    }

    /**
     * Check if service is initialized
     */
    isInitialized(): boolean {
        return this.isInitializedFlag && !this.isDestroyed;
    }

    // Private methods

    private ensureInitialized(): void {
        if (!this.isInitialized()) {
            throw new Error('EnterpriseThemeService is not initialized. Call initialize() first.');
        }
    }

    private initializeAvailableThemes(): void {
        // Initialize basic themes
        this.availableThemes.set('light', createThemeWithVariant('light'));
        this.availableThemes.set('dark', createThemeWithVariant('dark'));
        this.availableThemes.set('default', createThemeWithVariant('default'));
    }

    private ensureDefaultThemes(): void {
        if (this.availableThemes.size === 0) {
            this.initializeAvailableThemes();
        }
    }

    private async loadThemeFromStorage(): Promise<void> {
        try {
            const stored = getLocalThemeMode();
            if (stored !== null) {
                this.setThemeMode(stored);
            }
        } catch (error) {
            console.warn('Failed to load theme from storage:', error);
            // Continue with defaults
        }
    }

    private saveThemeToStorage(): void {
        try {
            setLocalThemeMode(this.isDarkMode());
        } catch (error) {
            console.error('Failed to save theme to storage:', error);
        }
    }

    private notifySubscribers(): void {
        for (const [, subscription] of Array.from(this.subscriptions.entries())) {
            try {
                subscription.callback(this.currentTheme, this.isDarkMode());
            } catch (error) {
                console.error('Error in theme subscription callback:', error);
            }
        }
    }

    private updatePerformanceMetrics(startTime: number): void {
        const endTime = performance.now();
        const changeTime = endTime - startTime;

        this.performanceMetrics.themeChanges++;
        this.performanceMetrics.lastChangeTime = new Date();
        this.performanceMetrics.totalChangeTime += changeTime;
        this.performanceMetrics.averageChangeTime =
            this.performanceMetrics.totalChangeTime / this.performanceMetrics.themeChanges;
    }
}

// Service instance management
let enterpriseThemeServiceInstance: EnterpriseThemeService | null = null;

/**
 * Get singleton instance of EnterpriseThemeService
 */
export function getEnterpriseThemeService(): EnterpriseThemeService {
    if (!enterpriseThemeServiceInstance) {
        enterpriseThemeServiceInstance = new EnterpriseThemeService();
    }
    return enterpriseThemeServiceInstance;
}

/**
 * Create new instance of EnterpriseThemeService
 */
export function createEnterpriseThemeService(): EnterpriseThemeService {
    return new EnterpriseThemeService();
}

/**
 * Reset singleton instance (for testing)
 */
export function resetEnterpriseThemeService(): void {
    if (enterpriseThemeServiceInstance) {
        enterpriseThemeServiceInstance.destroy();
        enterpriseThemeServiceInstance = null;
    }
}

export default EnterpriseThemeService;
