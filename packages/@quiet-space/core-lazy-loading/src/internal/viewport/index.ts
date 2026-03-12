/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Viewport-Based Lazy Loading System
 *
 * Provides Intersection Observer integration for loading modules
 * when they come into viewport, with progressive loading strategies.
 */

import { useEffect, useRef, useState } from 'react';

// Viewport loading configuration
export interface ViewportConfig {
    rootMargin?: string;
    threshold?: number | number[];
    delay?: number;
    preloadDistance?: number;
    enablePreloading?: boolean;
}

// Loading state for viewport-based loading
export interface ViewportLoadingState<T> {
    module: T | null;
    loading: boolean;
    error: Error | null;
    inViewport: boolean;
    loaded: boolean;
}

// Intersection Observer entry with additional metadata
interface ViewportEntry {
    target: Element;
    isIntersecting: boolean;
    intersectionRatio: number;
    boundingClientRect: DOMRectReadOnly;
    time: number;
}

// Module loader function type
export type ModuleLoader<T> = () => Promise<T>;

// Viewport-based loader class
export class ViewportLoader {
    protected observer: IntersectionObserver | null = null;
    protected entries = new Map<Element, ViewportEntry>();
    protected loaders = new Map<Element, ModuleLoader<any>>();
    protected configs = new Map<Element, ViewportConfig>();
    protected loadingStates = new Map<Element, any>();
    protected isSupported = false;

    constructor() {
        this.isSupported = this.checkIntersectionObserverSupport();
        if (this.isSupported) {
            this.setupObserver();
        }
    }

    private checkIntersectionObserverSupport(): boolean {
        return (
            'IntersectionObserver' in window &&
            'IntersectionObserverEntry' in window
        );
    }

    private setupObserver(): void {
        if (!this.isSupported) return;

        this.observer = new IntersectionObserver(
            this.handleIntersection.bind(this),
            {
                rootMargin: '50px',
                threshold: [0, 0.1, 0.5, 1]
            }
        );
    }

    private handleIntersection = (entries: IntersectionObserverEntry[]): void => {
        entries.forEach(entry => {
            const viewportEntry: ViewportEntry = {
                target: entry.target,
                isIntersecting: entry.isIntersecting,
                intersectionRatio: entry.intersectionRatio,
                boundingClientRect: entry.boundingClientRect,
                time: entry.time
            };

            this.entries.set(entry.target, viewportEntry);

            if (entry.isIntersecting) {
                this.loadModuleForElement(entry.target);
            }
        });
    };

    private async loadModuleForElement(element: Element): Promise<void> {
        const loader = this.loaders.get(element);
        const config = this.configs.get(element);

        if (!loader || this.loadingStates.has(element)) {
            return;
        }

        // Set loading state
        this.loadingStates.set(element, { loading: true });

        try {
            // Add delay if configured
            if (config?.delay && config.delay > 0) {
                await new Promise(resolve => setTimeout(resolve, config.delay));
            }

            const module = await loader();
            this.loadingStates.set(element, {
                module,
                loading: false,
                error: null,
                loaded: true
            });

            // Stop observing once loaded
            this.unobserveElement(element);
        } catch (error) {
            this.loadingStates.set(element, {
                module: null,
                loading: false,
                error: error instanceof Error ? error : new Error(String(error)),
                loaded: false
            });
        }
    }

    observeElement<T>(
        element: Element,
        loader: ModuleLoader<T>,
        config: ViewportConfig = {}
    ): void {
        if (!this.isSupported) {
            // Fallback: load immediately
            this.loadModuleForElement(element);
            return;
        }

        this.loaders.set(element, loader);
        this.configs.set(element, {
            rootMargin: '50px',
            threshold: 0.1,
            delay: 0,
            preloadDistance: 100,
            enablePreloading: true,
            ...config
        });

        this.observer?.observe(element);
    }

    unobserveElement(element: Element): void {
        this.observer?.unobserve(element);
        this.entries.delete(element);
        this.loaders.delete(element);
        this.configs.delete(element);
    }

