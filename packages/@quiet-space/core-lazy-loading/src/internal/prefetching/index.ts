/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Intelligent Prefetching System
 *
 * Provides predictive module loading based on user behavior patterns,
 * network-aware prefetching, and smart cache management.
 */

import { loadAuthBasic, loadAuthMFA, loadAuthProviders, loadAuthSecurity } from '../index';

// Types for user interaction tracking
export interface UserAction {
    type: 'click' | 'hover' | 'scroll' | 'navigation' | 'form_submit';
    target: string;
    timestamp: number;
    context?: Record<string, any>;
}

// Prefetching strategies
export type PrefetchingStrategy =
    | 'hover-based'
    | 'scroll-based'
    | 'route-based'
    | 'interaction-based'
    | 'network-aware';

// Network quality levels
export type NetworkQuality = '4g' | '3g' | '2g' | 'slow-2g' | 'offline';

// Prefetching configuration
export interface PrefetchingConfig {
    strategy: PrefetchingStrategy;
    maxConcurrentPrefetches: number;
    prefetchDelay: number;
    networkThreshold: NetworkQuality;
    enablePredictiveLoading: boolean;
    cacheExpiryTime: number;
}

// Module prediction result
export interface ModulePrediction {
    modules: string[];
    confidence: number;
    reason: string;
    timestamp: number;
}

// Network quality detector
export class NetworkQualityDetector {
    private currentQuality: NetworkQuality = '4g';
    private listeners: ((quality: NetworkQuality) => void)[] = [];

    constructor() {
        this.detectNetworkQuality();
        this.setupNetworkListeners();
    }

    private detectNetworkQuality(): void {
        if ('connection' in navigator) {
            const connection = (navigator as any).connection;
            this.currentQuality = this.mapConnectionType(connection);
        } else {
            // Fallback detection using timing
            this.detectViaTiming();
        }
    }

    private mapConnectionType(connection: any): NetworkQuality {
        if (!connection) return '4g';

        const downlink = connection.downlink || 10;

        if (downlink < 0.1) return 'slow-2g';
        if (downlink < 0.3) return '2g';
        if (downlink < 1) return '3g';
        return '4g';
    }

    private async detectViaTiming(): Promise<void> {
        const startTime = Date.now();
        try {
            await fetch('/api/health', { method: 'HEAD' });
            const duration = Date.now() - startTime;

            if (duration > 5000) this.currentQuality = 'slow-2g';
            else if (duration > 2000) this.currentQuality = '2g';
            else if (duration > 1000) this.currentQuality = '3g';
            else this.currentQuality = '4g';
        } catch {
            this.currentQuality = 'offline';
        }
    }

    private setupNetworkListeners(): void {
        if ('connection' in navigator) {
            const connection = (navigator as any).connection;
            connection.addEventListener('change', () => {
                const newQuality = this.mapConnectionType(connection);
                if (newQuality !== this.currentQuality) {
                    this.currentQuality = newQuality;
                    this.notifyListeners(newQuality);
                }
            });
        }

        window.addEventListener('online', () => {
            this.detectNetworkQuality();
        });

        window.addEventListener('offline', () => {
            this.currentQuality = 'offline';
            this.notifyListeners('offline');
        });
    }

    private notifyListeners(quality: NetworkQuality): void {
        this.listeners.forEach(listener => listener(quality));
    }

    getQuality(): NetworkQuality {
        return this.currentQuality;
    }

    addListener(listener: (quality: NetworkQuality) => void): void {
        this.listeners.push(listener);
    }

    removeListener(listener: (quality: NetworkQuality) => void): void {
        const index = this.listeners.indexOf(listener);
        if (index > -1) {
            this.listeners.splice(index, 1);
        }
    }
}

// User behavior analyzer
export class UserBehaviorAnalyzer {
    private actions: UserAction[] = [];
    private patterns: Map<string, number> = new Map();
    private maxActions = 1000;

    trackAction(action: UserAction): void {
        this.actions.push(action);
        this.updatePatterns(action);
        this.cleanupOldActions();
    }

    private updatePatterns(action: UserAction): void {
        const key = `${action.type}:${action.target}`;
        this.patterns.set(key, (this.patterns.get(key) || 0) + 1);
    }

