/**
 * Core Lazy Loading System
 *
 * Provides dynamic import utilities and lazy loading orchestration
 * for optimal bundle loading and performance optimization.
 */

import { useCallback, useEffect, useState } from 'react';

// Export prefetching system
export * from './prefetching';

// Export memory management system
export * from './memory';

// Export viewport loading system
export * from './viewport';

// Export idle time optimization system
export * from './idle';

// Type definitions for dynamic imports
type ImportResult<T = any> = Promise<T>;

// Dynamic import functions for authentication modules with explicit types
export const loadAuthBasic = (): ImportResult<typeof import('@quiet-space/core-auth-basic')> =>
    import('@quiet-space/core-auth-basic');

export const loadAuthMFA = (): ImportResult<typeof import('@quiet-space/core-auth-mfa')> =>
    import('@quiet-space/core-auth-mfa');

export const loadAuthProviders = (): ImportResult<typeof import('@quiet-space/core-auth-providers')> =>
    import('@quiet-space/core-auth-providers');

export const loadAuthSecurity = (): ImportResult<typeof import('@quiet-space/core-auth-security')> =>
    import('@quiet-space/core-auth-security');

// Dynamic import functions for other core modules with explicit types
export const loadTheming = (): ImportResult<typeof import('@quiet-space/core-theming')> =>
    import('@quiet-space/core-theming');

export const loadNetwork = (): ImportResult<typeof import('@quiet-space/core-network')> =>
    import('@quiet-space/core-network');

export const loadWebSocket = (): ImportResult<typeof import('@quiet-space/core-websocket')> =>
    import('@quiet-space/core-websocket');

export const loadDataService = (): ImportResult<typeof import('@quiet-space/core-data-service')> =>
    import('@quiet-space/core-data-service');

export const loadError = (): ImportResult<typeof import('@quiet-space/core-error')> =>
    import('@quiet-space/core-error');

export const loadStateManagement = (): ImportResult<typeof import('@quiet-space/core-state-management')> =>
    import('@quiet-space/core-state-management');

// Lazy loading orchestration class
export class LazyLoadingOrchestrator {
    private loadedModules = new Set<string>();
    private loadingPromises = new Map<string, Promise<any>>();

    /**
     * Load module on demand with caching
     */
    async loadModule<T>(moduleName: string, loader: () => Promise<T>): Promise<T> {
        // Return cached module if already loaded
        if (this.loadedModules.has(moduleName)) {
            const cached = this.loadingPromises.get(moduleName);
            if (cached) {
                return cached as Promise<T>;
            }
        }

        // Check if already loading
        if (this.loadingPromises.has(moduleName)) {
            return this.loadingPromises.get(moduleName) as Promise<T>;
        }

        // Start loading
        const loadingPromise = loader();
        this.loadingPromises.set(moduleName, loadingPromise);

        try {
            const module = await loadingPromise;
            this.loadedModules.add(moduleName);
            return module;
        } catch (error) {
            this.loadingPromises.delete(moduleName);
            throw error;
        }
    }

    /**
     * Preload critical modules
     */
    async preloadCriticalModules(): Promise<void> {
        const criticalModules = [
            'core-auth-basic',
            'core-theming',
            'core-error'
        ];

        await Promise.all(
            criticalModules.map(module => this.loadModule(module, () => import(`@quiet-space/${module}`)))
        );
    }

    /**
     * Load authentication modules on demand
     */
    async loadAuthentication(feature: 'basic' | 'mfa' | 'providers' | 'security' | 'all'): Promise<void> {
        const modules = {
            basic: () => this.loadModule('core-auth-basic', loadAuthBasic),
            mfa: () => this.loadModule('core-auth-mfa', loadAuthMFA),
            providers: () => this.loadModule('core-auth-providers', loadAuthProviders),
            security: () => this.loadModule('core-auth-security', loadAuthSecurity)
        };

        if (feature === 'all') {
            await Promise.all(Object.values(modules).map(loader => loader()));
        } else if (feature && modules[feature]) {
            await modules[feature]();
        }
    }

    /**
     * Get loading status
     */
    getLoadingStatus(): { loaded: string[], loading: string[] } {
        return {
            loaded: Array.from(this.loadedModules),
            loading: Array.from(this.loadingPromises.keys())
        };
    }

    /**
     * Clear module cache (for testing)
     */
    clearCache(): void {
        this.loadedModules.clear();
        this.loadingPromises.clear();
    }
}