    getLoadingState<T>(element: Element): ViewportLoadingState<T> | null {
        return this.loadingStates.get(element) || null;
    }

    isInViewport(element: Element): boolean {
        const entry = this.entries.get(element);
        return entry?.isIntersecting || false;
    }

    updateConfig(element: Element, config: Partial<ViewportConfig>): void {
        const currentConfig = this.configs.get(element);
        if (currentConfig) {
            this.configs.set(element, { ...currentConfig, ...config });
        }
    }

    destroy(): void {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
        this.entries.clear();
        this.loaders.clear();
        this.configs.clear();
        this.loadingStates.clear();
    }

    getStats(): {
        observedElements: number;
        loadedModules: number;
        loadingModules: number;
        failedModules: number;
    } {
        let loaded = 0;
        let loading = 0;
        let failed = 0;

        for (const state of this.loadingStates.values()) {
            if (state.loaded) loaded++;
            else if (state.loading) loading++;
            else if (state.error) failed++;
        }

        return {
            observedElements: this.entries.size,
            loadedModules: loaded,
            loadingModules: loading,
            failedModules: failed
        };
    }
}

// React hook for viewport-based loading
export function useViewportLoader<T>(
    elementRef: RefObject<Element>,
    loader: ModuleLoader<T>,
    config: ViewportConfig = {}
): ViewportLoadingState<T> {
    const [state, setState] = useState<ViewportLoadingState<T>>({
        module: null,
        loading: false,
        error: null,
        inViewport: false,
        loaded: false
    });

    const viewportLoaderRef = useRef<ViewportLoader | null>(null);
    const elementRefCurrent = elementRef.current;

    // Initialize viewport loader
    useEffect(() => {
        if (!viewportLoaderRef.current) {
            viewportLoaderRef.current = new ViewportLoader();
        }

        return () => {
            if (viewportLoaderRef.current) {
                viewportLoaderRef.current.destroy();
                viewportLoaderRef.current = null;
            }
        };
    }, []);

    // Observe element when ref changes
    useEffect(() => {
        const viewportLoaderInstance = viewportLoaderRef.current;
        const element = elementRefCurrent;

        if (!viewportLoaderInstance || !element) return;

        viewportLoaderInstance.observeElement(element, loader, config);

        // Set up state monitoring
        const checkState = () => {
            const loadingState = viewportLoaderInstance.getLoadingState<T>(element);
            const inViewport = viewportLoaderInstance.isInViewport(element);

            if (loadingState) {
                setState({
                    ...loadingState,
                    inViewport
                });
            }
        };

        // Check state immediately
        checkState();

        // Set up interval to check state changes
        const interval = setInterval(checkState, 100);

        return () => {
            clearInterval(interval);
            viewportLoaderInstance.unobserveElement(element);
        };
    }, [elementRefCurrent, loader, config]);

    return state;
}

// Enhanced viewport loader with preloading
export class EnhancedViewportLoader extends ViewportLoader {
    private preloadObserver: IntersectionObserver | null = null;
    private preloadEntries = new Map<Element, ViewportEntry>();
    private preloadDistance = 200;

    constructor() {
        super();
        this.setupPreloadObserver();
    }

    private setupPreloadObserver(): void {
        if (!this.isSupported) return;

        this.preloadObserver = new IntersectionObserver(
            this.handlePreloadIntersection.bind(this),
            {
                rootMargin: `${this.preloadDistance}px`,
                threshold: 0
            }
        );
    }

    private handlePreloadIntersection = (entries: IntersectionObserverEntry[]): void => {
        entries.forEach(entry => {
            const viewportEntry: ViewportEntry = {
                target: entry.target,
                isIntersecting: entry.isIntersecting,
                intersectionRatio: entry.intersectionRatio,
                boundingClientRect: entry.boundingClientRect,
                time: entry.time
            };

            this.preloadEntries.set(entry.target, viewportEntry);

            if (entry.isIntersecting) {
                this.preloadModuleForElement(entry.target);
            }
        });
    };