    private cleanupOldActions(): void {
        if (this.actions.length > this.maxActions) {
            this.actions = this.actions.slice(-this.maxActions);
        }
    }

    predictNextModules(): ModulePrediction {
        const recentActions = this.actions.slice(-10);
        const predictions: string[] = [];
        let totalConfidence = 0;

        // Analyze recent patterns
        for (const action of recentActions) {
            const prediction = this.getPredictionForAction(action);
            if (prediction.modules.length > 0) {
                predictions.push(...prediction.modules);
                totalConfidence += prediction.confidence;
            }
        }

        // Remove duplicates and calculate average confidence
        const uniqueModules = [...new Set(predictions)];
        const avgConfidence = uniqueModules.length > 0 ? totalConfidence / uniqueModules.length : 0;

        return {
            modules: uniqueModules,
            confidence: Math.min(avgConfidence, 1),
            reason: 'Based on recent user interactions',
            timestamp: Date.now()
        };
    }

    private getPredictionForAction(action: UserAction): ModulePrediction {
        const predictions: Record<string, string[]> = {
            'click:login-button': ['core-auth-basic', 'core-auth-providers'],
            'click:register-button': ['core-auth-basic', 'core-auth-mfa'],
            'click:social-login': ['core-auth-providers'],
            'click:mfa-setup': ['core-auth-mfa'],
            'hover:auth-menu': ['core-auth-basic', 'core-auth-providers'],
            'navigation:/auth': ['core-auth-basic', 'core-auth-providers'],
            'navigation:/profile': ['core-auth-security'],
            'form_submit:login': ['core-auth-security'],
            'form_submit:register': ['core-auth-mfa']
        };

        const key = `${action.type}:${action.target}`;
        const modules = predictions[key] || [];

        return {
            modules,
            confidence: this.calculateConfidence(key),
            reason: `Pattern match for ${key}`,
            timestamp: Date.now()
        };
    }

    private calculateConfidence(key: string): number {
        const frequency = this.patterns.get(key) || 0;
        const totalActions = this.actions.length;
        return totalActions > 0 ? Math.min(frequency / totalActions, 1) : 0;
    }

    getPatterns(): Map<string, number> {
        return new Map(this.patterns);
    }
}

// Prefetching cache
export class PrefetchingCache {
    private cache = new Map<string, { module: any; timestamp: number; expiry: number }>();
    private maxCacheSize = 50;
    private defaultExpiry = 10 * 60 * 1000; // 10 minutes

    set(key: string, module: any, expiry?: number): void {
        // Remove oldest entries if cache is full
        if (this.cache.size >= this.maxCacheSize) {
            const oldestKey = this.cache.keys().next().value;
            if (oldestKey) {
                this.cache.delete(oldestKey);
            }
        }

        this.cache.set(key, {
            module,
            timestamp: Date.now(),
            expiry: expiry || (Date.now() + this.defaultExpiry)
        });
    }

    get(key: string): any | null {
        const cached = this.cache.get(key);
        if (!cached) return null;

        // Check if cache entry has expired
        if (Date.now() > cached.expiry) {
            this.cache.delete(key);
            return null;
        }

        // Move to end (LRU behavior)
        const value = cached.module;
        this.cache.delete(key);
        this.cache.set(key, cached);

        return value;
    }

    has(key: string): boolean {
        const cached = this.cache.get(key);
        if (!cached) return false;

        // Check expiry
        if (Date.now() > cached.expiry) {
            this.cache.delete(key);
            return false;
        }

        return true;
    }

    clear(): void {
        this.cache.clear();
    }

    cleanup(): void {
        const now = Date.now();
        for (const [key, cached] of this.cache.entries()) {
            if (now > cached.expiry) {
                this.cache.delete(key);
            }
        }
    }

    getStats(): { size: number; hitRate: number } {
        return {
            size: this.cache.size,
            hitRate: 0 // Would need tracking to implement
        };
    }
}

