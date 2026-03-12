/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - Orchestrator Bundle
 *
 * Provides main authentication orchestration functionality:
 * - AuthOrchestrator class for coordinating auth operations
 * - Core authentication interfaces
 * - Provider management capabilities
 * - Enterprise authentication features
 */

// Main orchestrator
export {
    AuthOrchestrator
} from '../enterprise/AuthOrchestrator';

// Provider manager
export {
    ProviderManager
} from '../enterprise/ProviderManager';

// Auth validator
export {
    AuthValidator
} from '../enterprise/AuthValidator';

// Core interfaces
export type {
    IAuthService,
    IAuthenticator
} from '../interfaces/authInterfaces';

// Module information
export const AUTH_ORCHESTRATOR_VERSION = '1.0.0';