    private async preloadModuleForElement(element: Element): Promise<void> {
        const loader = this.loaders.get(element);
        const config = this.configs.get(element);

        if (!loader || !config?.enablePreloading || this.loadingStates.has(element)) {
            return;
        }

        // Preload with lower priority
        try {
            // Add small delay to avoid interfering with primary loading
            await new Promise(resolve => setTimeout(resolve, 100));

            const module = await loader();

            // Cache the preloaded module but don't mark as loaded
            this.loadingStates.set(element, {
                module,
                loading: false,
                error: null,
                loaded: false // Still mark as not loaded until viewport
            });

            console.debug(`Preloaded module for element:`, element);
        } catch (error) {
            console.warn(`Failed to preload module:`, error);
        }
    }

    observeElement<T>(
        element: Element,
        loader: ModuleLoader<T>,
        config: ViewportConfig = {}
    ): void {
        super.observeElement(element, loader, config);

        // Also observe for preloading if enabled
        if (config.enablePreloading && this.preloadObserver) {
            this.preloadObserver.observe(element);
        }
    }

    unobserveElement(element: Element): void {
        super.unobserveElement(element);
        this.preloadObserver?.unobserve(element);
        this.preloadEntries.delete(element);
    }

    setPreloadDistance(distance: number): void {
        this.preloadDistance = distance;

        // Recreate preload observer with new distance
        if (this.preloadObserver) {
            this.preloadObserver.disconnect();
            this.setupPreloadObserver();
        }
    }

    destroy(): void {
        super.destroy();
        if (this.preloadObserver) {
            this.preloadObserver.disconnect();
            this.preloadObserver = null;
        }
        this.preloadEntries.clear();
    }

    getPreloadStats(): {
        preloadedElements: number;
        preloadDistance: number;
    } {
        return {
            preloadedElements: this.preloadEntries.size,
            preloadDistance: this.preloadDistance
        };
    }
}

// Utility functions
export const createViewportLoader = (): ViewportLoader => {
    return new ViewportLoader();
};

export const createEnhancedViewportLoader = (): EnhancedViewportLoader => {
    return new EnhancedViewportLoader();
};

// React hook for enhanced viewport loading
export function useEnhancedViewportLoader<T>(
    elementRef: RefObject<Element>,
    loader: ModuleLoader<T>,
    config: ViewportConfig = {}
): ViewportLoadingState<T> {
    const [state, setState] = useState<ViewportLoadingState<T>>({
        module: null,
        loading: false,
        error: null,
        inViewport: false,
        loaded: false
    });

    const viewportLoaderRef = useRef<EnhancedViewportLoader | null>(null);
    const elementRefCurrent = elementRef.current;

    // Initialize enhanced viewport loader
    useEffect(() => {
        if (!viewportLoaderRef.current) {
            viewportLoaderRef.current = new EnhancedViewportLoader();
        }

        return () => {
            if (viewportLoaderRef.current) {
                viewportLoaderRef.current.destroy();
                viewportLoaderRef.current = null;
            }
        };
    }, []);

    // Observe element when ref changes
    useEffect(() => {
        const viewportLoaderInstance = viewportLoaderRef.current;
        const element = elementRefCurrent;

        if (!viewportLoaderInstance || !element) return;

        viewportLoaderInstance.observeElement(element, loader, config);

        // Set up state monitoring
        const checkState = () => {
            const loadingState = viewportLoaderInstance.getLoadingState<T>(element);
            const inViewport = viewportLoaderInstance.isInViewport(element);

            if (loadingState) {
                setState({
                    ...loadingState,
                    inViewport
                });
            }
        };

        // Check state immediately
        checkState();

        // Set up interval to check state changes
        const interval = setInterval(checkState, 100);

        return () => {
            clearInterval(interval);
            viewportLoaderInstance.unobserveElement(element);
        };
    }, [elementRefCurrent, loader, config]);

    return state;
}

// Type helper for React refs
type RefObject<T> = React.RefObject<T>;

// Export singleton instances
export const viewportLoader = createViewportLoader();
export const enhancedViewportLoader = createEnhancedViewportLoader();
