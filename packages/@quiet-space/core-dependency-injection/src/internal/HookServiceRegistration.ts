/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Hook Service Registration
 * 
 * Registers all HookServices in DI container for better integration
 * with existing enterprise infrastructure.
 * 
 * NOTE: Hook services are application-specific and should be registered
 * at the application level, not in the core DI package.
 */

// TODO: Move hook service registration to main-app package
// These imports are disabled to prevent cross-package dependencies

/**
 * Register all HookServices in the provided DI container
 * 
 * @param container - The DI container to register services in
 */
export function registerHookServices(_container: any): void {
    console.log('🔗 Hook services should be registered at application level');
    console.log('📝 See main-app/src/shared/hooks/ for hook service implementations');

    // Hook services are application-specific and should not be in core DI package
    // This function is kept for backward compatibility but does nothing
}

/**
 * Get a specific hook service from the container
 * 
 * @param container - The DI container
 * @param serviceName - The name of the service to retrieve
 * @returns The requested hook service
 */
export function getHookService<T>(container: any, serviceName: string): T {
    const service = container.get(serviceName);
    if (!service) {
        throw new Error(`Hook service '${serviceName}' not found in DI container`);
    }
    return service;
}

/**
 * Check if a hook service is registered
 * 
 * @param container - The DI container
 * @param serviceName - The name of the service to check
 * @returns True if service is registered
 */
export function hasHookService(container: any, serviceName: string): boolean {
    return container.has(serviceName);
}

/**
 * Get all registered hook service names
 * 
 * @param container - The DI container
 * @returns Array of registered hook service names
 */
export function getRegisteredHookServices(_container: any): string[] {
    // Return empty array since hook services are not registered in core DI
    return [];
}