// Main prefetching engine
export class PrefetchingEngine {
    private config: PrefetchingConfig;
    private networkDetector: NetworkQualityDetector;
    private behaviorAnalyzer: UserBehaviorAnalyzer;
    private cache: PrefetchingCache;
    private activePrefetches = new Set<string>();
    private prefetchQueue: string[] = [];
    private isProcessing = false;

    constructor(config: Partial<PrefetchingConfig> = {}) {
        this.config = {
            strategy: 'interaction-based',
            maxConcurrentPrefetches: 3,
            prefetchDelay: 500,
            networkThreshold: '3g',
            enablePredictiveLoading: true,
            cacheExpiryTime: 10 * 60 * 1000,
            ...config
        };

        this.networkDetector = new NetworkQualityDetector();
        this.behaviorAnalyzer = new UserBehaviorAnalyzer();
        this.cache = new PrefetchingCache();

        this.setupEventListeners();
        this.startPeriodicCleanup();
    }

    private setupEventListeners(): void {
        // Track user interactions
        document.addEventListener('click', this.handleClick.bind(this));
        document.addEventListener('mouseover', this.handleHover.bind(this));
        window.addEventListener('scroll', this.handleScroll.bind(this));
        window.addEventListener('popstate', this.handleNavigation.bind(this));

        // Network quality changes
        this.networkDetector.addListener(this.handleNetworkChange.bind(this));
    }

    private handleClick = (event: MouseEvent): void => {
        const target = (event.target as HTMLElement).closest('[data-prefetch-target]');
        if (target) {
            const targetId = target.getAttribute('data-prefetch-target') || 'unknown';
            this.trackUserAction({
                type: 'click',
                target: targetId,
                timestamp: Date.now()
            });
        }
    };

    private handleHover = (event: MouseEvent): void => {
        const target = (event.target as HTMLElement).closest('[data-prefetch-target]');
        if (target) {
            const targetId = target.getAttribute('data-prefetch-target') || 'unknown';
            this.trackUserAction({
                type: 'hover',
                target: targetId,
                timestamp: Date.now()
            });
        }
    };

    private handleScroll = (): void => {
        // Throttle scroll events
        if (!this.scrollThrottled) {
            this.scrollThrottled = true;
            setTimeout(() => {
                this.trackUserAction({
                    type: 'scroll',
                    target: 'viewport',
                    timestamp: Date.now()
                });
                this.scrollThrottled = false;
            }, 100);
        }
    };

    private handleNavigation = (): void => {
        this.trackUserAction({
            type: 'navigation',
            target: window.location.pathname,
            timestamp: Date.now()
        });
    };

    private handleNetworkChange = (quality: NetworkQuality): void => {
        if (!this.isNetworkQualityAcceptable(quality)) {
            this.pausePrefetching();
        } else {
            this.resumePrefetching();
        }
    };

    private scrollThrottled = false;

    trackUserAction(action: UserAction): void {
        this.behaviorAnalyzer.trackAction(action);

        if (this.config.enablePredictiveLoading) {
            this.triggerPredictivePrefetching();
        }
    }

    predictNextModules(): ModulePrediction {
        return this.behaviorAnalyzer.predictNextModules();
    }

    async prefetchModules(modules: string[]): Promise<void> {
        if (!this.shouldPrefetch()) {
            return;
        }

        // Filter out already cached modules
        const uncachedModules = modules.filter(module => !this.cache.has(module));

        if (uncachedModules.length === 0) {
            return;
        }

        // Add to queue
        this.prefetchQueue.push(...uncachedModules);
        this.processQueue();
    }

    private shouldPrefetch(): boolean {
        const networkQuality = this.networkDetector.getQuality();
        return this.isNetworkQualityAcceptable(networkQuality);
    }

    private isNetworkQualityAcceptable(quality: NetworkQuality): boolean {
        const qualityOrder = ['4g', '3g', '2g', 'slow-2g', 'offline'];
        const thresholdIndex = qualityOrder.indexOf(this.config.networkThreshold);
        const currentIndex = qualityOrder.indexOf(quality);
        return currentIndex <= thresholdIndex;
    }

