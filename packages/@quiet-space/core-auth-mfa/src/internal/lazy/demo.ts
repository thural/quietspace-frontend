/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Lazy Loading Demo for Core Auth MFA
 *
 * Demonstrates how to use the lazy loading utilities
 * for on-demand loading of MFA functionality.
 */

import {
    createLazyMFAOrchestrator,
    createLazyTOTPService,
    createLazySMSService,
    useLazyLoader,
    createViewportLoader,
    prefetchMFAModules,
    MemoryManager
} from './index';

/**
 * Example 1: Basic lazy loading
 */
export async function basicLazyLoadingExample() {
    console.log('=== Basic Lazy Loading Example ===');

    // Create lazy loaders
    const loadOrchestrator = createLazyMFAOrchestrator();
    const loadTOTP = createLazyTOTPService();
    const loadSMS = createLazySMSService();

    console.log('Lazy loaders created - modules not loaded yet');

    // Load modules on demand
    console.time('Loading orchestrator');
    const orchestratorModule = await loadOrchestrator();
    console.timeEnd('Loading orchestrator');
    console.log('Orchestrator loaded:', !!orchestratorModule.createMFAOrchestrator);

    console.time('Loading TOTP');
    const totpModule = await loadTOTP();
    console.timeEnd('Loading TOTP');
    console.log('TOTP loaded:', !!totpModule.createTOTPService);

    console.time('Loading SMS');
    const smsModule = await loadSMS();
    console.timeEnd('Loading SMS');
    console.log('SMS loaded:', !!smsModule.createSMSService);
}

/**
 * Example 2: Lazy loading with caching
 */
export async function cachedLazyLoadingExample() {
    console.log('=== Cached Lazy Loading Example ===');

    const loadTOTP = createLazyTOTPService({ cache: true });

    // First load - should be slow
    console.time('First load');
    await loadTOTP();
    console.timeEnd('First load');

    // Second load - should be fast (cached)
    console.time('Second load (cached)');
    await loadTOTP();
    console.timeEnd('Second load (cached)');

    // Check cache stats
    const stats = MemoryManager.getCacheStats();
    console.log('Cache stats:', stats);
}

/**
 * Example 3: Lazy loading hook pattern
 */
export function lazyLoadingHookExample() {
    console.log('=== Lazy Loading Hook Example ===');

    // Create lazy loader hook (mock React hook)
    const lazyTOTP = useLazyLoader(
        () => import('../totp'),
        { prefetchOnIdle: true }
    );

    console.log('Lazy loader hook created');
    console.log('Initial state:', {
        loading: lazyTOTP.loading,
        error: lazyTOTP.error,
        data: lazyTOTP.data
    });

    // Simulate loading
    lazyTOTP.load().then(() => {
        console.log('TOTP module loaded');
        console.log('Updated state:', {
            loading: lazyTOTP.loading,
            error: lazyTOTP.error,
            data: !!lazyTOTP.data
        });
    });
}

/**
 * Example 4: Viewport-based lazy loading
 */
export function viewportLazyLoadingExample() {
    console.log('=== Viewport Lazy Loading Example ===');

    // Create a mock element
    const mockElement = document.createElement('div');
    mockElement.id = 'mfa-section';
    document.body.appendChild(mockElement);

    // Create viewport loader
    const loadTOTP = createLazyTOTPService();
    const viewportLoader = createViewportLoader(
        loadTOTP,
        mockElement,
        { rootMargin: '200px', threshold: 0.1 }
    );

    console.log('Viewport loader created');
    console.log('Element:', mockElement.id);

    // Start observing
    viewportLoader.observe();
    console.log('Started observing element for viewport-based loading');

    // Cleanup after 5 seconds
    setTimeout(() => {
        viewportLoader.unobserve();
        document.body.removeChild(mockElement);
        console.log('Viewport loader cleaned up');
    }, 5000);
}

/**
 * Example 5: Prefetching strategy
 */
export function prefetchingExample() {
    console.log('=== Prefetching Example ===');

    // Prefetch all MFA modules during idle time
    console.log('Starting prefetch...');
    prefetchMFAModules();

    // Check cache after prefetch
    setTimeout(() => {
        const stats = MemoryManager.getCacheStats();
        console.log('Cache stats after prefetch:', stats);
    }, 3000);
}

/**
 * Example 6: Memory management
 */
export function memoryManagementExample() {
    console.log('=== Memory Management Example ===');

    // Load some modules
    const loadOrchestrator = createLazyMFAOrchestrator();
    const loadTOTP = createLazyTOTPService();

    loadOrchestrator().then(() => {
        console.log('Orchestrator loaded');

        // Use loadTOTP to demonstrate memory management
        loadTOTP().then(() => {
            console.log('TOTP service loaded');
        });

        // Check cache stats
        let stats = MemoryManager.getCacheStats();
        console.log('Cache stats:', stats);

        // Clear specific cache
        MemoryManager.clearCache('totp-service');
        console.log('TOTP cache cleared');

        // Check stats again
        stats = MemoryManager.getCacheStats();
        console.log('Cache stats after clear:', stats);

        // Clear all cache
        MemoryManager.clearCache();
        console.log('All cache cleared');

        // Final stats
        stats = MemoryManager.getCacheStats();
        console.log('Final cache stats:', stats);
    });
}

/**
 * Example 7: Progressive loading with error handling
 */
export async function progressiveLoadingExample() {
    console.log('=== Progressive Loading Example ===');

    const loadTOTP = createLazyTOTPService({
        timeout: 5000,
        retryAttempts: 2
    });

    try {
        console.time('Loading with timeout');
        const module = await loadTOTP();
        console.timeEnd('Loading with timeout');
        console.log('Module loaded successfully');

        // Use the module
        if (module.createTOTPService && typeof module.createTOTPService === 'function') {
            console.log('TOTP service is available');
            // Optionally call the function
            const totpService = module.createTOTPService();
            console.log('TOTP service created:', totpService);
        }
    } catch (error) {
        console.error('Failed to load module:', error);

        // Fallback strategy
        console.log('Using fallback implementation...');
    }
}

/**
 * Run all examples
 */
export async function runAllLazyLoadingExamples() {
    console.log('🚀 Starting Lazy Loading Examples\n');

    try {
        await basicLazyLoadingExample();
        console.log('\n');

        await cachedLazyLoadingExample();
        console.log('\n');

        lazyLoadingHookExample();
        console.log('\n');

        viewportLazyLoadingExample();
        console.log('\n');

        prefetchingExample();
        console.log('\n');

        memoryManagementExample();
        console.log('\n');

        await progressiveLoadingExample();
        console.log('\n');

        console.log('✅ All lazy loading examples completed successfully!');
    } catch (error) {
        console.error('❌ Error in examples:', error);
    }
}

// Export the demo runner
export default runAllLazyLoadingExamples;
