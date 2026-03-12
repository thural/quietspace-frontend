/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Memory Management System
 *
 * Provides intelligent module unloading, memory monitoring,
 * and cache management for optimal memory usage.
 */

// Memory metrics interface
export interface MemoryMetrics {
    usedJSHeapSize: number;
    totalJSHeapSize: number;
    jsHeapSizeLimit: number;
    timestamp: number;
    moduleCount: number;
    cacheSize: number;
}

// Memory pressure levels
export type MemoryPressureLevel = 'low' | 'medium' | 'high' | 'critical';

// Memory threshold configuration
export interface MemoryThresholds {
    low: number;      // 70% of heap limit
    medium: number;   // 80% of heap limit
    high: number;     // 90% of heap limit
    critical: number; // 95% of heap limit
}

// Module eviction policy
export type EvictionPolicy = 'lru' | 'lfu' | 'fifo' | 'random';

// Cache entry metadata
interface CacheEntry<T> {
    module: T;
    timestamp: number;
    lastAccessed: number;
    accessCount: number;
    size: number;
    priority: number;
}

// Memory monitor
export class MemoryMonitor {
    private thresholds: MemoryThresholds;
    private listeners: ((level: MemoryPressureLevel, metrics: MemoryMetrics) => void)[] = [];
    private monitoringInterval: NodeJS.Timeout | null = null;
    private isMonitoring = false;

    constructor(thresholds?: Partial<MemoryThresholds>) {
        const heapLimit = this.getHeapLimit();
        this.thresholds = {
            low: heapLimit * 0.7,
            medium: heapLimit * 0.8,
            high: heapLimit * 0.9,
            critical: heapLimit * 0.95,
            ...thresholds
        };
    }

    private getHeapLimit(): number {
        return (performance as any).memory?.jsHeapSizeLimit || 1024 * 1024 * 1024; // 1GB default
    }

    getCurrentMetrics(moduleCount: number = 0, cacheSize: number = 0): MemoryMetrics {
        const memory = (performance as any).memory;
        return {
            usedJSHeapSize: memory?.usedJSHeapSize || 0,
            totalJSHeapSize: memory?.totalJSHeapSize || 0,
            jsHeapSizeLimit: memory?.jsHeapSizeLimit || this.getHeapLimit(),
            timestamp: Date.now(),
            moduleCount,
            cacheSize
        };
    }

    getMemoryPressureLevel(metrics: MemoryMetrics): MemoryPressureLevel {
        const usage = metrics.usedJSHeapSize;

        if (usage >= this.thresholds.critical) return 'critical';
        if (usage >= this.thresholds.high) return 'high';
        if (usage >= this.thresholds.medium) return 'medium';
        return 'low';
    }

    startMonitoring(intervalMs: number = 5000): void {
        if (this.isMonitoring) return;

        this.isMonitoring = true;
        this.monitoringInterval = setInterval(() => {
            const metrics = this.getCurrentMetrics();
            const level = this.getMemoryPressureLevel(metrics);

            this.listeners.forEach(listener => listener(level, metrics));
        }, intervalMs);
    }

    stopMonitoring(): void {
        if (this.monitoringInterval) {
            clearInterval(this.monitoringInterval);
            this.monitoringInterval = null;
        }
        this.isMonitoring = false;
    }

    addListener(listener: (level: MemoryPressureLevel, metrics: MemoryMetrics) => void): void {
        this.listeners.push(listener);
    }

    removeListener(listener: (level: MemoryPressureLevel, metrics: MemoryMetrics) => void): void {
        const index = this.listeners.indexOf(listener);
        if (index > -1) {
            this.listeners.splice(index, 1);
        }
    }

    isMemoryPressureHigh(metrics?: MemoryMetrics): boolean {
        const currentMetrics = metrics || this.getCurrentMetrics();
        const level = this.getMemoryPressureLevel(currentMetrics);
        return level === 'high' || level === 'critical';
    }

    updateThresholds(thresholds: Partial<MemoryThresholds>): void {
        this.thresholds = { ...this.thresholds, ...thresholds };
    }
}

// LRU Cache with memory management
export class MemoryManagedCache<T> {
    private cache = new Map<string, CacheEntry<T>>();
    private maxSize: number;
    private maxMemoryUsage: number;
    private evictionPolicy: EvictionPolicy;
    private currentMemoryUsage = 0;
    private memoryMonitor: MemoryMonitor;

    constructor(
        maxSize: number = 50,
        maxMemoryUsage: number = 50 * 1024 * 1024, // 50MB
        evictionPolicy: EvictionPolicy = 'lru'
    ) {
        this.maxSize = maxSize;
        this.maxMemoryUsage = maxMemoryUsage;
        this.evictionPolicy = evictionPolicy;
        this.memoryMonitor = new MemoryMonitor();

        // Listen to memory pressure events
        this.memoryMonitor.addListener((level) => {
            if (level === 'high' || level === 'critical') {
                this.handleMemoryPressure(level);
            }
        });

        this.memoryMonitor.startMonitoring();
    }