// Lazy loading hooks for React integration
export const useLazyModule = <T>(moduleName: string, loader: () => Promise<T>) => {
    const [module, setModule] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const orchestrator = new LazyLoadingOrchestrator();

    useEffect(() => {
        if (module === null && !loading && !error) {
            setLoading(true);
            loader()
                .then(loadedModule => {
                    setModule(loadedModule);
                    setLoading(false);
                })
                .catch(err => {
                    setError(err);
                    setLoading(false);
                });
        }
    }, [moduleName, orchestrator]);

    return {
        module,
        loading,
        error,
        reload: () => {
            setModule(null);
            setError(null);
            setLoading(false);
        }
    };
};

/**
 * Hook for lazy loading authentication modules
 */
export const useLazyAuthentication = () => {
    const [loadingStatus, setLoadingStatus] = useState({
        loaded: [] as string[],
        loading: [] as string[]
    });

    const orchestrator = new LazyLoadingOrchestrator();

    const loadModule = useCallback(async (feature: 'basic' | 'mfa' | 'providers' | 'security') => {
        setLoadingStatus(prev => ({
            ...prev,
            loading: [...prev.loading, feature]
        }));

        try {
            await orchestrator.loadAuthentication(feature);
            setLoadingStatus(prev => ({
                ...prev,
                loading: prev.loading.filter(f => f !== feature),
                loaded: [...prev.loaded, feature]
            }));
        } catch (error) {
            setLoadingStatus(prev => ({
                ...prev,
                loading: prev.loading.filter(f => f !== feature)
            }));
            throw error;
        }
    }, [orchestrator]);

    const preloadCritical = useCallback(async () => {
        setLoadingStatus(prev => ({ ...prev, loading: ['critical'] }));
        await orchestrator.preloadCriticalModules();
        setLoadingStatus(prev => ({
            ...prev,
            loading: [],
            loaded: ['core-auth-basic', 'core-theming', 'core-error']
        }));
    }, [orchestrator]);

    return {
        loadingStatus,
        loadModule,
        preloadCritical,
        isLoaded: (module: string) => loadingStatus.loaded.includes(module),
        isLoading: (module: string) => loadingStatus.loading.includes(module)
    };
};

// Preloading strategies
export const PreloadingStrategies = {
    // Preload critical path modules immediately
    CRITICAL_PATH: 'critical-path',

    // Preload on user interaction
    ON_INTERACTION: 'on-interaction',

    // Preload on idle time
    ON_IDLE: 'on-idle',

    // Preload on network idle
    ON_NETWORK_IDLE: 'on-network-idle'
};

// Bundle size optimization utilities
export const BundleOptimizer = {
    /**
     * Calculate optimal loading order based on module dependencies
     */
    calculateLoadingOrder(modules: string[]): string[] {
        // Basic dependency graph
        const dependencies: Record<string, string[]> = {
            'core-auth-basic': [],
            'core-auth-mfa': ['core-auth-basic'],
            'core-auth-providers': ['core-auth-basic'],
            'core-auth-security': ['core-auth-basic'],
            'core-theming': [],
            'core-network': [],
            'core-websocket': [],
            'core-data-service': ['core-theming', 'core-network'],
            'core-error': [],
            'core-state-management': []
        };

        // Topological sort
        const sorted: string[] = [];
        const visited = new Set<string>();

        for (const module of modules) {
            if (!visited.has(module)) {
                visited.add(module);
                const deps = dependencies[module] || [];
                for (const dep of deps) {
                    if (!visited.has(dep)) {
                        sorted.push(...this.calculateLoadingOrder([dep]));
                    }
                }
                sorted.push(module);
            }
        }

        return sorted;
    },

    /**
     * Generate loading script for optimal bundle splitting
     */
    generateLoadingScript(modules: string[]): string {
        const loadingOrder = this.calculateLoadingOrder(modules);

        return `
// Optimized lazy loading script
(function() {
    const moduleCache = {};
    
    async function loadModule(name) {
        if (moduleCache[name]) {
            return moduleCache[name];
        }
        
        console.log('Loading module:', name);
        moduleCache[name] = await import('@quiet-space/' + name);
        return moduleCache[name];
    }
    
    // Preload critical modules
    const criticalModules = [${loadingOrder.map(m => `'${m}'`).join(', ')}];
    
    // Load on demand
    window.loadModule = loadModule;
    window.loadAuthentication = function(feature) {
        const modules = {
            basic: () => loadModule('core-auth-basic'),
            mfa: () => loadModule('core-auth-mfa'),
            providers: () => loadModule('core-auth-providers'),
            security: () => loadModule('core-auth-security'),
            all: () => Promise.all([
                loadModule('core-auth-basic'),
                loadModule('core-auth-mfa'),
                loadModule('core-auth-providers'),
                loadModule('core-auth-security')
            ])
        };
        
        return modules[feature] ? modules[feature]() : modules.all();
    };
})();
        `;
    }
};
