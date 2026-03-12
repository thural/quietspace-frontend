/**
 * React Hooks for Lazy Loading
 *
 * Provides React hooks for integrating lazy loading into components.
 */

import { useCallback, useEffect, useState } from 'react';
// Note: React imports are handled by the consuming application.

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
        const loadAuthBasic = () => import('@quiet-space/core-auth-basic');
        const loadAuthMFA = () => import('@quiet-space/core-auth-mfa');
        const loadAuthProviders = () => import('@quiet-space/core-auth-providers');
        const loadAuthSecurity = () => import('@quiet-space/core-auth-security');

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

/**
 * Hook for lazy loading any module
 */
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
    }, [moduleName, loader, orchestrator]);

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

    const loadModule = useCallback(async (feature: 'basic' | 'mfa' | 'providers' | 'security' | 'all') => {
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

/**
 * Hook for preloading strategy
 */
export const usePreloadingStrategy = (strategy: keyof typeof PreloadingStrategies) => {
    const [isPreloading, setIsPreloading] = useState(false);

    const startPreloading = useCallback(() => {
        setIsPreloading(true);
        // Implementation would depend on the strategy
        console.log(`Starting preloading strategy: ${strategy}`);
    }, [strategy]);

    return {
        isPreloading,
        startPreloading,
        stopPreloading: () => setIsPreloading(false)
    };
};