    private async processQueue(): Promise<void> {
        if (this.isProcessing || this.prefetchQueue.length === 0) {
            return;
        }

        this.isProcessing = true;

        while (this.prefetchQueue.length > 0 && this.activePrefetches.size < this.config.maxConcurrentPrefetches) {
            const module = this.prefetchQueue.shift();
            if (module && !this.activePrefetches.has(module)) {
                this.prefetchModule(module);
            }
        }

        this.isProcessing = false;
    }

    private async prefetchModule(moduleName: string): Promise<void> {
        this.activePrefetches.add(moduleName);

        try {
            const loader = this.getLoaderForModule(moduleName);
            if (!loader) {
                console.warn(`No loader found for module: ${moduleName}`);
                return;
            }

            // Add delay to avoid interfering with primary loading
            await new Promise(resolve => setTimeout(resolve, this.config.prefetchDelay));

            const module = await loader();
            this.cache.set(moduleName, module, Date.now() + this.config.cacheExpiryTime);

            console.debug(`Prefetched module: ${moduleName}`);
        } catch (error) {
            console.warn(`Failed to prefetch module ${moduleName}:`, error);
        } finally {
            this.activePrefetches.delete(moduleName);

            // Process next items in queue
            if (this.prefetchQueue.length > 0) {
                this.processQueue();
            }
        }
    }

    private getLoaderForModule(moduleName: string): (() => Promise<any>) | null {
        const loaders: Record<string, () => Promise<any>> = {
            'core-auth-basic': loadAuthBasic,
            'core-auth-mfa': loadAuthMFA,
            'core-auth-providers': loadAuthProviders,
            'core-auth-security': loadAuthSecurity
        };

        return loaders[moduleName] || null;
    }

    private triggerPredictivePrefetching(): void {
        const prediction = this.predictNextModules();

        if (prediction.confidence > 0.5) { // Only prefetch if confidence is high enough
            setTimeout(() => {
                this.prefetchModules(prediction.modules);
            }, 100); // Small delay to avoid immediate prefetching
        }
    }

    private pausePrefetching(): void {
        // Clear queue but keep active prefetches
        this.prefetchQueue = [];
    }

    private resumePrefetching(): void {
        // Resume processing if there are queued items
        if (this.prefetchQueue.length > 0) {
            this.processQueue();
        }
    }

    private startPeriodicCleanup(): void {
        setInterval(() => {
            this.cache.cleanup();
        }, 5 * 60 * 1000); // Cleanup every 5 minutes
    }

    configureStrategy(strategy: PrefetchingStrategy): void {
        this.config.strategy = strategy;
        this.updateStrategyImplementation();
    }

    private updateStrategyImplementation(): void {
        // Update behavior based on strategy
        switch (this.config.strategy) {
            case 'hover-based':
                this.config.prefetchDelay = 200;
                break;
            case 'scroll-based':
                this.config.prefetchDelay = 1000;
                break;
            case 'route-based':
                this.config.prefetchDelay = 500;
                break;
            case 'interaction-based':
                this.config.prefetchDelay = 500;
                break;
            case 'network-aware':
                this.config.prefetchDelay = this.getNetworkBasedDelay();
                break;
        }
    }

    private getNetworkBasedDelay(): number {
        const quality = this.networkDetector.getQuality();
        const delays: Record<NetworkQuality, number> = {
            '4g': 200,
            '3g': 500,
            '2g': 1000,
            'slow-2g': 2000,
            'offline': 0
        };
        return delays[quality] || 500;
    }

    getStats(): {
        cache: { size: number; hitRate: number };
        network: NetworkQuality;
        activePrefetches: number;
        queuedPrefetches: number;
        patterns: Map<string, number>;
    } {
        return {
            cache: this.cache.getStats(),
            network: this.networkDetector.getQuality(),
            activePrefetches: this.activePrefetches.size,
            queuedPrefetches: this.prefetchQueue.length,
            patterns: this.behaviorAnalyzer.getPatterns()
        };
    }

    clearCache(): void {
        this.cache.clear();
        this.prefetchQueue = [];
    }
}

// Export singleton instance
export const prefetchingEngine = new PrefetchingEngine();

// Export utilities
export const createPrefetchingEngine = (config?: Partial<PrefetchingConfig>) => {
    return new PrefetchingEngine(config);
};
