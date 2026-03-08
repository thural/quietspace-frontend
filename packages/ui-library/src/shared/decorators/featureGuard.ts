/**
 * Feature Guard Decorator System
 * 
 * Provides compile-time elimination of feature methods based on detected usage.
 * Methods decorated with @featureGuard will be completely removed from the bundle
 * if the corresponding feature is not detected in the component.
 */

function featureGuard(feature: string) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args: any[]) {
            // 🚨 COMPILE-TIME TRANSFORMATION: Plugin replaces this
            // If feature not detected in this component: return; (method eliminated)
            // If feature detected in this component: return originalMethod.apply(this, args);
            return originalMethod.apply(this, args);
        };
        return descriptor;
    };
}

export { featureGuard };