    set(key: string, module: T, size: number = this.estimateModuleSize(module), priority: number = 1): void {
        // Check if module already exists
        if (this.cache.has(key)) {
            this.updateAccess(key);
            return;
        }

        // Check memory constraints
        if (this.shouldEvict(size)) {
            this.evictModules(size);
        }

        const entry: CacheEntry<T> = {
            module,
            timestamp: Date.now(),
            lastAccessed: Date.now(),
            accessCount: 1,
            size,
            priority
        };

        this.cache.set(key, entry);
        this.currentMemoryUsage += size;
    }

    get(key: string): T | null {
        const entry = this.cache.get(key);
        if (!entry) return null;

        // Update access information
        entry.lastAccessed = Date.now();
        entry.accessCount++;

        return entry.module;
    }

    has(key: string): boolean {
        return this.cache.has(key);
    }

    delete(key: string): boolean {
        const entry = this.cache.get(key);
        if (!entry) return false;

        this.currentMemoryUsage -= entry.size;
        return this.cache.delete(key);
    }

    private updateAccess(key: string): void {
        const entry = this.cache.get(key);
        if (entry) {
            entry.lastAccessed = Date.now();
            entry.accessCount++;
        }
    }

    private shouldEvict(newModuleSize: number): boolean {
        return (
            this.cache.size >= this.maxSize ||
            this.currentMemoryUsage + newModuleSize > this.maxMemoryUsage
        );
    }

    private evictModules(requiredSpace: number): void {
        const entries = Array.from(this.cache.entries());
        let freedSpace = 0;

        while (freedSpace < requiredSpace && entries.length > 0) {
            const keyToRemove = this.selectEvictionCandidate(entries);
            const entry = this.cache.get(keyToRemove);

            if (entry) {
                freedSpace += entry.size;
                this.currentMemoryUsage -= entry.size;
                this.cache.delete(keyToRemove);

                // Remove from entries array
                const index = entries.findIndex(([key]) => key === keyToRemove);
                if (index > -1) {
                    entries.splice(index, 1);
                }
            }
        }
    }

    private selectEvictionCandidate(entries: [string, CacheEntry<T>][]): string {
        switch (this.evictionPolicy) {
            case 'lru':
                return this.selectLRU(entries);
            case 'lfu':
                return this.selectLFU(entries);
            case 'fifo':
                return this.selectFIFO(entries);
            case 'random':
                return this.selectRandom(entries);
            default:
                return this.selectLRU(entries);
        }
    }

    private selectLRU(entries: [string, CacheEntry<T>][]): string {
        return entries.reduce((oldest, [key, entry]) => {
            const oldestEntry = this.cache.get(oldest[0])!;
            return entry.lastAccessed < oldestEntry.lastAccessed ? [key, entry] : oldest;
        }, entries[0])[0];
    }

    private selectLFU(entries: [string, CacheEntry<T>][]): string {
        return entries.reduce((least, [key, entry]) => {
            const leastEntry = this.cache.get(least[0])!;
            return entry.accessCount < leastEntry.accessCount ? [key, entry] : least;
        }, entries[0])[0];
    }

    private selectFIFO(entries: [string, CacheEntry<T>][]): string {
        return entries.reduce((oldest, [key, entry]) => {
            const oldestEntry = this.cache.get(oldest[0])!;
            return entry.timestamp < oldestEntry.timestamp ? [key, entry] : oldest;
        }, entries[0])[0];
    }

    private selectRandom(entries: [string, CacheEntry<T>][]): string {
        const randomIndex = Math.floor(Math.random() * entries.length);
        return entries[randomIndex][0];
    }

    private handleMemoryPressure(level: MemoryPressureLevel): void {
        if (level === 'critical') {
            // Aggressive eviction for critical memory pressure
            this.aggressiveEviction();
        } else if (level === 'high') {
            // Moderate eviction for high memory pressure
            this.moderateEviction();
        }
    }

    private aggressiveEviction(): void {
        // Evict 50% of cache
        const targetSize = Math.floor(this.cache.size * 0.5);
        while (this.cache.size > targetSize) {
            const entries = Array.from(this.cache.entries());
            const keyToRemove = this.selectEvictionCandidate(entries);
            this.delete(keyToRemove);
        }
    }

    private moderateEviction(): void {
        // Evict 25% of cache
        const targetSize = Math.floor(this.cache.size * 0.75);
        while (this.cache.size > targetSize) {
            const entries = Array.from(this.cache.entries());
            const keyToRemove = this.selectEvictionCandidate(entries);
            this.delete(keyToRemove);
        }
    }

