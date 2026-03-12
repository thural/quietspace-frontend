/**
 * Dependency Injection Module Public API
 *
 * Clean public interface for dependency injection system.
 * Only essential exports are exposed - internal implementation hidden.
 */

// Public types and interfaces
export type {
  Container,
  ContainerConfig,
  ServiceIdentifier,
  ServiceLifetime,
  InjectionToken,
  Constructor,
  ServiceFactory,
  ServiceDecorator
} from './internal/types';

// Factory functions - Clean API for container creation
export {
  createContainer,
  createContainerWithConfig,
  createDefaultContainer
} from './internal/factory';

// Core DI functions
export {
  inject,
  injectable,
  singleton,
  scoped,
  transient,
  register
} from './internal/injection';

// Feature registry
export {
  FeatureRegistry,
  registerFeature,
  getFeature,
  hasFeature,
  listFeatures
} from './internal/FeatureRegistry';

// Hook service registration
export {
  HookServiceRegistration,
  registerHookService,
  getHookService,
  listHookServices
} from './internal/HookServiceRegistration';

// Module information
export const DEPENDENCY_INJECTION_VERSION = '1.0.0';

export const DEPENDENCY_INJECTION_INFO = {
  name: 'Core Dependency Injection Module',
  version: DEPENDENCY_INJECTION_VERSION,
  description: 'Enterprise dependency injection with feature registry and hook services',
  features: [
    'Container-based DI',
    'Service lifetime management',
    'Feature registry',
    'Hook service registration',
    'TypeScript support',
    'Decorator support'
  ]
};