    private estimateModuleSize(module: T): number {
        // Rough estimation - in practice, you might want more sophisticated sizing
        try {
            const jsonString = JSON.stringify(module);
            return jsonString.length * 2; // Approximate byte size
        } catch {
            return 1024; // 1KB default for unserializable objects
        }
    }

    getStats(): {
        size: number;
        memoryUsage: number;
        maxMemoryUsage: number;
        hitRate: number;
        evictionPolicy: EvictionPolicy;
    } {
        return {
            size: this.cache.size,
            memoryUsage: this.currentMemoryUsage,
            maxMemoryUsage: this.maxMemoryUsage,
            hitRate: 0, // Would need tracking to implement
            evictionPolicy: this.evictionPolicy
        };
    }

    clear(): void {
        this.cache.clear();
        this.currentMemoryUsage = 0;
    }

    cleanup(): void {
        this.memoryMonitor.stopMonitoring();
    }
}

// Module manager with memory management
export class ModuleManager {
    private cache: MemoryManagedCache<any>;
    private memoryMonitor: MemoryMonitor;
    private loadedModules = new Set<string>();
    private cleanupCallbacks = new Map<string, () => void>();

    constructor(
        maxCacheSize: number = 50,
        maxMemoryUsage: number = 50 * 1024 * 1024
    ) {
        this.cache = new MemoryManagedCache(maxCacheSize, maxMemoryUsage);
        this.memoryMonitor = new MemoryMonitor();

        this.setupMemoryMonitoring();
    }

    private setupMemoryMonitoring(): void {
        this.memoryMonitor.addListener((level) => {
            if (level === 'critical') {
                this.performEmergencyCleanup();
            }
        });

        this.memoryMonitor.startMonitoring();
    }

    async loadModule<T>(
        moduleName: string,
        loader: () => Promise<T>,
        priority: number = 1
    ): Promise<T> {
        // Check cache first
        const cached = this.cache.get(moduleName);
        if (cached) {
            return cached;
        }

        // Load module
        try {
            const module = await loader();

            // Cache the module
            this.cache.set(moduleName, module, undefined, priority);
            this.loadedModules.add(moduleName);

            // Setup cleanup if module has cleanup method
            if (typeof module === 'object' && module && 'cleanup' in module && typeof (module as any).cleanup === 'function') {
                this.cleanupCallbacks.set(moduleName, () => (module as any).cleanup());
            }

            return module;
        } catch (error) {
            console.error(`Failed to load module ${moduleName}:`, error);
            throw error;
        }
    }

    unloadModule(moduleName: string): boolean {
        // Call cleanup callback if exists
        const cleanup = this.cleanupCallbacks.get(moduleName);
        if (cleanup) {
            try {
                cleanup();
            } catch (error) {
                console.warn(`Cleanup failed for module ${moduleName}:`, error);
            }
            this.cleanupCallbacks.delete(moduleName);
        }

        // Remove from cache
        const removed = this.cache.delete(moduleName);
        if (removed) {
            this.loadedModules.delete(moduleName);
        }

        return removed;
    }

    unloadUnusedModules(keepModules: string[] = []): void {
        for (const moduleName of this.loadedModules) {
            if (!keepModules.includes(moduleName)) {
                this.unloadModule(moduleName);
            }
        }
    }

    private performEmergencyCleanup(): void {
        console.warn('Emergency memory cleanup triggered');

        // Unload all non-critical modules
        const criticalModules = ['core-auth-basic', 'core-error']; // Keep essential modules
        this.unloadUnusedModules(criticalModules);

        // Force garbage collection if available
        if ('gc' in window) {
            (window as any).gc();
        }
    }

    getMemoryMetrics(): MemoryMetrics {
        return this.memoryMonitor.getCurrentMetrics(
            this.loadedModules.size,
            this.cache.getStats().memoryUsage
        );
    }

    getLoadedModules(): string[] {
        return Array.from(this.loadedModules);
    }

    getCacheStats(): {
        size: number;
        memoryUsage: number;
        maxMemoryUsage: number;
        evictionPolicy: EvictionPolicy;
    } {
        return this.cache.getStats();
    }

    setMemoryThresholds(thresholds: Partial<MemoryThresholds>): void {
        this.memoryMonitor.updateThresholds(thresholds);
    }

    cleanup(): void {
        // Unload all modules
        for (const moduleName of this.loadedModules) {
            this.unloadModule(moduleName);
        }

        // Cleanup cache
        this.cache.cleanup();

        // Stop monitoring
        this.memoryMonitor.stopMonitoring();
    }
}

// Export singleton instance
export const moduleManager = new ModuleManager();

// Export utilities
export const createModuleManager = (
    maxCacheSize?: number,
    maxMemoryUsage?: number
) => {
    return new ModuleManager(maxCacheSize, maxMemoryUsage);
};
